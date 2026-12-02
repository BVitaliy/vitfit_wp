/**
 * Gulp build for the vitfit WordPress theme.
 *
 * Adapted from the static markup project: only the asset pipeline survives.
 * The build/zip/deploy tasks are gone — a WP theme ships via git/rsync, not a
 * zip of build/.
 *
 * Tasks:
 *   gulp            — styles + img, BrowserSync proxy to the local WP site, watch
 *   gulp styles     — scss/ → css/
 *   gulp img        — images/ → img/ (webp siblings + optimized originals)
 *   gulp updateJS   — refresh js/vendors/ from node_modules (incl. updateThree)
 *   gulp updateThree — three.js ES modules → js/vendors/three/ (same relative paths,
 *                     the addons import each other by them; js/app-bottle3d.js)
 *   gulp updateCSS  — refresh css/vendors/ (Swiper)
 *
 * Fancybox (js/vendors/fancybox.umd.js, css/vendors/fancybox.css) came with
 * the markup as files — not an npm dependency.
 */

import gulp from "gulp";
import { deleteAsync } from "del";
import browsersync from "browser-sync";
import notify from "gulp-notify";
import plumber from "gulp-plumber";
import * as dartSass from "sass";
import gulpSass from "gulp-sass";
import cleanCss from "gulp-clean-css";
import autoprefixer from "gulp-autoprefixer";
import newer from "gulp-newer";
import imagemin from "gulp-imagemin";
import webp from "gulp-webp";
import { configDotenv } from "dotenv";

const scss = gulpSass(dartSass);

configDotenv();

// Local WP site URL. Override in .env if MAMP runs on another port/host.
const WP_URL = process.env.WP_DEV_URL || "http://localhost:8888/vitfit_wp";

export const styles = () => {
  return gulp
    .src(["scss/**/*.scss"])
    .pipe(
      plumber(
        notify.onError({
          title: "SCSS Error",
          message: "Error: <%= error.message %>",
        })
      )
    )
    .pipe(scss({ outputStyle: "expanded" }))
    .pipe(
      autoprefixer({
        cascade: false,
        grid: true,
        flexbox: true,
        overrideBrowserslist: ["last 5 versions", "> 1%", "not dead"],
      })
    )
    .pipe(
      cleanCss({
        format: {
          breaks: {
            afterAtRule: 0,
            afterBlockBegins: 1,
            afterBlockEnds: 2,
            afterComment: 1,
            afterProperty: 0,
            afterRuleBegins: 0,
            afterRuleEnds: 1,
            beforeBlockEnds: 1,
            betweenSelectors: 1,
          },
          spaces: {
            aroundSelectorRelation: false,
            beforeBlockBegins: true,
            beforeValue: true,
          },
          semicolonAfterLastProperty: true,
        },
        level: 0,
      })
    )
    .pipe(gulp.dest("css/"))
    .pipe(browsersync.stream());
};

// Source images live in images/ (gitignored). Optimized output goes to img/,
// which IS committed — img/ is the only stored copy of theme-side assets.
export const img = () => {
  return gulp
    .src("images/**/*.{png,jpg,jpeg}", { allowEmpty: true })
    .pipe(newer({ dest: "img/", ext: ".webp" }))
    .pipe(webp({ quality: 75 }))
    .pipe(gulp.dest("img/"))
    .pipe(gulp.src("images/**/*.{png,jpg,jpeg,svg}", { allowEmpty: true }))
    .pipe(newer("img/"))
    .pipe(
      imagemin({
        optimizationLevel: 5,
        interlaced: true,
        progressive: true,
        svgoPlugins: [{ removeViewBox: false }],
      })
    )
    .pipe(gulp.dest("img/"));
};

export const cleanImg = () => deleteAsync("images/**/*", { force: true });

export const updateThree = () => {
  return gulp
    .src(
      [
        "node_modules/three/build/three.module.min.js",
        "node_modules/three/build/three.core.min.js",
        "node_modules/three/examples/jsm/loaders/GLTFLoader.js",
        "node_modules/three/examples/jsm/utils/BufferGeometryUtils.js",
        "node_modules/three/examples/jsm/utils/SkeletonUtils.js",
        "node_modules/three/examples/jsm/environments/RoomEnvironment.js",
      ],
      { base: "node_modules/three" }
    )
    .pipe(gulp.dest("js/vendors/three/"));
};

const vendorsJS = () => {
  return gulp
    .src([
      "node_modules/jquery/dist/jquery.min.js",
      "node_modules/swiper/swiper-bundle.min.js",
      "node_modules/inputmask/dist/jquery.inputmask.min.js",
      "node_modules/gsap/dist/gsap.min.js",
      "node_modules/gsap/dist/ScrollTrigger.min.js",
      "node_modules/gsap/dist/SplitText.min.js",
      "node_modules/lenis/dist/lenis.min.js",
    ])
    .pipe(gulp.dest("js/vendors/"));
};

export const updateJS = gulp.parallel(vendorsJS, updateThree);

export const updateCSS = () => {
  return gulp
    .src(
      ["node_modules/swiper/swiper-bundle.min.css"],
      { allowEmpty: true }
    )
    .pipe(gulp.dest("css/vendors/"));
};

export const server = () => {
  browsersync.init({
    ui: false,
    port: 3000,
    notify: false,
    open: false,
    cors: true,
    proxy: WP_URL,
  });
};

export const refresh = (done) => {
  browsersync.reload();
  done();
};

function startWatch() {
  gulp.watch("scss/**/*.scss", styles);
  gulp.watch("js/**/*.js").on("change", refresh);
  gulp.watch(["**/*.php", "!node_modules/**"]).on("change", refresh);
  gulp.watch("images/**/*", img);
}

gulp.task("default", gulp.parallel(styles, img, server, startWatch));
