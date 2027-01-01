/* ==========================================================================
   Fleur de Dance Studio Hub — Ecosystem Catalog & Intent Router Data (v2.0.0)
   Single source of truth for all Fleur de Dance studio web apps, mood routes,
   and multi-app guided sessions.
   Tip: Set `comingSoon: false` on any staged app below when it goes live!
   ========================================================================== */

window.FDD_STUDIO_DATA = {
  hubVersion: "2.1.0",
  brand: {
    name: "Fleur de Dance",
    hubTitle: "Studio Hub",
    website: "https://fleurdedance.com",
    movementGamesUrl: "https://fleurdedance.com/movement-games/"
  },

  /* ------------------------------------------------------------------------
     THE 4 CORE ROUTES ("How do you want to move today?")
     Concise 1-line summaries for instant 3-second scanning.
     ------------------------------------------------------------------------ */
  routes: [
    {
      id: "body-prep",
      label: "Warm-Up & Body Prep",
      shortLabel: "Body Prep",
      summary: "Joint-safe activation, 360° breath & grounding",
      accent: "#3D8B74",
      icon: "sunrise",
      recommendedCombo: {
        label: "Suggested warm-up pair",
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
      summary: "Elements, Laban cues & fresh expression",
      accent: "#8464D6",
      icon: "flow",
      recommendedCombo: {
        label: "Suggested creative pair",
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
      summary: "Boom/Tick ear training & 32-beat phrasing",
      accent: "#168F82",
      icon: "compass",
      recommendedCombo: {
        label: "Suggested ear-to-phrase pair",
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
      summary: "WCS dice, twist cards & studio TV games",
      accent: "#C95267",
      icon: "spark",
      recommendedCombo: {
        label: "Suggested game night trio",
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
     Each app has a concise `shortSummary` (shown on card) and rich
     `description` + `highlights` (revealed cleanly in Details).
     ------------------------------------------------------------------------ */
  apps: [
    {
      id: "downbeat-decoder",
      name: "Downbeat Decoder",
      subtitle: "Boom & Tick Pocket Lab • Multi-Stem Ear Training",
      goal: "Hear Boom (1, 3, 5, 7) vs. Tick (2, 4, 6, 8) automatically—even in busy songs—and never step flipped.",
      shortSummary: "Hear Boom (1, 3, 5, 7) vs. Tick (2, 4, 6, 8) with live multi-stem grooves, tap games, and flip quizzes.",
      description: "Train your ears to separate the Boom (downbeat: 1, 3, 5, 7) from the Tick (backbeat: 2, 4, 6, 8) using a live 5-stem synthesizer, Catch the Pocket timing game, Flip Detector quizzes, and Beginner-to-Experienced trap grooves.",
      url: "https://fleurdedance.github.io/downbeat-decoder/",
      status: "live",
      accent: "#168F82",
      badge: "Ear Training",
      glyph: "downbeat",
      routes: ["technique-musicality", "body-prep", "partner-game-night"],
      styles: ["West Coast Swing", "Ballroom & Partner", "Any Dance"],
      players: ["solo", "partner", "group"],
      duration: "5–20 min",
      hasAudio: true,
      hasProjector: true,
      highlights: [
        "5-stem Strip & Reveal + Hold-to-Isolate (S)",
        "Catch the Pocket adaptive timing game",
        "Flip Detector (Cold Drop-In & Locked or Flipped?)",
        "Beginner → Experienced Trap grooves + 10-ft Projector"
      ],
      routeTips: {
        "technique-musicality": "Start in Stem Lab with Hold-to-Isolate (S), then test your timing in Catch the Pocket.",
        "body-prep": "Run Studio Floor Auto-Cycle on Slow WCS Groove to settle your weight into the Boom before dancing.",
        "partner-game-night": "Project Flip Detector on the studio TV and challenge the room on Experienced Trap grooves."
      }
    },
    {
      id: "the-phrase-architect",
      name: "The Phrase Architect",
      subtitle: "Musicality Lab • 32-Beat Phrasing & Pattern Math",
      goal: "Feel 32-beat (4×8) musical stories, catch surprise hits, and land cleanly on the golden Major 1.",
      shortSummary: "Feel 4×8 musical architecture, hunt surprise hits, and map 6- and 8-count patterns cleanly onto Major 1.",
      description: "An interactive musicality studio featuring 4×8 Phrase Pulse grids, Hit Hunter live improvisation teleprompter, Bridge to 1 pattern-to-phrase math, and Track Lab for marking hits on your own music.",
      url: "https://fleurdedance.github.io/the-phrase-architect/",
      status: "live",
      accent: "#B88416",
      badge: "Musicality Lab",
      glyph: "phrase",
      routes: ["technique-musicality", "creative-flow", "partner-game-night"],
      styles: ["West Coast Swing", "Ballroom & Partner", "Country / NC2S"],
      players: ["solo", "partner", "group"],
      duration: "5–30 min",
      hasAudio: true,
      hasProjector: true,
      highlights: [
        "4×8 Phrase Pulse & custom beat pinning",
        "Hit Hunter teleprompter + Elemental crossover",
        "Bridge to 1 (6 & 8-count pattern math)",
        "Track Lab MP3 loader & Room Music Sync"
      ],
      routeTips: {
        "technique-musicality": "Open Bridge to 1 to see how 6- and 8-count patterns cross barlines and land cleanly on Major 1.",
        "creative-flow": "Use Phrase Pulse or Track Lab to pin custom accents, melts, and pauses over your favorite song.",
        "partner-game-night": "Switch to Hit Hunter, press P for 10-ft Projector Mode, and toggle the Elemental Deck Crossover."
      }
    },
    {
      id: "slot-and-roll",
      name: "Slot & Roll",
      subtitle: "West Coast Swing Modular Dice Game",
      goal: "Turn WCS basics into seamless, musical 4-move loops you can dance to real 92 BPM music.",
      shortSummary: "Roll 4 connected WCS moves in Simple or Studio view, draw 24 Twist Cards, lock 24/32 phrases & dance to 92 BPM.",
      description: "A playful West Coast Swing pattern generator with a guided 1-move-at-a-time Simple View and full Studio View—complete with collapsible mode objectives, Foundations (1-Die) and Social Floor (2-Dice) tables, Three Triple Families, 24 Twist Cards, Phrase Lock extensions, and an embedded 92 BPM mix.",
      url: "https://fleurdedance.github.io/slot-and-roll/",
      status: "live",
      accent: "#C26D1F",
      badge: "WCS Dice Game",
      glyph: "dice",
      routes: ["partner-game-night", "technique-musicality"],
      styles: ["West Coast Swing"],
      players: ["partner", "group"],
      duration: "10–45 min",
      hasAudio: true,
      hasProjector: true,
      highlights: [
        "Guided Simple View (1 move at a time) & full Studio View",
        "Foundations (1-Die) & Social Floor (2-Dice) + Mode Guide",
        "Three Triple Families + 24 Twist Cards + 24/32 Phrase Lock",
        "Studio Projector View + embedded FDD 92 BPM Mix"
      ],
      routeTips: {
        "partner-game-night": "Switch to Social Floor Mode + Projector View, roll a sequence, and deal a Twist Card for the room.",
        "technique-musicality": "Use Foundations Mode with Phrase Lock enabled to drill Three Triple Families and clean extensions."
      }
    },
    {
      id: "the-elemental-deck",
      name: "The Elemental Deck",
      subtitle: "Earth • Water • Fire • Air • Aether Movement Deck",
      goal: "Unlock fresh movement texture, contrast, and full-body flow using Earth, Water, Fire, Air & Aether cues.",
      shortSummary: "Embody Earth, Water, Fire, Air & Aether qualities with Body Center cues, Fusion/Partner modes & a 5-Min Warm-Up Arc.",
      description: "A creative movement studio with collapsible mode objectives, physical cues for every Element, Body Center, and Dynamic, opposing Fusion (Upper/Lower) and Partner modes, organic elemental ambience, and a guided 5-Minute Warm-Up Arc.",
      url: "https://fleurdedance.github.io/the-elemental-deck/",
      status: "live",
      accent: "#B85C38",
      badge: "Creative Flow",
      glyph: "elemental",
      routes: ["creative-flow", "body-prep", "partner-game-night"],
      styles: ["Any Dance / Somatic", "West Coast Swing", "Ballroom & Partner"],
      players: ["solo", "partner", "group"],
      duration: "5–20 min",
      hasAudio: true,
      hasProjector: true,
      highlights: [
        "Collapsible Mode Objective Guide + visual Examples",
        "Guided 5-Minute Elemental Warm-Up Arc",
        "Single, Fusion & Opposing Partner Modes + Body Center cues",
        "Organic Elemental Ambience, No Floor/Knees filter & Mirror Mode"
      ],
      routeTips: {
        "body-prep": "Run the 5-Minute Elemental Warm-Up Arc (Earth → Water → Fire → Air → Aether) to arrive in your body.",
        "creative-flow": "Try Fusion Mode (opposing Upper & Lower body elements) with Evolve on for smooth mid-phrase shifts.",
        "partner-game-night": "Choose Partner Mode with Connection Lens on — opposing elements guaranteed every round."
      }
    },
    {
      id: "movement-catalyst",
      name: "Movement Catalyst",
      subtitle: "Laban & Somatic Improv Studio • 91 Prompts",
      goal: "Step out of autopilot choreography using one calm Laban/somatic lens at a time (or layer all 5).",
      shortSummary: "Break autopilot habits with 91 guided Laban & somatic prompts—start with 1 calm card, or layer all 5 reels.",
      description: "Step out of trained muscle memory with 91 curated Laban Effort, Bartenieff, and somatic prompts. Opens in calm 1-Card Guided Focus with plain-English Laban basics, collapsible mode objectives, Habit-Breaker steering, 3-Part Phrase stories, and Secret Mismatch partner rounds.",
      url: "https://fleurdedance.github.io/movement-catalyst/",
      status: "live",
      accent: "#7E5ED1",
      badge: "Laban Studio",
      glyph: "catalyst",
      routes: ["creative-flow", "partner-game-night"],
      styles: ["Any Dance / Somatic", "West Coast Swing", "Ballroom & Partner"],
      players: ["solo", "partner", "group"],
      duration: "5–25 min",
      hasAudio: true,
      hasProjector: false,
      highlights: [
        "Starts in calm 1-Card Focus (expand to All 5 Reels anytime)",
        "Mode Objective Guides + plain-English Laban Basics",
        "91 Laban, Bartenieff & somatic prompts + Habit-Breaker",
        "Secret Mismatch hidden-cue partner game & 3-Part Phrases"
      ],
      routeTips: {
        "creative-flow": "Start with 1 Card (Guided) and live inside a single Laban quality for one full song, then press Contrast Flip.",
        "partner-game-night": "Play Secret Mismatch — each partner dances a hidden quality for 30 seconds and guesses the other's cue."
      }
    },
    {
      id: "tensegrity-quest",
      name: "Tensegrity Quest",
      subtitle: "Hypermobility Micro-Workout & 360° Breath Deck",
      goal: "Build hypermobility-safe joint stability in 3–15 min with zero gear, 1-tap Joint Guard & 360° breath.",
      shortSummary: "Zero-gear joint-smart micro-workouts with 1-tap Joint Guard protection, plain-English Basics & a 360° breath pacer.",
      description: "Hypermobility-friendly movement snacks that default to zero equipment (with Home Gym & Travel modes 1 tap away), featuring 1-tap Joint Guard filtering for tender joints, plain-English Basics, 1-tap swaps, and a calming slow-tempo & 360° breath audio pacer.",
      url: "https://fleurdedance.github.io/tensegrity-quest/",
      status: "live",
      accent: "#3D7E68",
      badge: "Joint-Smart Prep",
      glyph: "tensegrity",
      routes: ["body-prep", "technique-musicality"],
      styles: ["Any Dance / Somatic", "Hypermobility-Friendly"],
      players: ["solo"],
      duration: "3–15 min",
      hasAudio: true,
      hasProjector: false,
      highlights: [
        "1-tap Joint Guard filtering for tender or unstable joints",
        "Zero-gear Studio/Living Room default (+ Home Gym & Travel)",
        "Plain-English Basics + slow-tempo & 360° breath pacer",
        "Smart Stops (full credit for stopping early) & Warm/Dark themes"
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
      shortSummary: "Explore 56 WCS moves across 82 Follow, Lead & Solo anatomical plates with a built-in BPM metronome.",
      description: "82 custom anatomical plates across 7 chapters, with Follow Focus, Lead Focus, and Solo Practice perspectives, count-by-count check-offs, Lead/Follow & L/R symmetry tracking, and a built-in WCS BPM metronome.",
      url: "https://fleurdedance.github.io/movement-atlas-for-wcs/",
      status: "live",
      accent: "#168F82",
      badge: "WCS Anatomy Atlas",
      glyph: "atlas-wcs",
      routes: ["technique-musicality", "body-prep"],
      styles: ["West Coast Swing"],
      players: ["solo", "partner"],
      duration: "5–30 min",
      hasAudio: true,
      hasProjector: false,
      highlights: [
        "56 moves · 82 Follow / Lead / Solo plates",
        "Train by Target Muscle & count check-offs",
        "Adaptive Lead/Follow & L/R symmetry tracker",
        "Built-in 80 / 98 / 116 BPM WCS metronome"
      ],
      routeTips: {
        "technique-musicality": "Switch between Follow Focus, Lead Focus, and Solo Practice to inspect target muscles and frame cues.",
        "body-prep": "Filter to Posture & Grounding or Solo Practice moves and warm up with the 80 BPM metronome."
      }
    }
  ],

  /* ------------------------------------------------------------------------
     GUIDED SESSIONS (Multi-app workflows in the second clean tab)
     ------------------------------------------------------------------------ */
  recipes: [
    {
      id: "solo-reset",
      title: "15-Min Solo Studio Reset",
      duration: "15 min",
      mood: "Warm-Up & Body Prep",
      routeId: "body-prep",
      description: "Stabilize your joints first, then open into grounded full-body flow.",
      steps: [
        {
          appId: "tensegrity-quest",
          duration: "5 min",
          prompt: "Set Joint Guard and complete 2–3 slow-tempo cards with 360° breathing."
        },
        {
          appId: "the-elemental-deck",
          duration: "5 min",
          prompt: "Run the guided 5-Minute Elemental Warm-Up Arc."
        },
        {
          appId: "movement-catalyst",
          duration: "5 min",
          prompt: "Draw 1 Single-Card Focus prompt and dance one full track."
        }
      ]
    },
    {
      id: "wcs-musicality-lab",
      title: "WCS Pocket-to-Phrase Lab",
      duration: "20 min",
      mood: "Technique & Musicality",
      routeId: "technique-musicality",
      description: "Build musicality from the beat up: Boom vs. Tick, 32-beat phrasing, then live rolls.",
      steps: [
        {
          appId: "downbeat-decoder",
          duration: "5 min",
          prompt: "Lock your weight into Boom (1, 3, 5, 7) vs. Tick (2, 4, 6, 8) in Stem Lab or Catch the Pocket."
        },
        {
          appId: "the-phrase-architect",
          duration: "8 min",
          prompt: "Solve 2 phrases in Bridge to 1, then run Hit Hunter on Guided or Studio."
        },
        {
          appId: "slot-and-roll",
          duration: "7 min",
          prompt: "Roll a Foundations 32-beat Phrase Lock sequence right inside the pocket."
        }
      ]
    },
    {
      id: "wcs-game-night",
      title: "WCS Social Floor Game Night",
      duration: "30 min",
      mood: "Partner Play & Game Night",
      routeId: "partner-game-night",
      description: "Built for studio TVs and group parties — from ear quizzes to surprise twists.",
      steps: [
        {
          appId: "downbeat-decoder",
          duration: "6 min",
          prompt: "Project Flip Detector and challenge the room on Cold Drop-In & Traps."
        },
        {
          appId: "movement-catalyst",
          duration: "8 min",
          prompt: "Play 2 rounds of Secret Mismatch — guess your partner's hidden Laban quality."
        },
        {
          appId: "slot-and-roll",
          duration: "16 min",
          prompt: "Switch to Social Floor Mode, play the 92 BPM Mix, and draw Twist Cards."
        }
      ]
    },
    {
      id: "choreo-habit-breaker",
      title: "Choreography & Habit-Breaker Lab",
      duration: "20 min",
      mood: "Creative Flow & Improv",
      routeId: "creative-flow",
      description: "Step out of autopilot patterns and pin fresh accents onto your music.",
      steps: [
        {
          appId: "movement-catalyst",
          duration: "10 min",
          prompt: "Turn on Habit-Breaker Mode and gather 2 unexpected Laban constraints."
        },
        {
          appId: "the-phrase-architect",
          duration: "10 min",
          prompt: "Load your song in Track Lab (or Room Music Sync) and press M to mark real hits."
        }
      ]
    }
  ]
};
