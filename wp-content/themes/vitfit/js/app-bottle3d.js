// 3D bottle in the product gallery (three.js; an ES module + import map — markup: inc/_bottom.php
// with $bottle3d; WP: functions/init.php on product pages whose pack has a model).
// .js-bottle3d → the bottle's model (data-model: GLB exported from the Blender
// files in the markup project's 3d/) in the host's flavour colours (--b-liquid / --b-label /
// --b-fl / --b-leaf, as the SVG bottle). The label: data-label = the client's printed label
// (an image cut at the die line, the front panel in the middle, wrapped once round), else drawn
// on a canvas with data-name on the white strip. The camera frames it
// exactly in the box of the 2D bottle inside (the poster).
// Drag turns it every way (with inertia); left alone it spins slowly and stands up straight.
// three.js is imported only when the bottle nears the screen. No WebGL / a failed load → the
// 2D bottle (packshot / SVG) inside the host simply stays.

const hosts = document.querySelectorAll(".js-bottle3d");

const INK = "#16110e";
const ERM = "Ermilov, 'Arial Black', sans-serif";
const REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (hosts.length && webgl()) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        mount(entry.target).catch(() => {
          // the 2D bottle stays
        });
      });
    },
    { rootMargin: "300px 0px" }
  );
  hosts.forEach((host) => io.observe(host));
}

function webgl() {
  try {
    return !!(window.WebGL2RenderingContext && document.createElement("canvas").getContext("webgl2"));
  } catch (e) {
    return false;
  }
}

// ── loading ─────────────────────────────────────────────────────────
function loadLibs() {
  return Promise.all([
    import("three"),
    import("three/addons/loaders/GLTFLoader.js"),
  ]).then(([THREE, gltf]) => ({ THREE, GLTFLoader: gltf.GLTFLoader }));
}

async function fontsReady() {
  try {
    await document.fonts.load("700 24px Ermilov");
  } catch (e) {
    // the fallback font will do
  }
}

// ── canvas drawing helpers (units = the label's own, scaled) ────────
function painter(w, h, scale) {
  const cv = document.createElement("canvas");
  cv.width = Math.round(w * scale);
  cv.height = Math.round(h * scale);
  const g = cv.getContext("2d");
  g.scale(scale, scale);

  return {
    cv,
    g,
    rect(x, y, rw, rh, r, fill) {
      g.fillStyle = fill;
      g.beginPath();
      g.roundRect(x, y, rw, rh, r);
      g.fill();
    },
    text(str, x, y, font, fill, align = "left", maxW = 0) {
      g.font = font;
      g.fillStyle = fill;
      g.textAlign = align;
      const tw = g.measureText(str).width;
      if (maxW && tw > maxW) {
        g.save();
        g.translate(x, y);
        g.scale(maxW / tw, 1);
        g.fillText(str, 0, 0);
        g.restore();
      } else {
        g.fillText(str, x, y);
      }
    },
    path(d, fill, stroke, width) {
      const p = new Path2D(d);
      if (fill) {
        g.fillStyle = fill;
        g.fill(p);
      }
      if (stroke) {
        g.strokeStyle = stroke;
        g.lineWidth = width;
        g.lineJoin = "round";
        g.lineCap = "round";
        g.stroke(p);
      }
    },
    circle(x, y, r, fill, stroke, width = 1.6) {
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      if (fill) {
        g.fillStyle = fill;
        g.fill();
      }
      if (stroke) {
        g.strokeStyle = stroke;
        g.lineWidth = width;
        g.stroke();
      }
    },
  };
}

// the leaf of the label (SVG units ~100…182 × 296…410): flavour half + green half + vein
function leaf(p, colors, width) {
  const outline = "M118 404 C100 372 104 318 168 296 C182 348 160 392 118 404Z";
  p.path(outline, colors.leaf);
  p.path("M118 404 C100 372 104 318 168 296 C140 330 126 366 118 404Z", colors.fl);
  p.path(outline + " M118 404 C132 360 146 330 168 296", null, INK, width);
}

