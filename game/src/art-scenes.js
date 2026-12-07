// The three painted scenes, as layered SVG. Each function paints one backdrop
// in a 1280x720 stage; story.js decides which hotspots stand in front of it.
// Palette: indigo dusk, apricot lamplight, teal sea — one warm light source per
// scene so the eye always knows where the story is.

const INK = "#2b2135";

function stars(count, seed) {
  let out = "";
  let s = seed;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < count; i++) {
    const x = (rand() * 1280).toFixed(0);
    const y = (rand() * 300).toFixed(0);
    const r = (0.9 + rand() * 1.7).toFixed(1);
    const o = (0.35 + rand() * 0.65).toFixed(2);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fdf6e9" opacity="${o}"/>`;
  }
  return out;
}

function waves(y, color, opacity, phase) {
  let d = `M-40,${y}`;
  for (let x = -40; x <= 1320; x += 85) {
    d += ` q42,${-9 - ((x / 85 + phase) % 3) * 3} 85,0`;
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="3.4"
    stroke-linecap="round" opacity="${opacity}" class="wave-drift"/>`;
}

/** Scene 1 — the harbour dock at dusk, lighthouse dark on the headland. */
export function dockScene() {
  return `
  <defs>
    <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#241b45"/><stop offset="0.45" stop-color="#4a3068"/>
      <stop offset="0.72" stop-color="#a14e63"/><stop offset="1" stop-color="#e8873a"/>
    </linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7a4a6b"/><stop offset="0.25" stop-color="#3d4a7a"/>
      <stop offset="1" stop-color="#1d2b52"/>
    </linearGradient>
    <radialGradient id="moonGlow"><stop offset="0" stop-color="#ffe9c4" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#ffe9c4" stop-opacity="0"/></radialGradient>
    <radialGradient id="lanternGlow"><stop offset="0" stop-color="#ffd9a0" stop-opacity="0.95"/>
      <stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1280" height="470" fill="url(#dusk)"/>
  ${stars(90, 1234567)}
  <circle cx="1035" cy="150" r="150" fill="url(#moonGlow)"/>
  <circle cx="1035" cy="150" r="56" fill="#fbe3c2"/>
  <circle cx="1018" cy="136" r="10" fill="#eecfa5"/><circle cx="1052" cy="166" r="7" fill="#eecfa5"/>
  <path d="M0,300 Q240,238 470,286 Q700,332 1280,268 L1280,470 L0,470 Z" fill="#37265a" opacity="0.75"/>
  <g>
    <path d="M880,470 L1010,300 L1280,300 L1280,470 Z" fill="#2c1f4d"/>
    <path d="M1058,308 L1078,168 L1112,168 L1130,308 Z" fill="#e8ddcb"/>
    <path d="M1066,252 L1122,252 L1118,214 L1070,214 Z M1074,196 L1114,196 L1111,168 L1077,168 Z" fill="#c1503f"/>
    <rect x="1072" y="132" width="44" height="38" rx="4" fill="#31456b" stroke="${INK}" stroke-width="3"/>
    <path d="M1064,132 L1094,104 L1124,132 Z" fill="#31456b" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="1086" y="262" width="16" height="26" rx="7" fill="#31456b"/>
  </g>
  <rect y="440" width="1280" height="150" fill="url(#sea)"/>
  <path d="M985,448 L1085,448 L1115,585 L950,585 Z" fill="#f6c177" opacity="0.20"/>
  ${waves(478, "#a8c6e0", 0.5, 1)}${waves(516, "#8fb0d4", 0.4, 2)}${waves(556, "#7d9cc4", 0.32, 0)}
  <g>
    <path d="M96,520 L150,452 L392,452 L428,520 Q262,548 96,520 Z" fill="#7a4a35" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M150,452 L392,452 L404,478 L138,478 Z" fill="#96603f"/>
    <path d="M118,502 Q262,528 410,500 L420,516 Q262,546 106,518 Z" fill="#c1503f"/>
    <text x="262" y="500" text-anchor="middle" font-family="Georgia, serif" font-size="21"
          letter-spacing="4" fill="#f2e4c8">PETREL</text>
    <rect x="258" y="300" width="9" height="156" fill="#5d3a28"/>
    <path d="M267,306 L340,438 L267,438 Z" fill="#f2e4c8" opacity="0.92"/>
    <path d="M258,318 L196,438 L258,438 Z" fill="#e3d0ac" opacity="0.85"/>
    <path d="M267,300 l34,10 -34,12 Z" fill="#c1503f"/>
    <circle cx="392" cy="428" r="46" fill="url(#lanternGlow)"/>
    <rect x="382" y="410" width="20" height="28" rx="4" fill="#31456b" stroke="${INK}" stroke-width="2.6"/>
    <rect x="387" y="416" width="10" height="15" rx="3" fill="#ffd9a0"/>
    <path d="M150,486 q110,20 252,2" fill="none" stroke="#5d3a28" stroke-width="4"/>
  </g>
  <path d="M0,585 L1280,560 L1280,720 L0,720 Z" fill="#6b4a33"/>
  <path d="M0,585 L1280,560 L1280,592 L0,618 Z" fill="#7d583c"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${i * 230 - 60},720 L${i * 230 + 130},566" stroke="#54382a" stroke-width="5"/>`).join("")}
  <path d="M0,652 L1280,628 M0,694 L1280,672" stroke="#54382a" stroke-width="4"/>
  <g>
    <rect x="560" y="500" width="118" height="74" rx="6" fill="#96603f" stroke="${INK}" stroke-width="3.5"/>
    <path d="M560,524 h118 M560,550 h118 M596,500 v74 M642,500 v74" stroke="#6b4a33" stroke-width="4"/>
    <path d="M586,500 q14,-18 34,-8 q16,-12 30,0 q14,-6 22,8" fill="#7fb3c8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="606" cy="490" r="3.4" fill="${INK}"/>
    <rect x="690" y="518" width="96" height="58" rx="6" fill="#85552f" stroke="${INK}" stroke-width="3.5"/>
    <path d="M690,540 h96 M722,518 v58 M754,518 v58" stroke="#5d3a28" stroke-width="4"/>
  </g>
  <g>
    <path d="M852,576 v-118" stroke="#5d3a28" stroke-width="13" stroke-linecap="round"/>
    <path d="M828,458 h48" stroke="#5d3a28" stroke-width="11" stroke-linecap="round"/>
    <path d="M852,470 q-34,26 -30,58 M852,470 q34,26 30,58" fill="none" stroke="#c9a86a" stroke-width="5"/>
    <circle cx="852" cy="540" r="17" fill="none" stroke="#c9a86a" stroke-width="6"/>
  </g>
  <g>
    <path d="M1150,720 L1150,470 Q1150,428 1192,428 L1280,428 L1280,720 Z" fill="#4a3068"/>
    <path d="M1176,720 L1176,500 Q1176,466 1210,466 Q1244,466 1244,500 L1244,720 Z" fill="#31456b" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="1228" cy="596" r="6" fill="#e9b949"/>
    <rect x="1196" y="492" width="28" height="34" rx="12" fill="#ffd9a0" opacity="0.9"/>
  </g>`;
}

/** Scene 2 — inside the keeper's cottage: stove, oil cabinet, stairs up. */
export function cottageScene({ cabinetOpen = false, stoveLit = false } = {}) {
  const cabinetDoor = cabinetOpen
    ? `<path d="M470,300 L404,332 L404,512 L470,548 Z" fill="#7d583c" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
       <path d="M458,330 L420,352 L420,492 L458,516 Z" fill="none" stroke="#5d3a28" stroke-width="4" stroke-linejoin="round"/>
       <circle cx="452" cy="428" r="6" fill="#e9b949" stroke="${INK}" stroke-width="2.2"/>`
    : `<rect x="470" y="300" width="128" height="248" rx="8" fill="#85552f" stroke="${INK}" stroke-width="3.5"/>
       <rect x="490" y="322" width="88" height="92" rx="6" fill="none" stroke="#5d3a28" stroke-width="4"/>
       <rect x="490" y="432" width="88" height="92" rx="6" fill="none" stroke="#5d3a28" stroke-width="4"/>
       <circle cx="578" cy="428" r="7" fill="#e9b949" stroke="${INK}" stroke-width="2.4"/>
       <rect x="566" y="440" width="24" height="30" rx="5" fill="#31456b" stroke="${INK}" stroke-width="2.6"/>
       <circle cx="578" cy="452" r="5" fill="#e9b949"/>`;
  const oilBarrel = cabinetOpen ? `
    <g>
      <rect x="486" y="392" width="96" height="150" rx="12" fill="#7a4a35" stroke="${INK}" stroke-width="3.5"/>
      <path d="M486,428 h96 M486,472 h96 M486,516 h96" stroke="#54382a" stroke-width="5"/>
      <rect x="520" y="368" width="28" height="26" rx="5" fill="#b3543f" stroke="${INK}" stroke-width="3"/>
      <path d="M534,382 q10,14 0,24 q-10,-10 0,-24" fill="#f6c177"/>
    </g>` : "";
  const stoveGlow = stoveLit
    ? `<circle cx="268" cy="470" r="120" fill="url(#stoveGlow)"/>
       <path d="M238,492 q14,-34 30,-6 q14,-30 28,4 q-28,18 -58,2" fill="#f2a65a"/>`
    : "";
  return `
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5d4468"/><stop offset="1" stop-color="#43304f"/>
    </linearGradient>
    <radialGradient id="stoveGlow"><stop offset="0" stop-color="#ffb35c" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>
    <linearGradient id="stormSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2c2a55"/><stop offset="1" stop-color="#5d4a72"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#wall)"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M0,${86 + i * 74} H1280" stroke="rgba(20,12,34,0.22)" stroke-width="3"/>`).join("")}
  <path d="M0,590 L1280,590 L1280,720 L0,720 Z" fill="#5d3a28"/>
  ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${i * 200 - 40},720 L${i * 200 + 60},590" stroke="#452b1e" stroke-width="5"/>`).join("")}
  <ellipse cx="640" cy="656" rx="330" ry="42" fill="#8c4230"/>
  <ellipse cx="640" cy="656" rx="272" ry="32" fill="#a14e63"/>
  <ellipse cx="640" cy="656" rx="200" ry="22" fill="#c1503f"/>
  <g>
    <circle cx="1058" cy="212" r="104" fill="url(#stormSky)" stroke="#31456b" stroke-width="14"/>
    <circle cx="1058" cy="212" r="104" fill="none" stroke="${INK}" stroke-width="3.5"/>
    <path d="M954,212 h208 M1058,108 v208" stroke="#31456b" stroke-width="9"/>
    <path d="M978,168 q40,-26 82,-6 q44,-22 78,4 q-70,22 -160,2" fill="#3d3663"/>
    <path d="M992,262 q34,14 66,0 q36,12 68,-2" fill="none" stroke="#a8c6e0" stroke-width="4" stroke-linecap="round"/>
    <path d="M1006,150 l-8,20 M1064,140 l-8,20 M1118,156 l-8,20" stroke="#a8c6e0" stroke-width="3.4" stroke-linecap="round"/>
  </g>
  <g>
    <path d="M64,590 L64,300 Q64,262 102,262 L196,262 Q234,262 234,300 L234,590 Z" fill="#31456b" stroke="${INK}" stroke-width="3.5"/>
    <rect x="104" y="300" width="90" height="104" rx="8" fill="none" stroke="#22304d" stroke-width="4"/>
    <rect x="104" y="428" width="90" height="104" rx="8" fill="none" stroke="#22304d" stroke-width="4"/>
    <circle cx="214" cy="452" r="7" fill="#e9b949"/>
  </g>
  ${stoveGlow}
  <g>
    <rect x="252" y="252" width="34" height="150" fill="#3a3f4a" stroke="${INK}" stroke-width="3"/>
    <rect x="196" y="402" width="150" height="168" rx="16" fill="#454b59" stroke="${INK}" stroke-width="3.5"/>
    <rect x="222" y="436" width="98" height="84" rx="10" fill="#2b2135"/>
    <path d="M238,500 q12,-30 28,-8 q14,-28 28,2 q-26,18 -56,6" fill="${stoveLit ? "#ffb35c" : "#4a4258"}"/>
    <path d="M222,436 h98" stroke="#6b7280" stroke-width="5"/>
    <circle cx="271" cy="478" r="7" fill="#e9b949"/>
    <path d="M212,570 l-8,22 M330,570 l8,22" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <g>
      <path d="M292,402 q-6,-30 22,-34 q30,-4 32,20 q14,2 12,14 Z" fill="#7fb3c8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M346,388 q20,-6 24,8" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    </g>
  </g>
  <g>
    <rect x="452" y="282" width="164" height="286" rx="10" fill="#4a3068"/>
    ${oilBarrel}
    ${cabinetDoor}
    <path d="M452,282 h164" stroke="#31456b" stroke-width="10"/>
  </g>
  <g>
    <rect x="700" y="470" width="210" height="18" rx="6" fill="#7d583c" stroke="${INK}" stroke-width="3"/>
    <path d="M722,488 v102 M888,488 v102" stroke="#5d3a28" stroke-width="11"/>
    <g transform="rotate(-4 770 420)">
      <rect x="726" y="372" width="88" height="98" rx="5" fill="#f2e4c8" stroke="#85552f" stroke-width="7"/>
      <circle cx="770" cy="408" r="17" fill="#f2a65a"/>
      <path d="M738,462 q32,-30 64,0 l0,8 l-64,0 Z" fill="#3e7cb1"/>
      <path d="M756,392 l-4,-16 14,8 M784,392 l4,-16 -14,8" fill="#e8873a"/>
    </g>
    <g>
      <rect x="838" y="430" width="46" height="40" rx="6" fill="#c1503f" stroke="${INK}" stroke-width="3"/>
      <path d="M884,438 q22,4 0,24" fill="none" stroke="${INK}" stroke-width="4"/>
      <path d="M850,420 q6,-12 0,-22 M868,420 q6,-12 0,-22" fill="none" stroke="rgba(253,246,233,0.7)" stroke-width="3.4" stroke-linecap="round"/>
    </g>
  </g>
  <g>
    ${[0, 1, 2, 3, 4, 5].map((i) => `
      <path d="M${952 + i * 52},${590 - i * 52} h64 v20 h-64 Z" fill="#7d583c" stroke="${INK}" stroke-width="3"/>`).join("")}
    <path d="M946,548 L1280,238" stroke="#5d3a28" stroke-width="10" stroke-linecap="round"/>
    <path d="M990,506 v44 M1086,414 v44 M1182,322 v44" stroke="#5d3a28" stroke-width="7"/>
  </g>`;
}

/** Scene 3 — the lamp room. `lit` swaps the cold lens for the great beam. */
export function lampRoomScene({ lit = false, oiled = false } = {}) {
  const beam = lit ? `
    <g class="beam-sweep">
      <path d="M640,300 L-80,150 L-80,430 Z" fill="#ffd9a0" opacity="0.30"/>
      <path d="M640,300 L1360,150 L1360,430 Z" fill="#ffd9a0" opacity="0.30"/>
      <path d="M640,300 L-80,215 L-80,385 Z" fill="#ffe9c4" opacity="0.35"/>
      <path d="M640,300 L1360,215 L1360,385 Z" fill="#ffe9c4" opacity="0.35"/>
    </g>
    <circle cx="640" cy="300" r="215" fill="url(#lampGlow)"/>` : "";
  const flame = lit
    ? `<path d="M640,238 q34,52 0,96 q-34,-44 0,-96" fill="#ffb35c"/>
       <path d="M640,272 q18,30 0,58 q-18,-28 0,-58" fill="#fff3dd"/>`
    : oiled
      ? `<ellipse cx="640" cy="352" rx="34" ry="10" fill="#f6c177" opacity="0.85"/>`
      : `<ellipse cx="640" cy="352" rx="34" ry="10" fill="#4a4258"/>`;
  return `
  <defs>
    <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1d1838"/><stop offset="0.7" stop-color="#3d3663"/>
      <stop offset="1" stop-color="#5d4a72"/>
    </linearGradient>
    <radialGradient id="lampGlow"><stop offset="0" stop-color="#ffe9c4" stop-opacity="0.95"/>
      <stop offset="1" stop-color="#ffe9c4" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#nightSky)"/>
  ${stars(70, 987654)}
  <g fill="#2c2a55">
    <path d="M-40,120 q160,-70 340,-18 q180,-56 330,6 q-320,66 -670,12"/>
    <path d="M640,84 q190,-64 360,-14 q170,-48 320,10 q-330,58 -680,4"/>
  </g>
  <rect y="452" width="1280" height="150" fill="#1d2b52"/>
  ${waves(486, "#8fb0d4", 0.45, 2)}${waves(528, "#7d9cc4", 0.36, 1)}${waves(566, "#a8c6e0", 0.3, 0)}
  <g>
    <path d="M150,512 l26,-14 h64 l18,14 q-54,12 -108,0" fill="#31456b"/>
    <rect x="196" y="476" width="6" height="26" fill="#31456b"/>
    <circle cx="199" cy="470" r="6" fill="${lit ? "#ffd9a0" : "#8a7f96"}"/>
    ${lit ? `<circle cx="199" cy="470" r="26" fill="url(#lampGlow)"/>` : ""}
  </g>
  ${beam}
  <g stroke="#22304d" stroke-width="16">
    <path d="M120,720 L120,60 M1160,720 L1160,60 M120,60 H1160"/>
  </g>
  <g stroke="rgba(168,198,224,0.20)" stroke-width="7">
    <path d="M380,60 V470 M900,60 V470"/>
  </g>
  <path d="M0,600 L1280,600 L1280,720 L0,720 Z" fill="#3a2c50"/>
  <path d="M0,600 H1280" stroke="#22304d" stroke-width="8"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${i * 170},720 L${i * 170 + 60},600" stroke="rgba(20,12,34,0.4)" stroke-width="5"/>`).join("")}
  <g>
    <path d="M470,600 L520,430 H760 L810,600 Z" fill="#31456b" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="500" y="404" width="280" height="34" rx="8" fill="#22304d" stroke="${INK}" stroke-width="3"/>
    <g>
      <path d="M540,404 L566,196 Q640,168 714,196 L740,404 Z" fill="rgba(168,198,224,0.16)" stroke="#a8c6e0" stroke-width="4" stroke-linejoin="round"/>
      ${[0, 1, 2, 3, 4].map((i) => `<path d="M${552 + i * 8},${368 - i * 40} Q640,${348 - i * 40} ${728 - i * 8},${368 - i * 40}"
        fill="none" stroke="${lit ? "#ffd9a0" : "#7d9cc4"}" stroke-width="6" opacity="${lit ? 0.95 : 0.65}"/>`).join("")}
      ${flame}
      <path d="M566,196 Q640,168 714,196" fill="none" stroke="#22304d" stroke-width="12"/>
      <path d="M612,182 L640,138 L668,182 Z" fill="#22304d" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="640" cy="130" r="9" fill="#c1503f" stroke="${INK}" stroke-width="2.6"/>
    </g>
    <g>
      <circle cx="812" cy="470" r="40" fill="none" stroke="#85552f" stroke-width="11"/>
      <path d="M812,430 v80 M772,470 h80 M784,442 l56,56 M840,442 l-56,56" stroke="#85552f" stroke-width="8"/>
      <circle cx="812" cy="470" r="11" fill="#e9b949" stroke="${INK}" stroke-width="2.6"/>
      <path d="M812,470 L812,512" stroke="#5d3a28" stroke-width="9"/>
    </g>
  </g>
  <g>
    <path d="M952,600 L1006,452 L1030,460 L990,600 Z" fill="#5d3a28"/>
    <path d="M1052,600 L1006,452 L1030,460 L1084,600 Z" fill="#4a2f20"/>
    <g transform="rotate(-24 1018 448)">
      <rect x="946" y="430" width="150" height="34" rx="16" fill="#b3543f" stroke="${INK}" stroke-width="3.5"/>
      <rect x="1078" y="424" width="34" height="46" rx="8" fill="#e9b949" stroke="${INK}" stroke-width="3"/>
      <rect x="946" y="430" width="26" height="34" fill="#8c4230"/>
    </g>
  </g>
  <g>
    <path d="M196,600 L196,486 Q196,452 230,452 Q264,452 264,486 L264,600 Z" fill="#22304d" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="248" cy="532" r="6" fill="#e9b949"/>
  </g>`;
}
