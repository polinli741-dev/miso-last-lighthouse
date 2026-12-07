// Miso & the Last Lighthouse — engine.
// Renders the painted scene, walks Miso to what you click, routes verbs and
// inventory items into story.js, and keeps the satchel and objective honest.
// Keyboard: arrows walk, Tab cycles hotspots, Enter uses, 1-4 pick an item.

import { dockScene, cottageScene, lampRoomScene } from "./art-scenes.js";
import { misoCat, captainGulliver } from "./art-cat.js";
import { SCENES, freshState, objectiveFor } from "./story.js";
import { Dialogue, PawCursor, renderInventory, setObjective } from "./ui.js";
import { sounds } from "./audio.js";

const stage = document.getElementById("stage");
const sceneEl = document.getElementById("scene");
const inventoryEl = document.getElementById("inventory");
const dialogue = new Dialogue(document.getElementById("dialogue"));
const cursor = new PawCursor(document.getElementById("cursor"));
const fadeEl = document.getElementById("fade");
const statusEl = document.getElementById("status");

const state = freshState();
const miso = { x: 430, targetX: 430, facing: 1, walking: false, pending: null };
let started = false;
let focusedHotspot = null;

const BACKDROPS = {
  dock: () => dockScene(),
  cottage: () => cottageScene({ cabinetOpen: state.flags.cabinetOpen, stoveLit: state.flags.stoveLit }),
  lamp: () => lampRoomScene({ lit: state.flags.lampLit, oiled: state.flags.lampOiled }),
};

function hotspotMarkers(scene) {
  return scene.hotspots.map((h) => `
    <g class="hotspot" data-id="${h.id}">
      <ellipse class="glow" cx="${h.x + h.w / 2}" cy="${h.y + h.h / 2}"
               rx="${h.w / 2 + 14}" ry="${h.h / 2 + 12}"
               fill="rgba(246,193,119,0.16)" stroke="rgba(246,193,119,0.85)"
               stroke-width="2.5" stroke-dasharray="7 6"/>
      <g class="marker" transform="translate(${h.x + h.w / 2},${h.y + 6})">
        <circle r="9" fill="rgba(43,33,53,0.72)" stroke="#f6c177" stroke-width="2"/>
        <circle cx="-3.4" cy="-2" r="1.9" fill="#f6c177"/><circle cx="0" cy="-4" r="1.9" fill="#f6c177"/>
        <circle cx="3.4" cy="-2" r="1.9" fill="#f6c177"/>
        <ellipse cx="0" cy="3" rx="3.6" ry="2.8" fill="#f6c177"/>
      </g>
      <rect x="${h.x}" y="${h.y}" width="${h.w}" height="${h.h}" fill="transparent"/>
    </g>`).join("");
}

function renderScene() {
  const scene = SCENES[state.scene];
  const gulliver = state.scene === "dock"
    ? `<g transform="translate(852,452)">${captainGulliver({ holdingKey: !state.flags.tradedFish })}</g>`
    : "";
  sceneEl.innerHTML = `
    <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" role="img"
         aria-label="${scene.title}">
      ${BACKDROPS[state.scene]()}
      ${gulliver}
      <g id="miso-layer" transform="translate(${miso.x},${scene.groundY}) scale(${miso.facing},1)">
        ${misoCat()}
      </g>
      ${hotspotMarkers(scene)}
    </svg>`;
  bindHotspots();
  refreshChrome();
}

function refreshChrome() {
  renderInventory(inventoryEl, state, (item) => {
    state.selected = item;
    refreshChrome();
  });
  setObjective(inventoryEl, objectiveFor(state));
  statusEl.textContent = `${SCENES[state.scene].title}. ${objectiveFor(state)}`;
}

function bindHotspots() {
  for (const el of sceneEl.querySelectorAll(".hotspot")) {
    const hotspot = SCENES[state.scene].hotspots.find((h) => h.id === el.dataset.id);
    el.addEventListener("pointerenter", () => {
      focusedHotspot = hotspot;
      cursor.hover(verbFor(hotspot));
    });
    el.addEventListener("pointerleave", () => cursor.hover(null));
    el.addEventListener("pointerdown", (event) => {
      event.stopPropagation();
      if (!started) return;
      if (dialogue.busy) { dialogue.advance(); return; }
      walkTo(hotspot.walkX, () => useHotspot(hotspot));
    });
  }
}

