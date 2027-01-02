/* ==========================================================================
   Fleur de Dance Studio Hub — Ecosystem Catalog & Intent Router Data (v2.0.0)
   Single source of truth for all Fleur de Dance studio web apps, mood routes,
   and multi-app guided sessions.
   Tip: Set `comingSoon: false` on any staged app below when it goes live!
   ========================================================================== */

window.FDD_STUDIO_DATA = {
  hubVersion: "2.9.0",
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
      summary: "Joint-safe activation, deep 360° breath & grounding",
      accent: "#3D8B74",
      icon: "sunrise",
      recommendedCombo: {
        label: "Suggested warm-up pair",
        appIds: ["tensegrity-quest", "the-elemental-deck"]
      },
      appOrder: [
        "root-and-turn",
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
      summary: "Elements, playful movement cues & fresh expression",
      accent: "#8464D6",
      icon: "flow",
      recommendedCombo: {
        label: "Suggested creative pair",
        appIds: ["movement-catalyst", "the-phrase-architect"]
      },
      appOrder: [
        "the-elemental-deck",
        "spin-and-sway",
        "movement-catalyst",
        "rhythm-roulette",
        "the-phrase-architect"
      ]
    },
    {
      id: "technique-musicality",
      label: "Technique & Musicality",
      shortLabel: "Technique",
      summary: "Beat ear training, grounded turns & 32-beat phrasing",
      accent: "#168F82",
      icon: "compass",
      recommendedCombo: {
        label: "Suggested ear-to-phrase pair",
        appIds: ["downbeat-decoder", "the-phrase-architect"]
      },
      appOrder: [
        "downbeat-decoder",
        "rhythm-roulette",
        "root-and-turn",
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
      summary: "Spin wheels, WCS dice, twist cards & studio TV games",
      accent: "#C95267",
      icon: "spark",
      recommendedCombo: {
        label: "Suggested game night trio",
        appIds: ["downbeat-decoder", "movement-catalyst", "slot-and-roll"]
      },
      appOrder: [
        "spin-and-sway",
        "slot-and-roll",
        "rhythm-roulette",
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
      id: "spin-and-sway",
      name: "Spin & Sway",
      subtitle: "16-Category Interactive Dance Wheel • Solo & Partner",
      goal: "Spark instant creativity across Hand Holds, Connection Tone, Follower Invite, Emotions, Borrowed Flavors & Floor Physics.",
      shortSummary: "Spin 16 organized dance categories (Single Wheel or 2–3 wheel Combo Spin) with Solo/Partner filters, explanations & Round Timer.",
      description: "An animated 16-category Spin-the-Wheel dance game and studio workshop tool covering Partnering & Connection (Hand Holds, Connection Tone, Follower Invite, Body-Frame Catch), Expression & Storytelling (Emotions, Movie Genres, Animals), Body & Mechanics (Body Lead, Borrowed Flavors, Arm Styling, Turns), Space & Musicality, Party Wildcards, and an editable Custom Studio Wheel — complete with realistic peg ticks, Combo Spin, No-Repeat Elimination, Round Timer, and 10-ft Projector Mode.",
      url: "https://fleurdedance.github.io/spin-and-sway/",
      status: "live",
      accent: "#E2B046",
      cardTone: "#1e161a",
      cardArt: "assets/cards/spin-and-sway.svg",
      badge: "Studio Wheel",
      levelTag: "All Levels · Any Dance",
      levelTone: "all",
      glyph: "wheel",
      routes: ["partner-game-night", "creative-flow"],
      styles: ["West Coast Swing", "Ballroom & Partner", "Any Dance"],
      players: ["solo", "partner", "group"],
      duration: "5–30 min",
      hasAudio: true,
      hasProjector: true,
      highlights: [
        "16 organized categories (125 prompts) + editable Custom Studio Wheel",
        "All / Solo / Partner smart filters with plain-English explanations & cues",
        "Single Wheel + 2–3 category Combo Spin with slot locks & Elimination mode",
        "Warm peg clicks, Rhodes landing chime, Round Timer & 10-ft Projector Mode"
      ],
      routeTips: {
        "partner-game-night": "Open Combo Spin to layer Hand Holds + Emotions + Floor Texture, or turn on No-Repeat Elimination for group classes!",
        "creative-flow": "Tap the Solo filter at the top and spin Body Lead, Movie Genres, or Borrowed Flavors for a playful 10-minute mirror lab."
      }
    },
    {
      id: "rhythm-roulette",
      name: "Rhythm Roulette",
      subtitle: "Three Triple Families • Counts, Slows & Quicks Lab",
      goal: "Master all 18 Swinging, Springing & Driving triple actions across proportional Slow (1 beat) and Quick (½ beat) rhythms.",
      shortSummary: "Spin all 18 Swinging, Springing & Driving triple actions with proportional Slow (1 beat) & Quick (½ beat) counts and live L/R foot pads.",
      description: "A focused Triple Families musicality atelier pairing all 18 Swinging, Springing, and Driving actions with proportional Slow (1 beat) and Quick (½ beat) rhythm variations, live Left/Right weight-transfer foot pads, 4 interactive half-beat tiles, 7 warm studio grooves (Straight & Swung), spoken Count or Slow/Quick callouts, Call & Response, and PNG Rhythm Card export.",
      url: "https://fleurdedance.github.io/rhythm-roulette/",
      status: "live",
      accent: "#E2C078",
      cardTone: "#14141b",
      cardArt: "assets/cards/rhythm-roulette.svg",
      badge: "Triple Families",
      levelTag: "WCS Foundations+ · Triples",
      levelTone: "wcs",
      glyph: "rhythm",
      routes: ["technique-musicality", "creative-flow", "partner-game-night"],
      styles: ["West Coast Swing", "Ballroom & Partner", "Any Dance"],
      players: ["solo", "partner", "group"],
      duration: "5–25 min",
      hasAudio: true,
      hasProjector: true,
      highlights: [
        "All 18 Swinging, Springing & Driving triple actions + Lock Family",
        "Proportional Slow (1 beat) & Quick (½ beat) blocks + live counts (1&2, 3&4, 5&6)",
        "Live L/R weight-transfer foot pads + 4 interactive half-beat tiles",
        "7 warm studio grooves (Straight & Swung), Voice Callouts & PNG Cards"
      ],
      routeTips: {
        "technique-musicality": "Start on Foundations (Counts 3 & 4), lock one Triple Family, and drill its 6 actions across Classic, Reversed, and Delayed rhythms.",
        "creative-flow": "Switch to All Variations, tap the 4 half-beat tiles to customize syncopations, or layer the optional Elemental Deck Crossover.",
        "partner-game-night": "Turn on Call & Response and spoken Slow/Quick callouts to trade syncopated triples with a partner."
      }
    },
    {
      id: "downbeat-decoder",
      name: "Downbeat Decoder",
      subtitle: "Obsidian Acoustic Atelier • 5-Stem Boom & Tick Lab",
      goal: "Hear Boom (1, 3, 5, 7) vs. Tick (2, 4, 6, 8) automatically—even in busy songs—and never step flipped.",
      shortSummary: "Obsidian & Gold 5-stem acoustic atelier with Stem Lab, Catch the Pocket adaptive ladder, Flip Detector & PNG score cards.",
      description: "An Obsidian & Champagne-Gold acoustic atelier (≤ 3 focus elements) that trains your ear to lock onto the grounded Boom (1, 3, 5, 7) vs. crisp Tick (2, 4, 6, 8) across 8 real-time 5-stem grooves (Beginner → Experienced Traps), featuring Stem Lab with Hold Solo (S) & Auto-Cycle, Catch the Pocket adaptive 5-level band ladder, Flip Detector (Cold Drop-In & Locked or Flipped?), 10-ft Projector Mode, and 1080×1350 PNG Pocket Score Cards.",
      url: "https://fleurdedance.github.io/downbeat-decoder/",
      status: "live",
      accent: "#46A88C",
      cardTone: "#0f1c22",
      cardArt: "assets/cards/downbeat-decoder.svg",
      badge: "Acoustic Atelier",
      levelTag: "Great First Step · Any Dance",
      levelTone: "starter",
      glyph: "downbeat",
      routes: ["technique-musicality", "body-prep", "partner-game-night"],
      styles: ["West Coast Swing", "Ballroom & Partner", "Any Dance"],
      players: ["solo", "partner", "group"],
      duration: "5–20 min",
      hasAudio: true,
      hasProjector: true,
      highlights: [
        "Calm Obsidian & Gold 5-stem Stem Lab with Band Mix, Hold Solo (S) & Auto-Cycle",
        "Catch the Pocket adaptive 5-level band ladder & Rushing/Laid-Back timing gauge",
        "Flip Detector (Cold Drop-In & Locked or Flipped?) with Bare Boom-Tick proof",
        "8 Beginner-to-Trap grooves, 10-ft Projector Mode & PNG Pocket Score Cards"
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
      subtitle: "Obsidian Phrasing Atelier • 32-Beat Architecture & Bridge to 1",
      goal: "Feel 32-beat (4×8) musical stories, catch surprise hits, and land every partner pattern cleanly on Major 1.",
      shortSummary: "Obsidian & Gold 32-beat phrasing atelier with Phrase Pulse, Hit Hunter, Bridge to 1 pattern math, Track Lab & PNG Blueprint Cards.",
      description: "An Obsidian & Champagne-Gold musicality atelier (≤ 3 focus elements) featuring a 4-Eight harmonic studio synth across 5 partner dance lenses, 4×8 Phrase Pulse pinning, Hit Hunter live teleprompter with Elemental Crossover, Bridge to 1 pattern-to-phrase math, Track Lab MP3/Room Sync hit marking, Runway & 10-ft Projector views, Saved Blueprints, and 1080×1350 PNG Phrase Cards.",
      url: "https://fleurdedance.github.io/the-phrase-architect/",
      status: "live",
      accent: "#E2C078",
      cardTone: "#161520",
      cardArt: "assets/cards/phrase-architect.svg",
      badge: "Phrasing Atelier",
      levelTag: "Foundations+ · Musicality",
      levelTone: "wcs",
      glyph: "phrase",
      routes: ["technique-musicality", "creative-flow", "partner-game-night"],
      styles: ["West Coast Swing", "Ballroom & Partner", "Country / NC2S"],
      players: ["solo", "partner", "group"],
      duration: "5–30 min",
      hasAudio: true,
      hasProjector: true,
      highlights: [
        "4×8 Phrase Pulse grid & Runway view with 5 partner style lenses & 6 studio presets",
        "Hit Hunter live teleprompter with Guided/Studio/Improviser & Elemental Crossover",
        "Bridge to 1 visual pattern-to-phrase math (6/8-ct patterns + +2/+4 extensions)",
        "Track Lab MP3 & Room Music Sync, Saved Blueprints & PNG Phrase Cards"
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
      subtitle: "Obsidian WCS Dice Atelier • 1-by-1 & 4-Slot Board",
      goal: "Turn WCS basics into seamless, musical 4-move loops you can dance right away to the 92 BPM mix.",
      shortSummary: "Obsidian & Gold WCS dice atelier with 1-by-1 Spotlight & 4-Slot Board, Three Triple Families, 24 Twists, 24/32 Lock & 92 BPM mix.",
      description: "A calm West Coast Swing modular dice atelier (≤ 3 focus elements) with a seamless 1-by-1 Spotlight and 4-Slot Board—complete with Foundations (1-Die) & Social Floor (2-Dice bell curve) tables, tactile wooden dice & lock chimes, Three Triple Families, 24 Twist Cards, 24/32 Phrase Lock + Finish 32 tips, auto-loading FDD 92 BPM YouTube Mix, wall-clock Round Timer, Undo, Projector Mode, and PNG Combo Cards.",
      url: "https://fleurdedance.github.io/slot-and-roll/",
      status: "live",
      accent: "#E2C078",
      cardTone: "#16141a",
      cardArt: "assets/cards/slot-and-roll.svg",
      badge: "WCS Dice Atelier",
      levelTag: "WCS Foundations+ · Partner",
      levelTone: "wcs",
      glyph: "dice",
      routes: ["partner-game-night", "technique-musicality"],
      styles: ["West Coast Swing"],
      players: ["partner", "group"],
      duration: "10–45 min",
      hasAudio: true,
      hasProjector: true,
      highlights: [
        "Unified 1-by-1 Spotlight & 4-Slot Board + Foundations (1-Die) & Social Floor (2-Dice)",
        "Three Triple Families + 24 Twist Cards + 24/32 Phrase Lock & Finish 32 tips",
        "Auto-loading FDD 92 BPM Mix, wall-clock Round Timer & tactile dice chimes",
        "10-ft Studio Projector Mode, Undo (Z) & branded PNG Combo Cards"
      ],
      routeTips: {
        "partner-game-night": "Switch to Social Floor Mode + Projector View, roll a sequence, and deal a Twist Card for the room.",
        "technique-musicality": "Use Foundations Mode with Phrase Lock enabled to drill Three Triple Families and clean extensions."
      }
    },
    {
      id: "the-elemental-deck",
      name: "The Elemental Deck",
      subtitle: "Earth • Water • Fire • Air • Aether Movement Studio",
      goal: "Unlock fresh movement texture, contrast, and full-body flow using Earth, Water, Fire, Air & Aether cues.",
      shortSummary: "Cinematic full-bleed Earth, Water, Fire, Air & Aether studio with Unified Trio cues, organic soundscapes & a 5-Min Warm-Up Arc.",
      description: "A full-bleed Mythic Editorial movement studio pairing painterly elemental artwork with a focused Unified Trio stage (Element hero, somatic Body Center, and live Dynamic motion curves), tactile elemental chimes & ambient soundscapes, contextual Feel It examples, opposing Fusion & Partner modes, a 5-Minute Warm-Up Arc, and shareable Prompt Cards.",
      url: "https://fleurdedance.github.io/the-elemental-deck/",
      status: "live",
      accent: "#D47A4E",
      cardTone: "#171211",
      cardArt: "assets/cards/elemental-deck.jpg",
      cardArtPos: "76% 20%",
      badge: "Creative Flow",
      levelTag: "Great First Step · Any Dance",
      levelTone: "starter",
      glyph: "elemental",
      routes: ["creative-flow", "body-prep", "partner-game-night"],
      styles: ["Any Dance / Somatic", "West Coast Swing", "Ballroom & Partner"],
      players: ["solo", "partner", "group"],
      duration: "5–20 min",
      hasAudio: true,
      hasProjector: true,
      highlights: [
        "Full-bleed painterly canvas & Unified Trio stage (≤ 3 focus elements)",
        "Tactile elemental chimes, organic soundscapes & live Dynamic curves",
        "Guided 5-Minute Warm-Up Arc + shareable Prompt Card PNG export",
        "Opposing Fusion & Partner modes, Feel It cues, Deck Filter & Mirror Mode"
      ],
      routeTips: {
        "body-prep": "Choose Warm-Up Arc on the welcome screen to flow through Earth → Water → Fire → Air → Aether in 5 minutes.",
        "creative-flow": "Start in Solo Flow with elemental ambience on, tap Feel It for physical cues, or turn on Evolve (Shift 1) in Studio Controls.",
        "partner-game-night": "Choose Partner Play for a full-bleed opposing split canvas with a shared Connection medallion every round."
      }
    },
    {
      id: "movement-catalyst",
      name: "Movement Catalyst",
      subtitle: "Kinetic Atelier • Laban & Somatic Studio • 91 Prompts",
      goal: "Step out of autopilot choreography using one calm Laban Essential lens at a time (or layer all 5).",
      shortSummary: "Kinetic Atelier studio with living Laban geometry, Essentials-first 1-Card Spotlight, Contrast Flip & 91 curated prompts.",
      description: "Step out of trained muscle memory in a distraction-free Kinetic Atelier (≤ 3 focus elements) featuring living Laban spatial geometry, harmonic 5-lens audio, Essentials-first 1-Card Spotlight (expandable to All 5 Reels & Deep Lab), contextual Why It Works explanations, Habit-Breaker steering, 3-Part Phrase stories, Secret Mismatch partner play, Sparks Journal, and shareable Prompt Cards.",
      url: "https://fleurdedance.github.io/movement-catalyst/",
      status: "live",
      accent: "#B884E8",
      cardTone: "#13121a",
      cardArt: "assets/cards/movement-catalyst.png",
      cardArtPos: "right 14px center",
      cardArtSize: "196px 196px",
      cardArtRepeat: "no-repeat",
      badge: "Laban Studio",
      levelTag: "All Levels · Laban & Improv",
      levelTone: "all",
      glyph: "catalyst",
      routes: ["creative-flow", "partner-game-night"],
      styles: ["Any Dance / Somatic", "West Coast Swing", "Ballroom & Partner"],
      players: ["solo", "partner", "group"],
      duration: "5–25 min",
      hasAudio: true,
      hasProjector: true,
      highlights: [
        "Essentials-first 1-Card Spotlight + living Laban kinetic geometry",
        "All 91 Laban, Bartenieff, BMC & somatic prompts + Why It Works peek",
        "Habit-Breaker steering, Contrast Flip, 3-Part Phrases & Secret Mismatch",
        "Harmonic 5-lens chimes, Sparks Journal, Floor View & PNG Card export"
      ],
      routeTips: {
        "creative-flow": "Start in Solo Flow with Laban Essentials and live inside one prompt for a full track, then tap Flip for its polar opposite.",
        "partner-game-night": "Choose Secret Mismatch — each partner dances a hidden Effort & Catalyst for 45 seconds and guesses the other's cue."
      }
    },
    {
      id: "tensegrity-quest",
      name: "Tensegrity Quest",
      subtitle: "Somatic Atelier • 66 Gold-Line Posture Diagrams & 360° Breath",
      goal: "Build hypermobility-safe joint stability in 3–15 min with zero gear, 1-tap Joint Guard & Gold-Line posture demos.",
      shortSummary: "Obsidian Dark somatic deck with animated Gold-Line posture diagrams for all 66 moves, 1-tap Joint Guard & 360° breath pacer.",
      description: "A calm hypermobility-friendly somatic atelier (≤ 3 focus elements) featuring animated Gold-Line architectural posture diagrams across all 66 exercises, Zero-Gear default (+ Home Gym & Travel), 12 curated Quick Menus, 1-tap Joint Guard auto-protection, a wall-clock slow-tempo & 360° breath pacer with Smart Stops, Undo, and branded PNG Quest Cards.",
      url: "https://fleurdedance.github.io/tensegrity-quest/",
      status: "live",
      accent: "#46A88C",
      cardTone: "#0f1816",
      cardArt: "assets/cards/tensegrity-quest.svg",
      badge: "Joint-Smart Prep",
      levelTag: "Great First Step · Any Dance",
      levelTone: "starter",
      glyph: "tensegrity",
      routes: ["body-prep", "technique-musicality"],
      styles: ["Any Dance / Somatic", "Hypermobility-Friendly"],
      players: ["solo"],
      duration: "3–15 min",
      hasAudio: true,
      hasProjector: false,
      highlights: [
        "Animated Gold-Line Somatic Posture Diagrams for all 66 moves + video slot",
        "1-tap Joint Guard auto-swapping for tender shoulders, wrists, knees & back",
        "Zero-gear Studio default (+ Home Gym, Travel & 12 curated Quick Menus)",
        "Wall-clock 360° breath & slow-tempo pacer, Smart Stops & PNG Quest Cards"
      ],
      routeTips: {
        "body-prep": "Set your Joint Guard filter and pull 2–3 cards with the 360° breath pacer before stepping onto the floor.",
        "technique-musicality": "Use the slow-tempo pacer to train end-range joint control and balanced weight transfer."
      }
    },
    {
      id: "root-and-turn",
      name: "Root & Turn",
      subtitle: "5-Rung Grounded Alignment & Turn Atelier • 18 Drills",
      goal: "Root before you turn — build grounded feet, stacked ribs-over-pelvis alignment, and effortless Right ↔ Left balance.",
      shortSummary: "Obsidian Dark alignment & turn lab with 18 animated Gold-Line posture diagrams, Turn Compass, 5-Min Warm-Up & Why Did I Wobble fixer.",
      description: "A universal 5-rung grounding, alignment, and progressive turn atelier (0° Root & Stack → 90° Prep & Collect → 180° Half Turn → 360° Single → 540°+ & 720° Doubles) featuring animated Gold-Line geometric posture diagrams for all 18 drills, an interactive Turn Compass & Plumb-Line Hold Ring, warm Rhodes/marimba chimes with optional voice, 5-Minute Grounded Warm-Up, Right vs. Left Symmetry tracking, 8-symptom Why Did I Wobble fixer, Mirror View, and PNG Symmetry Cards.",
      url: "https://fleurdedance.github.io/root-and-turn/",
      status: "live",
      accent: "#46A88C",
      cardTone: "#0d1414",
      cardArt: "assets/cards/root-and-turn.svg",
      badge: "Alignment & Turns",
      levelTag: "Great First Step · Any Dance",
      levelTone: "starter",
      glyph: "tensegrity",
      routes: ["body-prep", "technique-musicality"],
      styles: ["Any Dance / Somatic", "West Coast Swing", "Ballroom & Partner"],
      players: ["solo"],
      duration: "5–20 min",
      hasAudio: true,
      hasProjector: true,
      highlights: [
        "18 animated Gold-Line geometric posture diagrams across 5 progressive Rungs (0° → 720°)",
        "Interactive Gold-Line Turn Compass & Plumb-Line Hold Ring with Rhodes/marimba chimes",
        "Built-in 5-Minute Grounded Turn Warm-Up & 8-symptom Why Did I Wobble? fixer",
        "Right vs. Left Symmetry Log, 10-ft Mirror View & branded PNG Symmetry Cards"
      ],
      routeTips: {
        "body-prep": "Tap Start 5-Min Grounded Warm-Up on the welcome screen to root your foot tripod, stack your plumb line, and warm up both sides evenly.",
        "technique-musicality": "Switch between Posture Diagram and Turn Compass on Rungs 3–5, and tap Why Did I Wobble? anytime a turn feels off-axis."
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
      levelTag: "WCS Reference · Anatomy",
      levelTone: "wcs",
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
      id: "brand-new-first-10",
      title: "Brand-New Dancer First 10 Minutes",
      duration: "10 min",
      mood: "Great First Step · Zero Experience Needed",
      routeId: "body-prep",
      description: "Brand new to dancing? Start here to hear the beat, feel balanced on your feet, and move freely—no partner or terminology needed.",
      steps: [
        {
          appId: "downbeat-decoder",
          duration: "3 min",
          prompt: "Choose Beginner in Stem Lab and slide Band Mix to 0% to hear the grounded Boom (1, 3, 5, 7) vs. crisp Tick (2, 4, 6, 8)."
        },
        {
          appId: "root-and-turn",
          duration: "3 min",
          prompt: "Try Rung 1 (Foot Tripod) to build calm, stacked balance before ever attempting a turn."
        },
        {
          appId: "the-elemental-deck",
          duration: "4 min",
          prompt: "Start the guided Warm-Up Arc and tap Feel It anytime for easy, everyday movement cues."
        }
      ]
    },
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
