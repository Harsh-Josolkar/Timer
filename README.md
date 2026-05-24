<p align="center">
  <img src="public/chronos_logo.png" alt="Chronos Precision Suite Logo" width="160" height="160" style="border-radius: 24px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);" />
</p>

<h1 align="center">Chronos Precision Suite</h1>

<p align="center">
  <strong>A Premium, High-Precision Stopwatch & Countdown Timer</strong>
</p>

<p align="center">
  Chronos is a beautifully crafted, highly precise time management dashboard built using React, TypeScript, and modern glassmorphic layouts. Designed with mathematical precision and ambient dark aesthetics, Chronos provides a professional-grade dashboard with fluid responsive styling, zero-latency in-browser synthesized alarms, and comprehensive hotkey support.
</p>

---

## Features

### High-Precision Stopwatch
*   **Sub-Millisecond Accuracy**: Directly syncs with absolute system timestamps using performance clock offsets to eliminate typical JavaScript event-loop drift.
*   **Split Lap Log System**: Records lap times and cumulative split times instantly.
*   **Comparative Diagnostics**: Intelligently highlights the fastest lap in a vibrant emerald glow and the slowest lap in a coral red glow to easily assess performance metrics.
*   **Tabular Layout Stability**: Leverages specialized monospace/tabular numbers formatting so digit values never shake or shift during high-speed counting.

### Countdown Timer
*   **Multi-digit Customizable Input**: Easily configure target durations with a clean double-digit Hour:Minute:Second dial keypad.
*   **Quick Presets Matrix**: One-click actions for common durations (1m, 3m, 5m, 10m, 15m, 25m Pomodoro, 45m Focus, 1h).
*   **SVG Radial Countdown Progress Ring**: Beautiful cyan-to-indigo animated ring that smoothly depletes relative to the remaining time.
*   **Web Audio Synthesized Chime**: Generates a high-quality multi-tone chord (880Hz + 1320Hz) directly through the browser. Zero load delay and zero dependency on external audio files.
*   **Flashing Dismiss Overlay**: A striking full-screen pulse alert triggers when the countdown ends, dismissible by keyboard or cursor.

### Context-Aware Keyboard Hotkeys
Full mouse-free operability with smart context gating (hotkeys are temporarily disabled when actively typing in setup fields to prevent accidental triggers):
*   `T` : Toggle between Stopwatch and Timer tabs.
*   `Space` : Play / Pause countdown or elapsed counts.
*   `L` : Record Lap (Stopwatch mode only).
*   `R` : Reset current workspace values.
*   `Esc` : Cancel timer/clear input setup.
*   `Enter` : Start countdown (when focused on time setup input).

---

## Aesthetic Design Tokens

*   **Theme**: Deep Cosmic Obsidian slate backdrop (`#090a0f`) layered with floating ambient blur nodes.
*   **UI Container**: Premium glassmorphic cards with crisp frosted glass borders (`rgba(255,255,255,0.06)`) and heavy backdrop blur filters (`blur(24px)`).
*   **Typography**: Clean imports of Google Font `Outfit` for controls/UI and `Rajdhani` for digital clock outputs.
*   **Color Accents**: Tailored HSL gradients (Emerald for success/start, Indigo/Cyan for primary countdowns, Rose for alarms/pauses).

---

## Technology Stack

*   **Core**: React 19 + TypeScript + Vite 8
*   **Styling**: Vanilla CSS (CSS variables, flexbox, grid, keyframe animations)
*   **Audio Synthesis**: Browser Web Audio API
*   **SEO Optimization**: Descriptive meta tags, semantic HTML5 structure, and search engine titles pre-configured in `index.html`.

---

## Getting Started

### 1. Installation
Navigate into the project root directory and install dependencies:
```bash
pnpm install
```

### 2. Run Local Development Server
Start the local hot-reloading development server:
```bash
pnpm dev
```
Open your browser and navigate to the local link (typically `http://localhost:5173`) to view the application.

### 3. Production Build
Verify code standards and compile optimized lightweight build bundles:
```bash
pnpm build
```
Vite compiles and outputs production-ready bundles inside the `dist/` directory.