function verbFor(hotspot) {
  const base = hotspot.verb(state);
  if (state.selected && !base.startsWith("Go") && !base.startsWith("Climb")) {
    return `Use ${state.selected === "key" ? "the brass key" : state.selected} — ${base.charAt(0).toLowerCase()}${base.slice(1)}`;
  }
  return base;
}

function useHotspot(hotspot) {
  const before = JSON.stringify(state.flags) + state.inventory.join() + state.scene;
  const lines = hotspot.use(state, state.selected);
  const after = JSON.stringify(state.flags) + state.inventory.join() + state.scene;
  if (lines.length) dialogue.say(lines);
  if (hotspot.id === "gulliver") sounds.gull();
  if (state.flags.tradedFish && before !== after && hotspot.id === "gulliver") sounds.trade();
  if (hotspot.id === "fish-crate" || hotspot.id === "oil-can") sounds.pickup();
  if (hotspot.id === "cabinet" && state.flags.cabinetOpen) sounds.unlock();
  if (hotspot.id === "lamp" && state.flags.lampLit) sounds.lampLit();
  if (hotspot.id === "crank" && state.flags.endingSeen) sounds.crank();
  const sceneChanged = !before.endsWith(state.scene) && SCENES[state.scene] &&
    JSON.parse(JSON.stringify(state.scene)) !== undefined && before.slice(-state.scene.length) !== state.scene;
  if (sceneChanged || (lines.length === 0 && before !== after)) {
    fadeEl.classList.add("on");
    setTimeout(() => {
      miso.x = state.scene === "dock" ? 1010 : state.scene === "cottage" ? 360 : 400;
      miso.targetX = miso.x;
      renderScene();
      fadeEl.classList.remove("on");
    }, 340);
  } else {
    renderScene();
  }
}

function walkTo(x, then) {
  const [lo, hi] = SCENES[state.scene].walkBand;
  miso.targetX = Math.max(lo, Math.min(hi, x));
  miso.pending = then || null;
  miso.walking = Math.abs(miso.targetX - miso.x) > 6;
  if (!miso.walking && then) { miso.pending = null; then(); }
}

let lastStepAt = 0;
function tick(now) {
  const layer = sceneEl.querySelector("#miso-layer");
  if (layer) {
    if (miso.walking) {
      const dx = miso.targetX - miso.x;
      const step = Math.sign(dx) * Math.min(Math.abs(dx), 4.6);
      miso.x += step;
      miso.facing = step >= 0 ? 1 : -1;
      if (now - lastStepAt > 210) { sounds.step(); lastStepAt = now; }
      if (Math.abs(miso.targetX - miso.x) <= 5) {
        miso.walking = false;
        const then = miso.pending;
        miso.pending = null;
        if (then) then();
      }
    }
    const bob = miso.walking ? Math.abs(Math.sin(now / 95)) * -7 : Math.sin(now / 900) * -2;
    const tail = Math.sin(now / (miso.walking ? 160 : 700)) * 7;
    layer.setAttribute("transform",
      `translate(${miso.x},${SCENES[state.scene].groundY + bob}) scale(${miso.facing},1)`);
    const tailEl = layer.querySelector(".miso-tail");
    if (tailEl) tailEl.setAttribute("transform", `rotate(${tail} -34 -30)`);
    const scarfEl = layer.querySelector(".miso-scarf-tail");
    if (scarfEl) scarfEl.setAttribute("transform", `rotate(${Math.sin(now / 480) * 5} 6 -52)`);
  }
  requestAnimationFrame(tick);
}

stage.addEventListener("pointermove", (event) => {
  const rect = stage.getBoundingClientRect();
  cursor.move(event.clientX - rect.left, event.clientY - rect.top);
});

