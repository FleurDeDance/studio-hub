/* ==========================================================================
   Fleur de Dance Studio Hub — Ecosystem Catalog & Intent Router Data
   Single source of truth for all Fleur de Dance studio web apps, mood routes,
   and multi-app session recipes.
   Tip: Set `comingSoon: false` on any staged app below when it goes live!
   ========================================================================== */

window.FDD_STUDIO_DATA = {
  hubVersion: "1.3.0",
  brand: {
    name: "Fleur de Dance",
    hubTitle: "Studio Hub",
    website: "https://fleurdedance.com",
    movementGamesUrl: "https://fleurdedance.com/movement-games/"
  },

  /* ------------------------------------------------------------------------
     THE 4 CORE ROUTES ("How do you want to move today?")
     ------------------------------------------------------------------------ */
  routes: [
    {
      id: "body-prep",
      label: "Warm-Up & Body Prep",
      shortLabel: "Body Prep",
      kicker: "Arrive & Stabilize",
      summary: "Joint-friendly activation, 360° breathing, grounding warm-up arcs, and pocket ear warm-ups.",
      accent: "#3D8B74",
      accentSoft: "rgba(61, 139, 116, 0.16)",
      icon: "sunrise",
      recommendedCombo: {
        title: "Recommended 10-Min Arrival Flow",
        description: "Turn on deep joint support with 2–3 cards in Tensegrity Quest, then flow through the 5-Minute Elemental Warm-Up Arc.",
        appIds: ["tensegrity-quest", "the-elemental-deck"]
      },
      appOrder: [
        "tensegrity-quest",
        "the-elemental-deck",
        "downbeat-decoder",
        "movement-atlas-wcs"
      ]
    },
    {
      id: "creative-flow",
      label: "Creative Flow & Improv",
      shortLabel: "Creative Flow",
      kicker: "Explore & Express",
      summary: "Break out of autopilot with elemental qualities, Laban/Bartenieff cues, and solo musical improvisation.",
      accent: "#9D7CF4",
      accentSoft: "rgba(157, 124, 244, 0.16)",
      icon: "flow",
      recommendedCombo: {
        title: "Recommended Habit-Breaker Session",
        description: "Pick a Single-Card Focus or Habit-Breaker prompt in Movement Catalyst, then layer it over a live groove in The Phrase Architect.",
        appIds: ["movement-catalyst", "the-phrase-architect"]
      },
      appOrder: [
        "the-elemental-deck",
        "movement-catalyst",
        "the-phrase-architect"
      ]
    },
    {
      id: "technique-musicality",
      label: "Technique & Musicality",
      shortLabel: "Technique",
      kicker: "Study & Refine",
      summary: "Train Boom vs. Tick ear accuracy, decode 32-beat pattern math, drill WCS foundations, and build joint control.",
      accent: "#16A394",
      accentSoft: "rgba(22, 163, 148, 0.16)",
      icon: "compass",
      recommendedCombo: {
        title: "Recommended Ear-to-Phrase Progression",
        description: "Lock into Boom (1, 3, 5, 7) vs. Tick (2, 4, 6, 8) in Downbeat Decoder, then zoom out to 32-beat phrasing & Bridge to 1 in The Phrase Architect.",
        appIds: ["downbeat-decoder", "the-phrase-architect"]
      },
      appOrder: [
        "downbeat-decoder",
        "the-phrase-architect",
        "slot-and-roll",
        "tensegrity-quest",
        "movement-atlas-wcs"
      ]
    },
    {
      id: "partner-game-night",
      label: "Partner Play & Game Night",
      shortLabel: "Game Night",
      kicker: "Connect & Play",
      summary: "WCS dice rolls, 24 Twist Cards, Flip Detector ear quizzes, secret partner cues, and 10-foot studio TV modes.",
      accent: "#E86075",
      accentSoft: "rgba(232, 96, 117, 0.16)",
      icon: "spark",
      recommendedCombo: {
        title: "Recommended Social Floor Jam",
        description: "Test the room with Downbeat Decoder's Flip Detector, break the ice with Secret Mismatch, then throw Slot & Roll onto the studio TV!",
        appIds: ["downbeat-decoder", "movement-catalyst", "slot-and-roll"]
      },
      appOrder: [
        "slot-and-roll",
        "the-phrase-architect",
        "downbeat-decoder",
        "movement-catalyst",
        "the-elemental-deck"
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     THE FLEUR DE DANCE STUDIO APPS
     Set `comingSoon: true` to hold an app back until published.
     ------------------------------------------------------------------------ */
  apps: [
    {
      id: "downbeat-decoder",
      name: "Downbeat Decoder",
      subtitle: "Boom & Tick Pocket Lab • Multi-Stem Ear Training",
      description: "Train your ears to separate the Boom (1, 3, 5, 7) from the Tick (2, 4, 6, 8) with a live 5-stem synthesizer, Catch the Pocket tap game, Flip Detector quizzes, and Beginner-to-Experienced trap grooves.",
      url: "https://fleurdedance.github.io/downbeat-decoder/",
      status: "live",
      accent: "#14b8a6",
      badge: "Ear Training Lab",
      glyph: "downbeat",
      routes: ["technique-musicality", "body-prep", "partner-game-night"],
      styles: ["wcs", "ballroom", "any-dance"],
      players: ["solo", "partner", "group"],
      duration: "5–20 min",
      hasAudio: true,
      hasProjector: true,
      tags: ["downbeat", "upbeat", "boom", "tick", "pocket", "ear training", "stems", "rhythm", "flip detector", "wcs", "musicality", "projector", "ghost dropout"],
      highlights: [
        "5-stem Strip & Reveal + Hold-to-Isolate (S)",
        "Catch the Pocket adaptive timing game",
        "Flip Detector (Cold Drop-In & Locked or Flipped?)",
        "Beginner → Experienced Trap grooves + Projector"
      ],
      routeTips: {
        "technique-musicality": "Start in Stem Lab with the Band Mix Slider & Hold-to-Isolate (S), then test yourself in Catch the Pocket.",
        "body-prep": "Run Studio Floor Auto-Cycle on Slow WCS Groove to settle your weight into the Boom (1, 3, 5, 7) before dancing.",
        "partner-game-night": "Project Flip Detector on the studio TV and challenge the room on Double-Kick Funk & Four-on-the-Floor traps!"
      }
    },
    {
      id: "the-phrase-architect",
      name: "The Phrase Architect",
      subtitle: "Musicality Lab • 32-Beat Phrasing & Pattern Math",
      description: "Hear and feel 4×8 musical architecture, hunt surprise hits with a 10-ft teleprompter, solve Bridge to 1 pattern math, and map real songs in Track Lab.",
      url: "https://fleurdedance.github.io/the-phrase-architect/",
      status: "live",
      accent: "#eab308",
      badge: "Musicality Lab",
      glyph: "phrase",
      routes: ["technique-musicality", "creative-flow", "partner-game-night"],
      styles: ["wcs", "ballroom", "any-dance"],
      players: ["solo", "partner", "group"],
      duration: "5–30 min",
      hasAudio: true,
      hasProjector: true,
      tags: ["32-beat", "musicality", "wcs", "hit hunter", "bridge to 1", "bpm", "metronome", "track lab", "phrasing", "ballroom", "country", "projector"],
      highlights: [
        "4×8 Phrase Pulse & custom beat pinning",
        "Hit Hunter teleprompter + Elemental crossover",
        "Bridge to 1 (6 & 8-count pattern math)",
        "Track Lab MP3 loader & Room Music Sync"
      ],
      routeTips: {
        "technique-musicality": "Open Bridge to 1 to see how 6- and 8-count patterns cross barlines and land cleanly on Major 1.",
        "creative-flow": "Use Phrase Pulse or Track Lab to pin custom accents, melts, and pauses over your favorite song.",
        "partner-game-night": "Switch to Hit Hunter, press P for 10-ft Projector Mode, and toggle the Elemental Deck Crossover!"
      }
    },
    {
      id: "slot-and-roll",
      name: "Slot & Roll",
      subtitle: "West Coast Swing Modular Dice Game",
      description: "Roll modular West Coast Swing patterns across Foundations and Social Floor modes, draw from 24 Twist Cards, lock 24/32-beat phrases, and dance to the built-in 92 BPM mix.",
      url: "https://fleurdedance.github.io/slot-and-roll/",
      status: "live",
      accent: "#d97706",
      badge: "WCS Dice Game",
      glyph: "dice",
      routes: ["partner-game-night", "technique-musicality"],
      styles: ["wcs"],
      players: ["partner", "group"],
      duration: "10–45 min",
      hasAudio: true,
      hasProjector: true,
      tags: ["wcs", "west coast swing", "dice", "twist cards", "triple families", "game night", "youtube", "92 bpm", "projector", "partner"],
      highlights: [
        "Foundations (1-Die) & Social Floor (2-Dice)",
        "Three Triple Families + 24 Twist Cards",
        "24/32 Phrase Lock & Extension Tips",
        "Studio Projector View + FDD 92 BPM Mix"
      ],
      routeTips: {
        "partner-game-night": "Switch to Social Floor Mode + Projector View, roll a sequence, and deal a Twist Card for the room!",
        "technique-musicality": "Use Foundations Mode with Phrase Lock enabled to drill Three Triple Families and clean extensions."
      }
    },
    {
      id: "the-elemental-deck",
      name: "The Elemental Deck",
      subtitle: "Earth • Water • Fire • Air • Aether Movement Deck",
      description: "A studio-grade creative movement generator with Single, Fusion (Upper/Lower split), and opposing Partner modes, Evolve shifts, adaptive soundscapes, and a guided 5-Minute Warm-Up Arc.",
      url: "https://fleurdedance.github.io/the-elemental-deck/",
      status: "live",
      accent: "#c86d44",
      badge: "Creative Flow",
      glyph: "elemental",
      routes: ["creative-flow", "body-prep", "partner-game-night"],
      styles: ["any-dance", "wcs", "ballroom"],
      players: ["solo", "partner", "group"],
      duration: "5–20 min",
      hasAudio: true,
      hasProjector: true,
      tags: ["improv", "elements", "earth", "water", "fire", "air", "aether", "warm-up", "fusion", "partner", "soundscape", "mirror mode"],
      highlights: [
        "Guided 5-Minute Elemental Warm-Up Arc",
        "Single, Fusion & Opposing Partner Modes",
        "Evolve (Shift 1) & No Floor/Knees filter",
        "Built-in Elemental Soundscapes & Mirror Mode"
      ],
      routeTips: {
        "body-prep": "Run the guided 5-Minute Elemental Warm-Up Arc (Earth → Water → Fire → Air → Aether) to arrive in your whole body.",
        "creative-flow": "Try Fusion Mode (opposing Upper & Lower body elements) with Evolve on for smooth mid-phrase shifts.",
        "partner-game-night": "Choose Partner Mode with the Connection Lens on—opposing elements guaranteed every round!"
      }
    },
    {
      id: "movement-catalyst",
      name: "Movement Catalyst",
      subtitle: "Laban / Bartenieff & Somatic Creative Studio",
      description: "91 curated Laban Effort, Bartenieff Fundamentals, and Anatomy of Art prompts with Single-Card Focus Mode, 1-tap studio sessions, Habit-Breaker play, and Secret Mismatch partner rounds.",
      url: "https://fleurdedance.github.io/movement-catalyst/",
      status: "live",
      accent: "#9D7CF4",
      badge: "Laban Studio",
      glyph: "catalyst",
      routes: ["creative-flow", "partner-game-night"],
      styles: ["any-dance", "wcs", "ballroom"],
      players: ["solo", "partner", "group"],
      duration: "5–25 min",
      hasAudio: true,
      hasProjector: false,
      tags: ["laban", "bartenieff", "somatic", "choreography", "habit breaker", "secret mismatch", "improv", "prompts", "effort"],
      highlights: [
        "91 Laban, Bartenieff & somatic prompts",
        "Single-Card Focus Mode + inline explanations",
        "Secret Mismatch hidden-cue partner game",
        "Habit-Breaker mode for fresh choreography"
      ],
      routeTips: {
        "creative-flow": "Open Single-Card Focus or Habit-Breaker Mode and live inside one Laban or somatic cue for a full track.",
        "partner-game-night": "Play Secret Mismatch—each partner secretly draws a quality, dances 30 seconds, and guesses the other's cue."
      }
    },
    {
      id: "tensegrity-quest",
      name: "Tensegrity Quest",
      subtitle: "Hypermobility Micro-Workout & 360° Breath Deck",
      description: "Joint-smart micro-workout cards built for hypermobile movers—featuring zero-gear desk snacks, Joint Guard safety filtering, 1-tap exercise swaps, and a slow-tempo 360° breath pacer.",
      url: "https://fleurdedance.github.io/tensegrity-quest/",
      status: "live",
      accent: "#3D8B74",
      badge: "Joint-Smart Prep",
      glyph: "tensegrity",
      routes: ["body-prep", "technique-musicality"],
      styles: ["any-dance", "wcs", "ballroom"],
      players: ["solo"],
      duration: "3–15 min",
      hasAudio: true,
      hasProjector: false,
      tags: ["hypermobility", "joint guard", "breath", "360 breath", "conditioning", "warm-up", "micro-workout", "desk snack", "rehab", "stability"],
      highlights: [
        "Joint Guard filtering for sensitive joints",
        "Zero-gear studio & desk movement snacks",
        "Slow-tempo & 360° breath audio pacer",
        "1-tap swaps & Cozy Hearth / Warm Studio themes"
      ],
      routeTips: {
        "body-prep": "Set your Joint Guard filter and pull 2–3 cards with the 360° breath pacer before stepping onto the floor.",
        "technique-musicality": "Use the slow-tempo pacer to train end-range joint control and balanced weight transfer."
      }
    },
    {
      /* Staged & ready — flip `comingSoon` to false once Movement Atlas for WCS is published! */
      id: "movement-atlas-wcs",
      comingSoon: true,
      name: "Movement Atlas for WCS",
      subtitle: "56-Move West Coast Swing Anatomical Reference",
      description: "82 custom Coral/Violet anatomical plates across 7 chapters, with Follow Focus, Lead Focus, and Solo Practice perspectives, count-by-count check-offs, switch tracking, and a built-in WCS BPM metronome.",
      url: "https://fleurdedance.github.io/movement-atlas-for-wcs/",
      status: "live",
      accent: "#16A394",
      badge: "WCS Anatomy Atlas",
      glyph: "atlas-wcs",
      routes: ["technique-musicality", "body-prep"],
      styles: ["wcs"],
      players: ["solo", "partner"],
      duration: "5–30 min",
      hasAudio: true,
      hasProjector: false,
      tags: ["atlas", "anatomy", "wcs", "west coast swing", "lead", "follow", "muscles", "metronome", "triple families", "whips", "turns", "symmetry"],
      highlights: [
        "56 moves · 82 Follow / Lead / Solo plates",
        "Train by Target Muscle & count check-offs",
        "Adaptive Lead/Follow & L/R symmetry tracker",
        "Built-in 80 / 98 / 116 BPM WCS metronome"
      ],
      routeTips: {
        "technique-musicality": "Switch between Follow Focus, Lead Focus, and Solo Practice to inspect target muscles, frame cues, and safety checks.",
        "body-prep": "Filter to Posture & Grounding or Solo Practice moves and warm up with the built-in 80 BPM WCS metronome."
      }
    }
  ],

  /* ------------------------------------------------------------------------
     MULTI-APP STUDIO SESSION RECIPES (100% live apps)
     ------------------------------------------------------------------------ */
  recipes: [
    {
      id: "solo-reset",
      title: "15-Min Solo Studio Reset",
      duration: "15 min",
      mood: "Warm-Up & Body Prep",
      routeId: "body-prep",
      style: "Any Dance",
      description: "Transition smoothly from desk or car to the dance floor—stabilize joints first, then unlock full-body flow.",
      steps: [
        {
          appId: "tensegrity-quest",
          duration: "5 min",
          prompt: "Set Joint Guard and complete 2–3 slow-tempo stability cards with 360° breathing."
        },
        {
          appId: "the-elemental-deck",
          duration: "5 min",
          prompt: "Run the built-in 5-Minute Elemental Warm-Up Arc (Earth → Water → Fire → Air → Aether)."
        },
        {
          appId: "movement-catalyst",
          duration: "5 min",
          prompt: "Draw 1 Single-Card Focus prompt and dance one full favorite track exploring it."
        }
      ]
    },
    {
      id: "wcs-musicality-lab",
      title: "WCS Pocket-to-Phrase Lab",
      duration: "20 min",
      mood: "Technique & Musicality",
      routeId: "technique-musicality",
      style: "West Coast Swing",
      description: "Build musicality from the beat up: lock into Boom vs. Tick first, map 32-beat phrasing, then roll live combinations.",
      steps: [
        {
          appId: "downbeat-decoder",
          duration: "5 min",
          prompt: "Run Stem Lab Auto-Cycle or Catch the Pocket to feel Boom (1, 3, 5, 7) vs. Tick (2, 4, 6, 8) effortlessly."
        },
        {
          appId: "the-phrase-architect",
          duration: "8 min",
          prompt: "Solve 2 phrases in Bridge to 1, then run Hit Hunter on Guided or Studio difficulty."
        },
        {
          appId: "slot-and-roll",
          duration: "7 min",
          prompt: "Roll a Foundations 32-beat Phrase Lock sequence and dance it right inside the pocket you just trained."
        }
      ]
    },
    {
      id: "wcs-game-night",
      title: "WCS Social Floor Game Night",
      duration: "30+ min",
      mood: "Partner Play & Game Night",
      routeId: "partner-game-night",
      style: "West Coast Swing",
      description: "Built for studio TVs, group classes, and practice parties—escalating from ear-training quizzes to wild twists.",
      steps: [
        {
          appId: "downbeat-decoder",
          duration: "6 min",
          prompt: "Put Flip Detector on the projector and test the room with Cold Drop-In & Experienced Traps!"
        },
        {
          appId: "movement-catalyst",
          duration: "8 min",
          prompt: "Play 2 rounds of Secret Mismatch—guess your partner's hidden Laban quality."
        },
        {
          appId: "slot-and-roll",
          duration: "16 min",
          prompt: "Switch to Social Floor Mode, press play on the 92 BPM Mix, and draw Twist Cards."
        }
      ]
    },
    {
      id: "choreo-habit-breaker",
      title: "Choreography & Habit-Breaker Lab",
      duration: "20 min",
      mood: "Creative Flow & Improv",
      routeId: "creative-flow",
      style: "Any Dance",
      description: "Bust out of autopilot patterns and map fresh accents onto a song you're choreographing or competing to.",
      steps: [
        {
          appId: "movement-catalyst",
          duration: "10 min",
          prompt: "Turn on Habit-Breaker Mode and gather 2 unexpected Laban/Bartenieff constraints."
        },
        {
          appId: "the-phrase-architect",
          duration: "10 min",
          prompt: "Load your song in Track Lab (or Room Music Sync) and press M to mark real hits for those ideas."
        }
      ]
    }
  ]
};