// PET label: the sprite's SVG label, full circumference (565 = π·180) × 228; front at u = 0.5
async function drawLabel(colors, name) {
  await fontsReady();
  const W = 565;
  const H = 228;
  const OX = (W - 200) / 2;
  const p = painter(W, H, 4);
  const { g } = p;

  g.fillStyle = colors.label;
  g.fillRect(0, 0, W, H);

  g.save();
  g.translate(OX, -182);
  p.rect(22, 196, 108, 66, 3, INK);
  p.text("KOMBU", 29, 226, `700 23.5px ${ERM}`, "#fff", "left", 96);
  p.text("CHA", 29, 253, `700 23.5px ${ERM}`, "#fff");
  p.text("ЧАЙНИЙ", 136, 212, `700 9px ${ERM}`, INK);
  p.text("ГРИБ", 136, 223, `700 9px ${ERM}`, INK);
  p.rect(22, 268, 156, 22, 2, "#fff");
  p.text(name.toUpperCase(), 27, 284.5, `700 13px ${ERM}`, INK, "left", 146);
  p.text("live probiotic", 22, 304, "700 8px Arial, sans-serif", INK);
  p.path("M54 326 C58 316 66 312 76 311", null, INK, 1.6);
  p.circle(48, 344, 14, colors.fl, INK);
  p.circle(75, 338, 12, colors.fl, INK);
  g.globalAlpha = 0.6;
  p.circle(43, 339, 4, "#fff");
  g.globalAlpha = 1;
  leaf(p, colors, 1.8);
  p.rect(22, 356, 44, 44, 3, INK);
  p.text("VIT-", 44, 374, `700 12px ${ERM}`, "#fff", "center");
  p.text("FIT", 44, 390, `700 12px ${ERM}`, "#fff", "center");
  p.text("0,5 л", 176, 402, "8px Arial, sans-serif", INK, "right");
  g.restore();

  backPanels(p, OX + 220, OX - 180, 1);
  return p.cv;
}

// composition + barcode (right of the front) and «live» stamp (left of the front)
function backPanels(p, right, left) {
  const { g } = p;
  if (right !== null) {
    g.save();
    g.translate(right, 0);
    p.text("VIT-FIT", 30, 40, `700 11px ${ERM}`, INK);
    g.globalAlpha = 0.55;
    for (let i = 0; i < 12; i++) p.rect(30 + (i % 2) * 6, 60 + i * 9, 120 - ((i * 13) % 40), 3.2, 1.6, INK);
    g.globalAlpha = 1;
    for (let i = 0; i < 28; i++) p.rect(30 + i * 2.2, 180, i % 3 ? 1.1 : 1.8, 26, 0, INK);
    g.restore();
  }
  if (left !== null) {
    g.save();
    g.translate(left, 0);
    p.text("KOMBUCHA", 10, 40, `700 11px ${ERM}`, INK);
    p.text("живий непастеризований", 10, 56, "7px Arial, sans-serif", INK);
    p.circle(40, 120, 26, null, INK, 1.4);
    p.text("LIVE", 40, 124, `700 10px ${ERM}`, INK, "center");
    g.restore();
  }
}

// ── materials ───────────────────────────────────────────────────────
// Facing (1 = towards the eye, 0 = at the rim): the light inside the liquid and the glass rim
// are faked — three.js transmission cannot see a liquid through a glass.
const FACING = "float vtfFacing = abs( dot( normalize( normal ), normalize( vViewPosition ) ) );\n";

// The drink: its own colour, unlit (bright core, deep sides), with the studio reflected on it.
function liquidMaterial(THREE, color) {
  const m = new THREE.MeshPhysicalMaterial({
    color: 0x000000,
    emissive: color,
    roughness: 0.16,
    ior: 1.45,
    transparent: true,
    opacity: 0.97,
    depthWrite: false,
  });
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <emissivemap_fragment>",
      "#include <emissivemap_fragment>\n" + FACING + "totalEmissiveRadiance *= mix( 0.22, 1.0, smoothstep( 0.0, 0.62, vtfFacing ) );\n"
    );
  };
  return m;
}

// Clear PET: nothing but reflections (added over what is behind) and a thin grey rim.
function glassMaterial(THREE, side, strength) {
  const m = new THREE.MeshPhysicalMaterial({
    color: 0x000000,
    roughness: 0.06,
    ior: 1.5,
    side,
    transparent: true,
    depthWrite: false,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
  });
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n" + FACING)
      .replace(
        "#include <opaque_fragment>",
        "float vtfRim = pow( 1.0 - vtfFacing, 2.2 ) * 0.62 + 0.035;\n" +
          `outgoingLight *= ${strength.toFixed(2)} * smoothstep( 0.05, 0.5, vtfFacing );\n` +
          "diffuseColor.a = clamp( max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) ) + vtfRim, 0.0, 1.0 );\n" +
          "outgoingLight += vec3( 0.16 ) * vtfRim;\n" +
          "#include <opaque_fragment>"
      );
  };
  return m;
}

