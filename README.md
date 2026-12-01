# BUSCODE — An Alien's First Journey Through Dhaka

> **Understanding Humanity, One Journey at a Time.**  
> Built for **DIU Dev Meetup 2026** under the **Alien Onboarding** theme.

BUSCODE is a fully offline-capable, bilingual (English & Bangla) interactive onboarding simulation designed like an extraterrestrial learning operating system (`EARTH-01 / DHAKA CORRIDOR`). It guides visitors starting from zero human knowledge through progressive educational modules, an interactive bus-system explorer, a live decision-based bus simulator, a Human Behavior Decoder, and an unassisted Final Independent Mission.

---

## Key Features

1. **First Contact & Mission Briefing** (`/`, `/briefing`)
   - Atmospheric Dhaka arrival showcase paired with a zero-knowledge Earth lexicon (`Earth`, `Human`, `City`, `Transportation`, `Vehicle`, `Passenger`) and baseline calibration selector.
2. **Alien Learning Dashboard** (`/dashboard`)
   - Mission telemetry summarizing overall completion, Explorer Rank (`RANK 01`–`RANK 05`), completed stages, next recommended activity, and access to all five progressive mission stages.
3. **Reusable Progressive Learning Engine** (`/learn/transportation`, `/learn/bus-system`, `/learn/journey`)
   - Follows a structured 8-part cycle: Alien Observation → Visual Representation → Plain Explanation → Why Humans Do This → Zero-Knowledge Grounding → Real-World Scenario → Knowledge Check → Contextual Feedback.
   - Includes a **10-hotspot Interactive Bus & Stop Explorer** (`BusAnatomyExplorer`) and a **9-step Journey Sequencer** (`JourneySequencer`).
4. **Interactive Dhaka Bus Simulator** (`/simulator`)
   - Animated street and cabin states responding to learner choices across 5 scenarios (`Choosing a Bus`, `Safe Boarding`, `Simulated Fare Payment`, `Passenger Etiquette`, `Exiting at Destination`).
   - Supports **Guided Mode** (with optional BUSCODE sensor hints) and **Practice Mode**, plus retry feedback and restart controls.
5. **Human Behavior Decoder** (`/behavior`)
   - Five interactive scenarios decoding unwritten human customs (*Offering a Seat*, *Waiting in a Queue*, *Sharing Space Calmly*, *Communicating Respectfully*, *Giving Up Personal Space*), paired with cultural variation notes.
6. **Final Independent Mission & Knowledge Report** (`/final-mission`, `/report`)
   - 7-step unassisted trip from *Dhaka Arrival Zone* to *Cultural Discovery Center* (hints disabled), generating a truthful mastery report, achievement badges, revision recommendations, and answer review.
7. **Bilingual Support, Offline Persistence & Audio Controls** (`/settings`)
   - Full English (`EN`) and Bangla (`বাংলা`) translation across UI and educational content.
   - `localStorage` persistence (`buscode.progress.v1`) across reloads.
   - Synthesized offline Web Audio interaction chimes, toggleable orbital ambience (never autoplays), and optional Web Speech API narration.

> **Simulation Disclaimer:** All routes (`Route A-12`, `Route B-04`, `Route C-09`, `Line D-07`), stop names, and fare figures (`15–35 BDT`) inside BUSCODE are simplified fictional training models built purely for conceptual onboarding—not live transit schedules or official Dhaka fare charts.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, React Router 7
- **Styling & UI:** Tailwind CSS v4, Radix UI Primitives (`Dialog`, `Progress`, `Switch`), `class-variance-authority`, Phosphor Icons (`@phosphor-icons/react`)
- **Typography:** Local bundled `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, and `@fontsource/noto-sans-bengali` (works fully offline with zero external font network calls)
- **Motion:** Motion for React (`motion/react`) with `MotionConfig reducedMotion="user"`
- **Testing:** Vitest, Testing Library (`@testing-library/react`), `jsdom`

---

## Local Development

### Prerequisites

- Node.js `>= 20` (tested on Node `26.x`)
- npm `>= 10`

### Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run automated test suite
npm test

# 4. Typecheck and build production bundle
npm run build

# 5. Preview built production app locally
npm run preview
```

---

## Deployment (Vercel)

BUSCODE includes a [`vercel.json`](file:///d:/Programming/Antigravity%20IDE/Alien/vercel.json) SPA rewrite configuration so deep links (`/dashboard`, `/learn/bus-system`, `/simulator`, etc.) serve `index.html` cleanly without server-side 404s, while unknown routes render the built-in custom `404` experience.

### Deploy via Vercel CLI or Git Integration

1. Push this repository to GitHub / GitLab / Bitbucket, or run `npx vercel` from the project root.
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`

---

## Project Architecture

```text
src/
  app/
    App.tsx              # ErrorBoundary, MotionConfig, BuscodeProvider, Router
    routes.tsx           # Route map + AppShell wrapper + 404 route
  assets/
    images/              # Optimized WebP sci-fi Dhaka illustrations
  components/
    common/              # Button, ProgressIndicator, MissionCard, NarrationButton, etc.
    layout/              # AppShell, Sidebar, Topbar, MobileNavigation
    simulation/          # BusScene, RouteDisplay, PassengerScene, JourneyControls
  data/
    lessons.ts           # Glossary, Modules 01–03, 10 Bus Anatomy Hotspots, 9 Journey Steps
    scenarios.ts         # Simulator routes/scenarios & 5 Human Behavior Decoder cases
    questions.ts         # 7-step Final Independent Mission questions
    translations.ts      # Centralized EN / BN UI strings
  features/
    behavior/            # Interactive behavior SVG illustrations
    learning/            # Reusable LearningEngine, BusAnatomyExplorer, JourneySequencer
    progress/            # BuscodeContext state provider
  hooks/
    useProgress.ts
    useLanguage.ts
    useSound.ts
  lib/
    storage.ts           # Versioned LocalStorage persistence & normalization
    scoring.ts           # Completion %, Explorer Ranks, Achievements, Mastery logic
    sound.ts             # Offline Web Audio synthesizer + Web Speech narration helper
  pages/                 # Landing, Briefing, Dashboard, Learning, Simulator, Behavior, Final, Report, Settings, 404
```

---

## Acknowledgments

- **Icons:** [Phosphor Icons](https://phosphoricons.com/) (`@phosphor-icons/react`)
- **UI Primitives:** [Radix UI](https://www.radix-ui.com/)
- **Fonts:** [Geist & Geist Mono](https://vercel.com/font) via Fontsource; [Noto Sans Bengali](https://fonts.google.com/noto/specimen/Noto+Sans+Bengali) via Fontsource
- **Animation:** [Motion for React](https://motion.dev/)
- **Visual Assets & Development Support:** Custom sci-fi Dhaka artwork generated using AI image generation and optimized to lightweight WebP with `sharp`; engineered with Antigravity AI coding assistance.

---

## License

This project is licensed under the [MIT License](./LICENSE).

