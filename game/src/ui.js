// The interface layer: dialogue lines that queue and type themselves in,
// the satchel strip along the bottom, the objective whisper, and the paw cursor
// that tells you what will answer back before you click.

import { ITEMS } from "./story.js";
import { itemIcons } from "./art-cat.js";

export class Dialogue {
  constructor(root) {
    this.root = root;
    this.speakerEl = root.querySelector(".speaker");
    this.lineEl = root.querySelector(".line");
    this.queue = [];
    this.timer = null;
    this.typing = null;
  }

  get busy() {
    return this.queue.length > 0 || this.root.classList.contains("show");
  }

  say(lines) {
    for (const line of lines) this.queue.push(line);
    if (!this.root.classList.contains("show")) this.next();
  }

  next() {
    clearTimeout(this.timer);
    const line = this.queue.shift();
    if (!line) {
      this.root.classList.remove("show");
      return;
    }
    this.speakerEl.textContent = line.speaker;
    this.speakerEl.style.display = line.speaker ? "block" : "none";
    this.root.classList.add("show");
    // Type the line in, letter by letter, so it reads like speech.
    const full = line.text;
    let shown = 0;
    clearInterval(this.typing);
    this.lineEl.textContent = "";
    this.typing = setInterval(() => {
      shown += 2;
      this.lineEl.textContent = full.slice(0, shown);
      if (shown >= full.length) clearInterval(this.typing);
    }, 14);
    const readTime = Math.max(2100, full.length * 52);
    this.timer = setTimeout(() => this.next(), readTime);
  }

  /** Clicking during dialogue hurries it along, never skips the story. */
  advance() {
    if (this.root.classList.contains("show")) this.next();
  }
}

export function renderInventory(el, state, onSelect) {
  el.querySelectorAll(".slot").forEach((slot) => slot.remove());
  const objective = el.querySelector("#objective");
  for (let i = 0; i < 4; i++) {
    const item = state.inventory[i];
    const slot = document.createElement("div");
    slot.className = "slot" + (item ? " filled" : "") + (state.selected === item && item ? " selected" : "");
    slot.title = item ? ITEMS[item].name : "";
    if (item) {
      slot.innerHTML = itemIcons[item];
      slot.addEventListener("pointerdown", (event) => {
        event.stopPropagation();
        onSelect(state.selected === item ? null : item);
      });
    }
    el.insertBefore(slot, objective);
  }
}

export function setObjective(el, text) {
  el.querySelector("#objective").textContent = text;
}

export class PawCursor {
  constructor(el) {
    this.el = el;
    this.verbEl = el.querySelector(".verb");
  }

  move(x, y) {
    this.el.style.left = `${x}px`;
    this.el.style.top = `${y}px`;
  }

  hover(verb) {
    this.el.classList.toggle("active", Boolean(verb));
    if (verb) this.verbEl.textContent = verb;
  }
}
