# ⚛️ Sthira Core (`ANU`) — Free Open-Source Real-Time GPU AI Development Studio

[![License: AGPL v3](https://img.shields.io/badge/License-AGPLv3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![Stack: React 19 + Three.js + R3F](https://img.shields.io/badge/Stack-React%2019%20%7C%20Three.js%20%7C%20WebGL-blue.svg)](app/)

![Sthira Core Architecture](docs/architecture.png)

> Next-generation **free, open-source AI model development cockpit and real-time GPU telemetry studio** featuring WebGL Luminous Core shaders, Canvas 2D fluid trace activity graphs, and multi-model queue management.

- **License:** `AGPL-3.0-or-later` ([LICENSE](LICENSE)) | **Cite:** [CITATION.cff](CITATION.cff) | **Contribute:** [CONTRIBUTING.md](CONTRIBUTING.md)
- **Commercial Licensing:** Contact **Suraj Prakash Surve** (`@surajsurve4511` / [surajsurve4511.github.io](https://surajsurve4511.github.io))
- **Tags:** `#webgl` `#threejs` `#react-three-fiber` `#ai-studio` `#gpu-telemetry` `#react19` `#open-source`

---

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                 Sthira Core Admin Studio (UI)               │
│  ┌─────────────────────────┐     ┌───────────────────────┐  │
│  │ Top Navigation & Rail   │     │ Active Model Selector │  │
│  │ Storage & Memory Meters │     │ & Inference Telemetry │  │
│  └────────────┬────────────┘     └───────────┬───────────┘  │
└───────────────┼──────────────────────────────┼──────────────┘
                │                              │
                ▼                              ▼
┌─────────────────────────────────────────────────────────────┐
│             Real-Time Visual Computing Engine               │
│  ┌──────────────────────────────┐  ┌──────────────────────┐ │
│  │ WebGL Luminous Core Shader   │  │ Fluid Trace Graph    │ │
│  │ (Three.js + R3F Plane)       │  │ (Canvas 2D GPU Load) │ │
│  │ • uTime uniform via useFrame │  │ • Cubic easing       │ │
│  │ • Luminous energy glow       │  │ • Real-time load path│ │
│  └──────────────────────────────┘  └──────────────────────┘ │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│             Model State & Operations Dispatcher             │
│  ┌─────────────────────────┐     ┌───────────────────────┐  │
│  │ Stage Controls          │     │ Terminal Activity Log │  │
│  │ (Play, Reroll, Enhance) │     │ & Hardware Profiler   │  │
│  └─────────────────────────┘     └───────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## ✨ Key Features

- **WebGL Luminous Core Shader**: Real-time reactive WebGL shader driven by `@react-three/fiber` and Three.js, rendering dynamic energy patterns parameterized by GPU inference load.
- **Canvas 2D Fluid Trace Graph**: High-framerate 60 FPS hardware telemetry graph rendering GPU utilization, memory bandwidth, and queue latency using cubic-eased path tracing.
- **AI Model Cockpit & Control**: Centralized interface to pause, reroll, enhance, and switch between active neural network checkpoints and LLM weights.
- **Prompt History & Artifact Gallery**: Scrollable timeline of generative runs, inference prompt tokens, execution latencies, and output previews.
- **Reactive Glassmorphism UI**: High-density dark mode control interface built with Tailwind CSS, custom scrollbars, and micro-interactions.

---

## 💻 Tech Stack

| Category | Technology | Description |
|---|---|---|
| **UI Framework** | React 19.0.0 | High-performance concurrent rendering engine |
| **3D & Shader Graphics** | Three.js (^0.172.0) | WebGL rendering pipeline |
| **React Three Integration** | `@react-three/fiber` (^9.0.0) | Declarative Three.js scene graph inside React |
| **R3F Utilities** | `@react-three/drei` (^10.0.0) | Camera controls, aspect ratio helpers, and shaders |
| **Styling & Theming** | Tailwind CSS & tailwind-merge | Low-latency utility styles and dark surface colors |
| **Icons** | Lucide React | Clean, scalable system iconography |
| **Build Tool** | Vite | Rapid ESM compilation and hot-reloading |

---

## 📋 Prerequisites & System Requirements

- **Node.js**: v18.18.0 or higher
- **Package Manager**: `npm`, `yarn`, or `pnpm`
- **Hardware Acceleration**: WebGL 2.0 compatible browser (Chrome, Edge, Firefox, Brave, Safari)
- **Dedicated GPU**: Recommended for 60 FPS shader animation rendering

---

## 🚀 Installation & Quickstart

```bash
# 1. Navigate to the application root
cd "/home/suraj/Suraj/MY_OS/ANU/app"

# 2. Install dependencies
npm install

# 3. Launch Vite development server
npm run dev

# 4. Build production bundle
npm run build

# 5. Preview production build
npm run preview
```

Open your browser at `http://localhost:5173` to explore the interactive studio.

---

## 📂 Directory Structure

```
ANU/
├── AGENTS.md               # Agent coordination and AI developer instructions
├── docs/                   # Visual design assets, wireframes, and design specs
├── tech-spec.md            # In-depth architectural tech spec & shader details
└── app/                    # Production React 19 application
    ├── index.html          # WebGL viewport mounting element
    ├── package.json        # Dependencies and build scripts
    ├── src/
    │   ├── App.tsx         # Studio dashboard orchestration
    │   ├── components/     # TopBar, Sidebar, StatusCards, MediaStage, Controls
    │   ├── shaders/        # GLSL custom fragment & vertex shader sources
    │   └── styles/         # Global styles and Tailwind directives
    └── vite.config.ts      # Vite configuration with TypeScript support
```

---

## 👤 Author & Attribution

- **Author**: Suraj Prakash Surve
- **Project**: Sthira Core / ANU
- **License**: Open-Source under the [MIT License](LICENSE)