// A paper / film label: the print's exact colours, a little darker round the sides.
function labelMaterial(THREE, texture) {
  const m = new THREE.MeshPhysicalMaterial({
    color: 0x000000,
    emissive: 0xffffff,
    emissiveMap: texture,
    roughness: 0.34,
    specularIntensity: 0.55,
  });
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <emissivemap_fragment>",
      "#include <emissivemap_fragment>\n" + FACING + "totalEmissiveRadiance *= mix( 0.6, 1.0, smoothstep( 0.0, 0.6, vtfFacing ) );\n"
    );
  };
  return m;
}

// The studio of the client's photo: a dim room with a tall softbox on each side of the camera —
// two soft vertical bands on the bottle.
function studio(THREE) {
  const scene = new THREE.Scene();
  const panel = (w, h, x, y, z, light) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(light, light, light), side: THREE.DoubleSide }));
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    scene.add(mesh);
  };
  scene.background = new THREE.Color(0.2, 0.2, 0.2);
  panel(3, 7, -4.1, 1.2, 3, 5);
  panel(3, 7, 4.1, 1.2, 3, 4.2);
  panel(5, 5, 0, 6, 0, 2.4);
  return scene;
}

function shadowTexture(THREE) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 128;
  const g = cv.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(22,17,14,.55)");
  grad.addColorStop(0.45, "rgba(22,17,14,.22)");
  grad.addColorStop(1, "rgba(22,17,14,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(cv);
}

// ── which mesh gets which material ──────────────────────────────────
function dress(THREE, add, texture, colors) {
  const plastic = new THREE.MeshStandardMaterial({ color: 0x2b2b2c, roughness: 0.5 });
  add("PET_Shell", glassMaterial(THREE, THREE.BackSide, 0.5), 0);
  add("Liquid", liquidMaterial(THREE, new THREE.Color(colors.liquid)), 1);
  add("Label", labelMaterial(THREE, texture), 2);
  add("Cap", plastic);
  add("TamperRing", plastic);
  add("NeckThread", glassMaterial(THREE, THREE.FrontSide, 1), 9);
  add("PET_Shell", glassMaterial(THREE, THREE.FrontSide, 0.8), 10);
}

// the printed label (data-label) or null — then the label is drawn
async function loadImage(url) {
  if (!url) return null;
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  } catch (e) {
    return null;
  }
}