stage.addEventListener("pointerdown", (event) => {
  if (!started) return;
  if (dialogue.busy) { dialogue.advance(); return; }
  const rect = stage.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 1280;
  const y = ((event.clientY - rect.top) / rect.height) * 720;
  if (y > 470) walkTo(x);
});

document.addEventListener("keydown", (event) => {
  if (!started) return;
  const scene = SCENES[state.scene];
  if (event.key === "ArrowLeft") walkTo(miso.x - 130);
  else if (event.key === "ArrowRight") walkTo(miso.x + 130);
  else if (event.key === "Tab") {
    event.preventDefault();
    const list = scene.hotspots;
    const idx = focusedHotspot ? list.indexOf(focusedHotspot) : -1;
    focusedHotspot = list[(idx + 1) % list.length];
    sceneEl.querySelectorAll(".hotspot").forEach((el) =>
      el.classList.toggle("focused", el.dataset.id === focusedHotspot.id));
    cursor.hover(verbFor(focusedHotspot));
  } else if (event.key === "Enter" && focusedHotspot) {
    if (dialogue.busy) dialogue.advance();
    else walkTo(focusedHotspot.walkX, () => useHotspot(focusedHotspot));
  } else if (["1", "2", "3", "4"].includes(event.key)) {
    const item = state.inventory[Number(event.key) - 1];
    state.selected = state.selected === item ? null : item || null;
    refreshChrome();
  } else if (event.key === "Escape") {
    state.selected = null;
    refreshChrome();
  }
});

function begin() {
  started = true;
  document.getElementById("title-card").classList.add("hidden");
  dialogue.say([
    { speaker: "", text: "Dusk on the point. The storm is an hour out, the mail boat is due, and the great lamp is dark." },
    { speaker: "Miso", text: "Right, paws. Oil, flame, and a turning lens — before the weather gets here." },
  ]);
}

document.getElementById("start-button").addEventListener("click", begin);

// Screenshot presets: ?shot=cover|cottage|lamp|end stages a truthful moment of
// play — same code, same art — so the cover shows the game at its most complete.
const SHOTS = {
  cover() {
    state.inventory = ["fish", "matches"];
    state.flags.metGull = true;
    miso.x = 380;
    dialogue.say([{ speaker: "Captain Gulliver", text: "Is that... a whole silvery fish? For me?" }]);
  },
  cottage() {
    state.scene = "cottage";
    state.inventory = ["key", "oilcan", "matches"];
    state.flags.cabinetOpen = true;
    state.flags.tradedFish = true;
    miso.x = 884;
    miso.facing = -1;
    dialogue.say([{ speaker: "Miso", text: "There you are, beautiful barrel." }]);
  },
  lamp() {
    state.scene = "lamp";
    state.inventory = ["oilcan", "matches"];
    state.flags.cabinetOpen = true;
    state.flags.tradedFish = true;
    state.flags.lampOiled = true;
    state.flags.lampLit = true;
    miso.x = 500;
    dialogue.say([{ speaker: "Miso", text: "There you are. Now the crank, and let the whole sea see you." }]);
  },
  end() {
    state.scene = "lamp";
    state.inventory = ["oilcan", "matches"];
    state.flags.cabinetOpen = true;
    state.flags.tradedFish = true;
    state.flags.lampOiled = true;
    state.flags.lampLit = true;
    state.flags.endingSeen = true;
    miso.x = 400;
    dialogue.say([{ speaker: "Miso", text: "A light kept is a promise kept. Welcome home, little boat." }]);
  },
};

const shot = new URLSearchParams(location.search).get("shot");
if (shot && SHOTS[shot]) {
  started = true;
  const still = document.createElement("style");
  still.textContent = "* { transition: none !important; animation: none !important; }";
  document.head.appendChild(still);
  document.getElementById("title-card").style.display = "none";
  document.getElementById("cursor").style.display = "none";
  SHOTS[shot]();
  // Hold the staged line still for the camera: no auto-advance.
  clearTimeout(dialogue.timer);
  dialogue.queue = [];
}
renderScene();
requestAnimationFrame(tick);
