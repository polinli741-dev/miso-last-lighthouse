// The story: three scenes, one storm, one dark lamp.
// Miso the cat keeps the last lighthouse on the point. The mail boat is due at
// dusk, the lamp is out of oil, and Captain Gulliver is sitting on the only key.
// Every puzzle is solved from the story — a trade, a key, a can of oil, a match —
// and Gulliver remembers exactly what you did for him.

export const ITEMS = {
  fish: { name: "a silvery fish" },
  key: { name: "the brass key" },
  oilcan: { name: "the oil can" },
  matches: { name: "a box of matches" },
};

export function freshState() {
  return {
    scene: "dock",
    inventory: [],
    selected: null,
    flags: {
      metGull: false, tradedFish: false, cabinetOpen: false,
      canFull: false, lampOiled: false, lampLit: false,
      stoveLit: false, endingSeen: false,
    },
  };
}

export function objectiveFor(state) {
  const f = state.flags;
  if (f.endingSeen) return "the mail boat is safe — the evening watch is yours";
  if (f.lampLit) return "now crank the lens, and let the beam sweep";
  if (f.lampOiled) return "oil in the lamp — now it wants a spark";
  if (f.canFull) return "carry the oil up to the lamp room";
  if (f.cabinetOpen) return "fill the oil can from the barrel";
  if (state.inventory.includes("key")) return "the brass key opens the oil cabinet in the cottage";
  if (state.inventory.includes("fish")) return "Captain Gulliver would trade his key for that fish";
  return "the lamp is dark and the mail boat is due — find a way to light it";
}

const say = (speaker, text) => ({ speaker, text });
const miso = (text) => say("Miso", text);
const gull = (text) => say("Captain Gulliver", text);
const narrator = (text) => say("", text);