// ── one bottle ──────────────────────────────────────────────────────
async function mount(host) {
  const lib = await loadLibs();
  const { THREE } = lib;
  const css = getComputedStyle(host);
  const cssColor = (name, fallback) => css.getPropertyValue(name).trim() || fallback;
  const colors = {
    liquid: cssColor("--b-liquid", "#c4183e"),
    label: cssColor("--b-label", "#ffd3de"),
    fl: cssColor("--b-fl", "#f15f86"),
    leaf: cssColor("--b-leaf", "#63b648"),
  };

  const [gltf, printed] = await Promise.all([new lib.GLTFLoader().loadAsync(host.dataset.model), loadImage(host.dataset.label)]);
  const canvas = printed || (await drawLabel(colors, host.dataset.name || ""));

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.domElement.className = "bottle3d__canvas";
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studio(THREE), 0.04).texture;
  pmrem.dispose();
  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(-0.4, 0.5, 0.6);
  scene.add(key, new THREE.AmbientLight(0xffffff, 0.35));

  // the model, centred on a pivot so it turns about its middle
  const parts = {};
  gltf.scene.traverse((o) => {
    if (o.isMesh) parts[o.name] = o;
  });
  const bottle = new THREE.Group();
  const add = (name, material, order = 0) => {
    const src = parts[name];
    if (!src) return null;
    const mesh = new THREE.Mesh(src.geometry, material);
    mesh.position.copy(src.position);
    mesh.quaternion.copy(src.quaternion);
    mesh.scale.copy(src.scale);
    mesh.renderOrder = order;
    bottle.add(mesh);
    return mesh;
  };

  const texture = printed ? new THREE.Texture(printed) : new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.flipY = false; // glTF UVs
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  dress(THREE, add, texture, colors);

  const box = new THREE.Box3().setFromObject(gltf.scene);
  const size = box.getSize(new THREE.Vector3());
  const centre = box.getCenter(new THREE.Vector3());
  bottle.position.set(-centre.x, -centre.y, -centre.z);
  const pivot = new THREE.Group();
  pivot.position.y = size.y / 2;
  pivot.add(bottle);
  scene.add(pivot);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(size.x * 2.6, size.x * 2.6),
    new THREE.MeshBasicMaterial({ map: shadowTexture(THREE), transparent: true, depthWrite: false })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.0005;
  scene.add(floor);

  // camera: the upright bottle exactly in the box of the 2D bottle inside (.bottle3d__fallback:
  // 84 % of the height, centred), so the packshot → 3D swap does not jump. The projected
  // silhouette (the model's top and bottom rims) is fitted to 8 %…92 % of the height in a few
  // steps (perspective + a view from above).
  const camera = new THREE.PerspectiveCamera(22, 1, 0.01, 10);
  const target = new THREE.Vector3();
  const corners = [];
  bottle.updateMatrix();
  const toUpright = new THREE.Matrix4().makeTranslation(0, size.y / 2, 0).multiply(bottle.matrix);
  bottle.traverse((o) => {
    if (!o.isMesh) return;
    o.updateMatrix();
    const pos = o.geometry.attributes.position;
    const m = new THREE.Matrix4().multiplyMatrices(toUpright, o.matrix);
    for (let i = 0; i < pos.count; i++) {
      const p = new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(m);
      if (p.y < 0.006 || p.y > size.y - 0.012) corners.push(p);
    }
  });
  const v = new THREE.Vector3();
  function resize() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    let dist = size.y / 2 / 0.84 / half;
    let ty = size.y / 2;
    for (let i = 0; i < 8; i++) {
      target.set(0, ty, 0);
      camera.position.set(0, ty + dist * 0.12, dist);
      camera.lookAt(target);
      camera.updateMatrixWorld();
      let lo = Infinity;
      let hi = -Infinity;
      corners.forEach((c) => {
        v.copy(c).project(camera);
        lo = Math.min(lo, v.y);
        hi = Math.max(hi, v.y);
      });
      dist *= (hi - lo) / 1.68;
      ty += ((hi + lo) / 2) * half * dist;
    }
  }
  resize();
  // a resize clears the canvas: draw again even while the loop is paused
  new ResizeObserver(() => {
    resize();
    frame();
  }).observe(host);

  // ── turning: drag = rotate about the screen axes (every way), inertia, idle spin + upright ──
  const Y = new THREE.Vector3(0, 1, 0);
  const X = new THREE.Vector3(1, 0, 0);
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3();
  const axis = new THREE.Vector3();
  const vel = { x: 0, y: 0 };
  let dragging = false;
  let last = null;
  let idleAt = performance.now() + 2500; // the front first, then the slow spin
  pivot.rotateY(-0.1); // the posters are shot at this angle

  const turn = (dx, dy) => {
    pivot.quaternion.premultiply(q.setFromAxisAngle(Y, dx)).premultiply(q.setFromAxisAngle(X, dy));
  };
  host.addEventListener("pointerdown", (e) => {
    dragging = true;
    last = { x: e.clientX, y: e.clientY };
    vel.x = vel.y = 0;
    host.classList.add("is-dragging");
    host.setPointerCapture(e.pointerId);
  });
  host.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const k = 4 / Math.max(host.clientHeight, 1); // a drag across the frame ≈ 4 rad
    vel.x = (e.clientX - last.x) * k;
    vel.y = (e.clientY - last.y) * k;
    last = { x: e.clientX, y: e.clientY };
    turn(vel.x, vel.y);
  });
  const release = () => {
    if (!dragging) return;
    dragging = false;
    idleAt = performance.now() + 2200;
    host.classList.remove("is-dragging");
  };
  host.addEventListener("pointerup", release);
  host.addEventListener("pointercancel", release);

  const clock = new THREE.Clock();
  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!dragging) {
      const damp = Math.pow(0.02, dt);
      vel.x *= damp;
      vel.y *= damp;
      if (Math.abs(vel.x) + Math.abs(vel.y) > 1e-5) turn(vel.x, vel.y);
      if (performance.now() > idleAt) {
        if (!REDUCE) turn(dt * 0.4, 0);
        // stand up straight again
        up.copy(Y).applyQuaternion(pivot.quaternion);
        const angle = up.angleTo(Y);
        if (angle > 1e-3) {
          axis.crossVectors(up, Y);
          if (axis.lengthSq() < 1e-8) axis.copy(X); // upside down: any horizontal axis
          pivot.quaternion.premultiply(q.setFromAxisAngle(axis.normalize(), Math.min(angle, angle * dt * 2.5)));
        }
      }
    }
    // the floor shadow only under a standing bottle
    up.copy(Y).applyQuaternion(pivot.quaternion);
    floor.material.opacity = Math.max(0, up.y) ** 3;
    renderer.render(scene, camera);
  }

  let running = false;
  const loop = () => {
    if (!running) return;
    frame();
    requestAnimationFrame(loop);
  };
  new IntersectionObserver((entries) => {
    const on = entries[0].isIntersecting;
    if (on && !running) {
      running = true;
      clock.getDelta();
      requestAnimationFrame(loop);
    } else if (!on) {
      running = false;
    }
  }).observe(host);

  frame();
  host.classList.add("is-ready");
}
