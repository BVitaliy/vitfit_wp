<?php
/**
 * SVG sprite: the bottle (#bottle) and the icons (#i-*) — markup inc/_sprite.php as delivered.
 *
 * @package vitfit
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs>
    <clipPath id="bottle-clip">
      <path d="M52.3 59.2H147.7L147.7 81.6C148.7 86.7 151.4 86.9 153.5 90.0C155.5 93.1 158.3 96.5 159.9 100.1C161.6 103.6 161.2 107.8 163.3 111.3C165.3 114.8 168.5 117.6 172.2 121.1C176.0 124.5 182.1 128.4 185.7 132.0C189.3 135.6 191.7 137.6 193.7 142.9C195.8 148.3 197.3 160.7 198.0 164.2V417.6C198.0 451.2 188.2 468.0 170.0 468.0H30.0C11.8 468.0 2.0 451.2 2.0 417.6V164.2C2.7 160.7 4.2 148.3 6.3 142.9C8.3 137.6 10.7 135.6 14.3 132.0C17.9 128.4 24.0 124.5 27.8 121.1C31.5 117.6 34.7 114.8 36.7 111.3C38.8 107.8 38.4 103.6 40.1 100.1C41.7 96.5 44.5 93.1 46.5 90.0C48.6 86.9 51.3 86.7 52.3 81.6Z" />
    </clipPath>
    <linearGradient id="bottle-shade" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity=".34" />
      <stop offset=".14" stop-color="#fff" stop-opacity=".16" />
      <stop offset=".26" stop-color="#fff" stop-opacity=".05" />
      <stop offset=".62" stop-color="#000" stop-opacity="0" />
      <stop offset="1" stop-color="#000" stop-opacity=".38" />
    </linearGradient>
    <linearGradient id="bottle-depth" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".18" />
      <stop offset=".5" stop-color="#000" stop-opacity="0" />
      <stop offset="1" stop-color="#000" stop-opacity=".28" />
    </linearGradient>
    <linearGradient id="cap-shade" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity=".05" />
      <stop offset=".3" stop-color="#fff" stop-opacity=".22" />
      <stop offset=".45" stop-color="#fff" stop-opacity="0" />
      <stop offset="1" stop-color="#000" stop-opacity=".4" />
    </linearGradient>
  </defs>

  <symbol id="bottle" viewBox="0 0 200 470">
    <!-- glass -->
    <path d="M52.3 59.2H147.7L147.7 81.6C148.7 86.7 151.4 86.9 153.5 90.0C155.5 93.1 158.3 96.5 159.9 100.1C161.6 103.6 161.2 107.8 163.3 111.3C165.3 114.8 168.5 117.6 172.2 121.1C176.0 124.5 182.1 128.4 185.7 132.0C189.3 135.6 191.7 137.6 193.7 142.9C195.8 148.3 197.3 160.7 198.0 164.2V417.6C198.0 451.2 188.2 468.0 170.0 468.0H30.0C11.8 468.0 2.0 451.2 2.0 417.6V164.2C2.7 160.7 4.2 148.3 6.3 142.9C8.3 137.6 10.7 135.6 14.3 132.0C17.9 128.4 24.0 124.5 27.8 121.1C31.5 117.6 34.7 114.8 36.7 111.3C38.8 107.8 38.4 103.6 40.1 100.1C41.7 96.5 44.5 93.1 46.5 90.0C48.6 86.9 51.3 86.7 52.3 81.6Z" style="fill:var(--b-glass,rgba(255,255,255,.35))" />
    <!-- liquid -->
    <g clip-path="url(#bottle-clip)">
      <rect x="0" y="125" width="200" height="345" style="fill:var(--b-liquid,#c3173d)" />
      <rect x="0" y="125" width="200" height="345" fill="url(#bottle-depth)" />
      <ellipse cx="100" cy="125" rx="78" ry="4" fill="#fff" opacity=".3" />
      <!-- label: the layout of the client's printed one -->
      <rect x="0" y="175" width="200" height="252" style="fill:var(--b-label,#ffd3de)" />
      <rect x="10" y="175" width="180" height="83" fill="#1b252d" />
      <text x="26" y="223" fill="#fff" font-family="Ermilov, Arial Black, sans-serif" font-size="34" textLength="145" lengthAdjust="spacingAndGlyphs">KOMBU</text>
      <text x="26" y="252" fill="#fff" font-family="Ermilov, Arial Black, sans-serif" font-size="34" textLength="78" lengthAdjust="spacingAndGlyphs">CHA</text>
      <path d="M113 230V253" stroke="#fff" stroke-width="1.2" />
      <text x="120" y="240" fill="#fff" font-family="Arial, sans-serif" font-size="11">ЧАЙНИЙ</text>
      <text x="120" y="252" fill="#fff" font-family="Arial, sans-serif" font-size="11">ГРИБ</text>
      <rect x="64" y="258" width="126" height="22" fill="#fff" />
      <text x="11" y="268" fill="#16110e" font-family="Arial, sans-serif" font-size="9.5" font-weight="700">live</text>
      <text x="11" y="278" fill="#16110e" font-family="Arial, sans-serif" font-size="9.5" font-weight="700">probiotic</text>
      <!-- fruit, leaves, construction lines -->
      <path d="M34 300C36 290 44 286 54 287" fill="none" stroke="#16110e" stroke-width="1.4" />
      <circle cx="32" cy="315" r="16" style="fill:var(--b-fl,#f15f86)" stroke="#16110e" stroke-width="1.4" />
      <circle cx="62" cy="322" r="13" style="fill:var(--b-fl,#f15f86)" stroke="#16110e" stroke-width="1.4" />
      <path d="M116 403C82 372 80 322 114 288C115 330 116 370 116 403Z" style="fill:var(--b-leaf,#63b648)" />
      <path d="M116 403C98 350 130 295 189 272C193 330 160 385 116 403Z" style="fill:var(--b-fl,#f15f86)" />
      <path d="M116 403C82 372 80 322 114 288C150 322 150 372 116 403ZM116 403C98 350 130 295 189 272C193 330 160 385 116 403ZM10 346H190V403M10 403H200M114 288V346" fill="none" stroke="#16110e" stroke-width="1.2" />
      <!-- logo -->
      <rect x="10" y="346" width="48" height="57" fill="#1b252d" />
      <text x="34" y="372" fill="#fff" font-family="Ermilov, Arial Black, sans-serif" font-size="13" text-anchor="middle">VIT-</text>
      <text x="34" y="389" fill="#fff" font-family="Ermilov, Arial Black, sans-serif" font-size="13" text-anchor="middle">-FIT</text>
      <text x="186" y="398" fill="#16110e" font-family="Arial, sans-serif" font-size="9" font-weight="700" text-anchor="end">0,5 л</text>
      <!-- cylinder shading + the two softbox bands -->
      <rect x="0" y="0" width="200" height="470" fill="url(#bottle-shade)" />
      <rect x="40" y="133" width="34" height="42" rx="10" fill="#fff" opacity=".42" />
      <rect x="132" y="133" width="30" height="42" rx="10" fill="#fff" opacity=".34" />
      <rect x="40" y="175" width="34" height="285" fill="#fff" opacity=".07" />
      <rect x="132" y="175" width="30" height="285" fill="#fff" opacity=".06" />
    </g>
    <path d="M52.3 59.2H147.7L147.7 81.6C148.7 86.7 151.4 86.9 153.5 90.0C155.5 93.1 158.3 96.5 159.9 100.1C161.6 103.6 161.2 107.8 163.3 111.3C165.3 114.8 168.5 117.6 172.2 121.1C176.0 124.5 182.1 128.4 185.7 132.0C189.3 135.6 191.7 137.6 193.7 142.9C195.8 148.3 197.3 160.7 198.0 164.2V417.6C198.0 451.2 188.2 468.0 170.0 468.0H30.0C11.8 468.0 2.0 451.2 2.0 417.6V164.2C2.7 160.7 4.2 148.3 6.3 142.9C8.3 137.6 10.7 135.6 14.3 132.0C17.9 128.4 24.0 124.5 27.8 121.1C31.5 117.6 34.7 114.8 36.7 111.3C38.8 107.8 38.4 103.6 40.1 100.1C41.7 96.5 44.5 93.1 46.5 90.0C48.6 86.9 51.3 86.7 52.3 81.6Z" fill="none" stroke="#16110e" stroke-opacity=".16" stroke-width="1.2" />
    <!-- support ring + cap -->
    <rect x="46" y="64" width="108" height="4" rx="2" fill="#fff" fill-opacity=".6" stroke="#16110e" stroke-opacity=".2" stroke-width=".8" />
    <rect x="47" y="53" width="106" height="10" rx="2" fill="#1c1b1b" />
    <path d="M46 52L47 26C47 22 50 20.5 56 20.5H144C150 20.5 153 22 153 26L154 52Z" fill="#262526" />
    <path d="M52 25.5V48M57 25.5V48M62 25.5V48M67 25.5V48M72 25.5V48M77 25.5V48M82 25.5V48M87 25.5V48M92 25.5V48M97 25.5V48M102 25.5V48M107 25.5V48M112 25.5V48M117 25.5V48M122 25.5V48M127 25.5V48M132 25.5V48M137 25.5V48M142 25.5V48M147 25.5V48" stroke="#000" stroke-opacity=".45" stroke-width="1.6" />
    <path d="M46 52L47 26C47 22 50 20.5 56 20.5H144C150 20.5 153 22 153 26L154 52Z" fill="url(#cap-shade)" />
  </symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></symbol>
  <symbol id="i-chevron" viewBox="0 0 12 8"><path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></symbol>
  <symbol id="i-close" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" /></symbol>
  <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 4v16M4 12h16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" /></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="7" fill="none" stroke="currentColor" stroke-width="2" /><path d="m16 16 5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></symbol>
  <symbol id="i-globe" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9S14.6 18.4 12 21c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z" /></g></symbol>
  <symbol id="i-instagram" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /></g><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" /></symbol>
  <symbol id="i-tiktok" viewBox="0 0 24 24"><path d="M14.5 3c.3 2.4 1.8 4 4.5 4.3v3c-1.7 0-3.2-.5-4.4-1.4v6.4a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v3.1a2.7 2.7 0 1 0 1.8 2.5V3h2.9Z" fill="currentColor" /></symbol>
  <symbol id="i-facebook" viewBox="0 0 24 24"><path d="M13.6 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3A21 21 0 0 0 14.4 4c-2.3 0-3.9 1.4-3.9 4v2.3H8v3h2.5V21h3.1Z" fill="currentColor" /></symbol>
  <symbol id="i-link" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" /><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" /></g></symbol>
  <symbol id="i-viber" viewBox="0 0 24 24"><path d="M12 3c-4.6 0-8 1.6-8 7.4 0 3.2 1 5.2 3 6.3V20l3-2.4c.6.1 1.3.1 2 .1 4.6 0 8-1.6 8-7.3S16.6 3 12 3Zm3.6 10.4c-.3.5-1 1-1.6.9-2.4-.4-4.6-2.6-5.2-5-.2-.7.3-1.4.8-1.7.3-.2.7-.1.9.2l.8 1.2c.2.3.1.7-.2.9l-.4.3c.4 1.2 1.4 2.2 2.6 2.6l.3-.4c.2-.3.6-.4.9-.2l1.2.8c.3.1.4.5.2.8Z" fill="currentColor" /></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.6" /></g></symbol>
  <symbol id="i-phone" viewBox="0 0 24 24"><path d="M6.6 3.5 9 3l1.6 4.2-1.9 1.4a11 11 0 0 0 6.7 6.7l1.4-1.9L21 15l-.5 2.4A2.5 2.5 0 0 1 18 19.5C10.5 19.5 4.5 13.5 4.5 6a2.5 2.5 0 0 1 2.1-2.5Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" /></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></g></symbol>
  <symbol id="i-paperclip" viewBox="0 0 24 24"><path d="m20 11.5-8.2 8.2a5 5 0 0 1-7-7L13 4.4a3.4 3.4 0 0 1 4.8 4.8L9.6 17.4a1.7 1.7 0 0 1-2.4-2.4l7.6-7.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" /></symbol>
  <symbol id="i-telegram" viewBox="0 0 24 24"><path d="M21 4 3 11.2l5.6 1.9L18 7l-7.3 7.4.3 5.6 3-3.6 4 3L21 4Z" fill="currentColor" /></symbol>
  <symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" /></symbol>
  <symbol id="i-star" viewBox="0 0 24 24"><path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z" fill="currentColor" /></symbol>
  <symbol id="i-leaf" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26C4 14 12 5 27 5c0 15-9 23-21 21Z" /><path d="M6 26 18 14" /></g></symbol>
  <symbol id="i-bubbles" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="20" r="6" /><circle cx="22" cy="11" r="4" /><circle cx="23" cy="23" r="2.5" /><circle cx="12" cy="7" r="2" /></g></symbol>
  <symbol id="i-tea" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h18v6a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8v-6Z" /><path d="M23 14h2a3 3 0 0 1 0 6h-2.5M10 4c-1 2 1 3 0 5M15 4c-1 2 1 3 0 5" /></g></symbol>
  <symbol id="i-heart" viewBox="0 0 32 32"><path d="M16 27S4 20 4 11.5A6.5 6.5 0 0 1 16 8a6.5 6.5 0 0 1 12 3.5C28 20 16 27 16 27Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /></symbol>
  <symbol id="i-pack" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M10 4h4v4l2 3v17h-8V11l2-3V4ZM20 12h6v16h-6z" /><path d="M20 16h6" /></g></symbol>
  <symbol id="i-trend" viewBox="0 0 32 32"><path d="M4 23 12 15l5 5 11-11m0 0h-7m7 0v7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></symbol>
  <symbol id="i-truck" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 8h16v14H3zM19 13h6l4 5v4H19z" /><circle cx="9" cy="24" r="2.5" fill="var(--bg,#fff)" /><circle cx="23" cy="24" r="2.5" fill="var(--bg,#fff)" /></g></symbol>
  <symbol id="i-megaphone" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 13v6h4l11 6V7L9 13H5Z" /><path d="M9 19l2 7h3l-1.5-6M25 12c1.5 1 1.5 7 0 8" stroke-linecap="round" /></g></symbol>
  <symbol id="i-drop" viewBox="0 0 32 32"><path d="M16 4c5 7 9 11.5 9 16a9 9 0 0 1-18 0c0-4.5 4-9 9-16Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /></symbol>
  <symbol id="i-clock" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="16" cy="16" r="11" /><path d="M16 9v7l5 3" /></g></symbol>
  <symbol id="i-snow" viewBox="0 0 32 32"><path d="M16 4v24M5.6 10l20.8 12M5.6 22l20.8-12M12 6l4 3 4-3M12 26l4-3 4 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></symbol>
  <symbol id="i-rate" viewBox="0 0 24 24"><path d="M12 1.6l3.1 6.4 7 .9-5.1 4.9 1.3 6.9L12 17.4l-6.3 3.3 1.3-6.9-5.1-4.9 7-.9z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" /></symbol>
  <symbol id="i-sparkle" viewBox="0 0 24 24"><path d="M10 3c.5 4 2.5 6 6.5 6.5-4 .5-6 2.5-6.5 6.5-.5-4-2.5-6-6.5-6.5 4-.5 6-2.5 6.5-6.5ZM18.5 14c.25 2 1.25 3 3.25 3.25-2 .25-3 1.25-3.25 3.25-.25-2-1.25-3-3.25-3.25 2-.25 3-1.25 3.25-3.25Z" fill="currentColor" /></symbol>
  <symbol id="i-filter" viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M10 18h4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" /></symbol>
  <symbol id="i-reset" viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4h4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></symbol>
</svg>