// Each hotspot: where it stands, what the cursor calls it, where Miso walks to,
// and what happens when she uses it (with `item` selected, or bare paws).
export const SCENES = {
  dock: {
    title: "The harbour dock",
    walkBand: [150, 1080],
    groundY: 648,
    hotspots: [
      {
        id: "fish-crate", x: 548, y: 472, w: 150, h: 112, walkX: 600,
        verb: (s) => (s.inventory.includes("fish") || s.flags.tradedFish ? "Look at the fish crates" : "Take a fish"),
        use(s) {
          if (s.flags.tradedFish) return [miso("The crates smell of salt and supper. Gulliver already ate his share.")];
          if (s.inventory.includes("fish")) return [miso("One fish is plenty. I am a lighthouse cat, not a fishmonger.")];
          s.inventory.push("fish");
          return [
            narrator("Miso hooks a silvery fish out of the top crate."),
            miso("Still fresh. And I know a certain captain who collects shiny things... and snacks."),
          ];
        },
      },
      {
        id: "gulliver", x: 772, y: 338, w: 170, h: 150, walkX: 760,
        verb: (s) => (s.flags.tradedFish ? "Talk to Captain Gulliver" : "Talk to the seagull"),
        use(s, item) {
          if (s.flags.tradedFish) {
            return [
              gull("Fish-bringer! Best trade I ever made, and I once traded a button for a whole pie."),
              miso("Keep an eye on the mail boat for me, Captain."),
              gull("Aye. If she shows her light, I'll shout. Loudly. It's my one talent."),
            ];
          }
          if (item === "fish" || s.inventory.includes("fish")) {
            s.inventory = s.inventory.filter((i) => i !== "fish");
            s.inventory.push("key");
            s.flags.tradedFish = true;
            s.selected = null;
            return [
              gull("Is that... a whole silvery fish? For me?"),
              miso("For the brass key in your beak, Captain. The lamp needs its oil, and the oil is locked away."),
              gull("Done! Pleasure doing business. You are officially my favourite cat on this entire point."),
              narrator("Miso takes the brass key. Gulliver swallows the fish in one proud gulp."),
            ];
          }
          if (!s.flags.metGull) {
            s.flags.metGull = true;
            return [
              gull("Halt! Captain Gulliver, harbour master, keeper of this post and this key."),
              miso("That key opens the oil cabinet, Captain. The lamp is dark and a storm is coming."),
              gull("And I am hungry, keeper-cat. A fish for the key. A fair trade, by the ancient law of the dock."),
            ];
          }
          return [gull("A fish, Miso. Silvery. Fresh. Then the key is yours. The law is the law.")];
        },
      },
      {
        id: "boat", x: 110, y: 300, w: 330, h: 240, walkX: 330,
        verb: () => "Look at the fishing boat",
        use() {
          return [
            miso("Old Petrel, tied up safe for the storm. Her lantern still burns."),
            miso("If only the big lamp up there were as easy to keep lit."),
          ];
        },
      },
      {
        id: "cottage-door", x: 1158, y: 452, w: 110, h: 240, walkX: 1100,
        verb: () => "Go into the cottage",
        use(s) { s.scene = "cottage"; return []; },
      },
    ],
  },

  cottage: {
    title: "The keeper's cottage",
    walkBand: [270, 1080],
    groundY: 648,
    hotspots: [
      {
        id: "stove", x: 188, y: 380, w: 180, h: 200, walkX: 380,
        verb: (s) => (!s.inventory.includes("matches") && !s.flags.lampLit ? "Look by the stove" : "Warm up by the stove"),
        use(s, item) {
          if (!s.inventory.includes("matches") && !s.flags.lampLit) {
            s.inventory.push("matches");
            return [
              narrator("By the cold stove, Miso finds the keeper's box of matches."),
              miso("Dry matches. Half the battle, right here in my satchel."),
            ];
          }
          if (item === "matches" && !s.flags.stoveLit) {
            s.flags.stoveLit = true;
            return [
              narrator("Miso strikes a match and coaxes the stove awake. The cottage exhales."),
              miso("There. A warm home to come back to, once the lamp is lit."),
            ];
          }
          return [miso(s.flags.stoveLit
            ? "Warm whiskers, warm heart. Now — the lamp."
            : "Cold iron and yesterday's ash. The kettle can wait until the lamp burns.")];
        },
      },
      {
        id: "oil-can", x: 640, y: 520, w: 90, h: 80, walkX: 660,
        verb: (s) => (s.inventory.includes("oilcan") ? "Look at the rug" : "Take the oil can"),
        use(s) {
          if (s.inventory.includes("oilcan")) return [miso("The rug has seen a hundred winters of wet paws. It forgives us.")];
          s.inventory.push("oilcan");
          return [
            narrator("Miso picks up the empty oil can by the door."),
            miso("Light as a feather. It wants filling from the barrel — if the cabinet ever opens."),
          ];
        },
      },
      {
        id: "cabinet", x: 448, y: 276, w: 176, h: 300, walkX: 640,
        verb: (s) => (s.flags.cabinetOpen ? "Fill the can from the oil barrel" : "Try the oil cabinet"),
        use(s, item) {
          if (!s.flags.cabinetOpen) {
            if (item === "key" || s.inventory.includes("key")) {
              s.flags.cabinetOpen = true;
              s.selected = null;
              return [
                narrator("The brass key turns with a deep, satisfied clunk. The cabinet swings open."),
                miso("There you are, beautiful barrel. Gulliver, you magnificent bird."),
              ];
            }
            return [
              miso("Locked. The oil barrel sleeps behind this door, and the key is..."),
              miso("...in a seagull's beak. Of course it is."),
            ];
          }
          if (!s.inventory.includes("oilcan")) {
            return [miso("The barrel is full, but I need the oil can to carry any up the stairs.")];
          }
          if (s.flags.canFull) return [miso("The can is already full and heavy. Up the stairs with it, Miso.")];
          s.flags.canFull = true;
          s.selected = null;
          return [
            narrator("Miso fills the can to the brim. It sloshes, golden and promising."),
            miso("Full. Now up to the lamp room, carefully, tail high."),
          ];
        },
      },
      {
        id: "photo", x: 700, y: 360, w: 230, h: 140, walkX: 800,
        verb: () => "Look at the photograph",
        use() {
          return [
            miso("Keeper Tomas and me, the winter I arrived in a fish crate."),
            miso("He used to say: a light kept is a promise kept. I'm keeping it, Tomas."),
          ];
        },
      },
      {
        id: "stairs", x: 950, y: 240, w: 320, h: 350, walkX: 1000,
        verb: () => "Climb to the lamp room",
        use(s) { s.scene = "lamp"; return []; },
      },
      {
        id: "dock-door", x: 56, y: 256, w: 186, h: 340, walkX: 280,
        verb: () => "Go out to the dock",
        use(s) { s.scene = "dock"; return []; },
      },
    ],
  },

  lamp: {
    title: "The lamp room",
    walkBand: [300, 980],
    groundY: 648,
    hotspots: [
      {
        id: "lamp", x: 520, y: 130, w: 240, h: 300, walkX: 520,
        verb: (s) => (s.flags.lampLit ? "Admire the great lamp" : "Tend the great lamp"),
        use(s, item) {
          const f = s.flags;
          if (f.lampLit) return [miso("Look at her burn. Steady as a heartbeat, bright as a promise.")];
          if (!f.lampOiled) {
            if ((item === "oilcan" || s.inventory.includes("oilcan")) && f.canFull) {
              f.lampOiled = true;
              f.canFull = false;
              s.selected = null;
              return [
                narrator("Miso pours the oil in a slow golden thread. The lamp drinks it up."),
                miso("Full to the wick. Now — a spark, if my matches are dry."),
              ];
            }
            if (s.inventory.includes("oilcan")) return [miso("The can is empty. The barrel in the cottage cabinet is where oil lives.")];
            return [miso("The great lamp, cold and dark. She needs oil first, then a flame.")];
          }
          if (item === "matches" || s.inventory.includes("matches")) {
            f.lampLit = true;
            s.selected = null;
            return [
              narrator("One match. One held breath. The wick catches — and the lamp room blooms with light."),
              miso("There you are. Now the crank, and let the whole sea see you."),
            ];
          }
          return [miso("Oiled and ready, but no spark. The matches are down by the cottage stove.")];
        },
      },
      {
        id: "crank", x: 756, y: 414, w: 120, h: 130, walkX: 740,
        verb: () => "Turn the lens crank",
        use(s) {
          const f = s.flags;
          if (!f.lampLit) return [miso("No use cranking a dark lamp. Oil and flame first, then the turning.")];
          if (f.endingSeen) return [miso("Round and round she goes, sweeping the storm aside.")];
          f.endingSeen = true;
          return [
            narrator("Miso leans her whole weight into the crank. The great lens begins to turn."),
            narrator("A beam of light strides out over the water — and far off, a small boat answers with its own lamp."),
            gull("MAIL BOAT! I SEE HER! SHE SEES THE LIGHT!"),
            miso("A light kept is a promise kept. Welcome home, little boat."),
            narrator("The storm arrives to find the point already shining. Miso's watch is done — for tonight."),
          ];
        },
      },
      {
        id: "telescope", x: 930, y: 400, w: 190, h: 200, walkX: 920,
        verb: () => "Look through the telescope",
        use(s) {
          return [miso(s.flags.lampLit
            ? "There she is — the mail boat, riding the swell, steering by our beam."
            : "Out there in the dark: whitecaps, storm cloud, and somewhere a mail boat feeling for the shore.")];
        },
      },
      {
        id: "hatch", x: 186, y: 442, w: 90, h: 160, walkX: 330,
        verb: () => "Climb down to the cottage",
        use(s) { s.scene = "cottage"; return []; },
      },
    ],
  },
};
