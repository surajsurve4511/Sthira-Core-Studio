# Sthira Core — Admin Studio Tech Spec

## Dependencies

| Package | Version | Purpose |
|--------|---------|---------|
| react | ^19.0.0 | UI framework |
| react-dom | ^19.0.0 | DOM renderer |
| three | ^0.172.0 | WebGL engine for Luminous Core Shader |
| @react-three/fiber | ^9.0.0 | React renderer for Three.js |
| @react-three/drei | ^10.0.0 | Helpers for R3F (useAspect, etc.) |
| lucide-react | ^0.468.0 | Icon library |
| clsx | ^2.1.1 | Conditional classnames |
| tailwind-merge | ^3.0.0 | Merge Tailwind classes |
| @types/three | ^0.172.0 | TypeScript types for Three.js |

## Component Inventory

### Layout Components
- **Sidebar** — Fixed 240px left rail with logo, nav items, storage meter
- **TopBar** — Page title, breadcrumb, user avatar
- **MainLayout** — Three-column grid layout wrapper

### Page Components (Dashboard)
- **HeroChart** — Fluid Trace Graph canvas visualization (GPU activity monitor)
- **StatusCards** — GPU Load, Queue Depth, Active Models cards
- **MediaStage** — R3F Canvas with Luminous Core Shader
- **StageControls** — Floating toolbar (Play/Pause, Reroll, Enhance)
- **PromptHistory** — Scrollable list of recent prompts with thumbnails
- **ActivityLog** — Terminal-like scrolling system log
- **InsightCard** — Optimization tip card

### Reusable Components
- **Card** — Consistent card wrapper with bg-surface, border, border-radius
- **StatusDot** — 6px colored indicator dot
- **ProgressBar** — Storage meter with lime-to-cyan gradient
- **NavItem** — Sidebar navigation item with active/hover states

## Animation Implementation

| Animation | Library / Approach | Implementation |
|-----------|-------------------|----------------|
| Luminous Core Shader | @react-three/fiber + Three.js | Custom shader material with uTime uniform driven by useFrame, rendered on a plane geometry inside a Canvas |
| Fluid Trace Graph | Native Canvas 2D API | requestAnimationFrame loop with cubic easing, staggered point animation, ordered path drawing |
| Hover states | CSS Transitions | Tailwind transition-colors duration-200 with hover:bg-white/5 |
| Card hover brightness | CSS Transitions | hover:bg-white/[0.08] on bg-tinted base |
| Scrollbar appearance | CSS | scrollbar-thin with opacity transition on hover |

## State & Logic

### Fluid Trace Graph (Canvas 2D)
- Mutable points array with x, y, active, targetX properties
- Cubic easing function for smooth transitions
- Staggered animation phases: ease-x → assign targets → flatten → reset
- Ordered path drawing: full path in muted color, active segment in lime
- Cleanup: cancelAnimationFrame on unmount

### Luminous Core Shader (WebGL)
- useFrame hook to drive uTime uniform from clock.elapsedTime
- Canvas sized to container via ResizeObserver
- Pause rendering when not in viewport (IntersectionObserver)
- Fragment shader: noise-based organic radial gradient with time-driven color morphing

### Sidebar Navigation
- Active route state managed via React context
- Storage meter: static 45% fill with CSS gradient

## Other Key Decisions

- No state management library needed — React useState/useContext sufficient for this MVP
- Canvas 2D for Fluid Trace Graph (lighter than WebGL for simple line animation)
- R3F Canvas for Luminous Core (shader complexity warrants WebGL)
- All data (status, logs, prompts) is mock/static for this MVP
- Images generated via AI image tool for prompt thumbnails
