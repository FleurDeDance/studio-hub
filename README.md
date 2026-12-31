# Fleur de Dance — Studio Hub
**Ecosystem Launcher PWA • "How do you want to move today?" Intent Router**

- **Live App (GitHub Pages):** https://fleurdedance.github.io/studio-hub/

An installable, offline-ready launcher Progressive Web App (PWA) and optional WordPress plugin that unifies all **6 live Fleur de Dance interactive movement apps** under one clean studio roof (with **Movement Atlas for WCS** pre-staged in `apps-data.js` to toggle on in one line once published).

---

## "How Do You Want to Move Today?" Router

1. **Warm-Up & Body Prep** — *Tensegrity Quest, The Elemental Deck (5-Min Warm-Up Arc), Downbeat Decoder (Pocket Warm-Up).* Joint-friendly activation, 360° breathing, grounding warm-up arcs, and pocket ear warm-ups.
2. **Creative Flow & Improv** — *The Elemental Deck, Movement Catalyst, The Phrase Architect (Phrase Pulse & Track Lab).* Elemental qualities, 91 Laban/Bartenieff prompts, Habit-Breaker mode, and musical improvisation.
3. **Technique & Musicality** — *Downbeat Decoder (Stem Lab & Catch the Pocket), The Phrase Architect (Bridge to 1), Slot & Roll (Foundations & Triple Families), Tensegrity Quest (Slow-Tempo Control).* Boom vs. Tick ear training, 32-beat pattern math, WCS foundations, and joint stability.
4. **Partner Play & Game Night** — *Slot & Roll, The Phrase Architect (Hit Hunter), Downbeat Decoder (Flip Detector), Movement Catalyst (Secret Mismatch), The Elemental Deck (Partner Mode).* WCS dice rolls, 24 Twist Cards, ear-training quizzes, hidden partner cues, and 10-foot studio TV modes.

---

## Included Ecosystem Apps (Single Source of Truth in `apps-data.js`)

| App | Live URL | Status |
| :--- | :--- | :--- |
| **Downbeat Decoder** | `https://fleurdedance.github.io/downbeat-decoder/` | Live |
| **The Phrase Architect** | `https://fleurdedance.github.io/the-phrase-architect/` | Live |
| **Slot & Roll** | `https://fleurdedance.github.io/slot-and-roll/` | Live |
| **The Elemental Deck** | `https://fleurdedance.github.io/the-elemental-deck/` | Live |
| **Movement Catalyst** | `https://fleurdedance.github.io/movement-catalyst/` | Live |
| **Tensegrity Quest** | `https://fleurdedance.github.io/tensegrity-quest/` | Live |
| **Movement Atlas for WCS** | `https://fleurdedance.github.io/movement-atlas-for-wcs/` | Staged (`comingSoon: true` in `apps-data.js` — flip to `false` when ready) |

> **Tip:** To add a new app or update a URL later, edit `apps-data.js`. You can also temporarily override any app's URL (e.g., `http://localhost:8080`) right inside **Studio Settings (⚙)** on your device.

---

## Key Studio Features
- **Built-In Studio Stage:** Launches apps inside an edge-to-edge studio view with a slim **← All Studio Apps** bar, quick app switcher, and **Full Tab ↗** button. Automatically sends `{ type: "fddStopAudio" }`, clears the iframe, and cancels speech synthesis whenever you exit or switch apps.
- **4 Multi-App Studio Session Recipes:** *15-Min Solo Studio Reset*, *WCS Pocket-to-Phrase Lab*, *WCS Social Floor Game Night*, and *Choreography & Habit-Breaker Lab* — one for each mood route, with step checkmarks and a **Next Step →** button inside the Studio Stage.
- **Surprise Me Roulette (`R`):** Deals a random studio pick + tailored starting cue matching your active route or style filter.
- **Jump Back In & Favorites (★):** One-tap access to your recently used and starred apps.
- **Studio Night & Warm Parchment Themes:** Toggle between high-contrast dark studio slate and warm parchment cream matching `fleurdedance.com`.
- **10-Foot Studio Projector Mode (`P`):** High-legibility layout for studio TVs and wall projectors.
- **Deep-Link Hashes:** Share direct links to any mood route (`#route=partner-game-night`, `#route=creative-flow`) or auto-open a specific app (`#app=slot-and-roll`).

---

## Run Locally
```bash
cd "Fleur de Dance Studio Hub"
./start_app.sh
```
Opens at **http://localhost:8088**.

## Deploy to GitHub Pages
Push this folder to a repository such as `FleurDeDance/studio-hub`, then enable **Settings → Pages → Deploy from a branch (`main` / root)**.

## Install on WordPress
Upload `wordpress-plugin/fleur-de-dance-studio-hub.zip` via **Plugins → Add New → Upload Plugin**, activate it, and add the shortcode `[studio_hub]` to any page (such as `/movement-games/` or `/studio-hub/`).
