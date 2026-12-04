# Evident UI — Lightweight Cross-Framework & Flutter UI Framework

A lightweight, shadcn/ui-style component & CSS framework with a single design-token source of truth, supporting **all frontend frameworks** (React/Next.js, Vue, Svelte, Web Components), **Flutter**, and both **Bun** & **Node.js**.

---

## Architecture Overview

```text
evident-ui/
├── packages/
│   ├── tokens/          # Design tokens (JSON) -> compiles to CSS variables & Dart theme
│   ├── core-css/        # Lightweight zero-dependency CSS (~1.1 KB gzipped)
│   └── cli/             # Bun & Node compatible CLI (`evident-ui init`, `evident-ui add`)
├── registry/            # Copy-paste component templates & JSON registry source
│   ├── react/           # React / Next.js components
│   ├── vue/             # Vue 3 components
│   ├── svelte/          # Svelte components
│   ├── wc/              # Framework-agnostic Web Components
│   └── flutter/         # Dart / Flutter widgets & ThemeExtension
├── apps/
│   └── web/             # Next.js demo, documentation, and static `/r/` registry host
├── IMPLEMENTATION_PLAN.md
└── package.json
```

---

## Step-by-Step Implementation Process

### Step 1: Monorepo & Workspace Setup
- [x] Initialize root `package.json` with workspaces (`packages/*`, `apps/*`).
- [x] Configure shared TypeScript settings (`tsconfig.base.json`).
- [x] Ensure scripts work with both `bun` and `npm`/`node`.

### Step 2: Design Token System (`packages/tokens`)
- [x] Define `tokens.json` (light/dark colors, border radius, spacing).
- [x] Build `build.mjs` compiler (using standard Node APIs for Bun + Node compatibility) to output:
  - `dist/tokens.css` (CSS custom properties `:root` and `.dark`)
  - `dist/evident_tokens.dart` (Flutter `Color` constants and `EvidentTheme` `ThemeExtension`)

### Step 3: Lightweight Core CSS (`packages/core-css`)
- [x] Write minimal base reset + semantic component classes (`.ev-btn`, `.ev-card`, `.ev-input`, `.ev-badge`) powered by CSS variables.
- [x] Keep total core CSS under **5 KB gzipped** (`1092 B` gzipped / `4032 B` minified).
- [x] Output `dist/evident.css` and `dist/evident.min.css`.

### Step 4: Cross-Framework Component Registry (`registry/`)
- [x] **React / Next.js** (`registry/react/`): `Button`, `Card`, `Input`, `Badge`.
- [x] **Vue 3** (`registry/vue/`): `Button.vue`.
- [x] **Svelte** (`registry/svelte/`): `Button.svelte`.
- [x] **Web Components** (`registry/wc/`): Zero-dependency Custom Element (`<ev-button>`).
- [x] Build `registry/build-registry.mjs` to generate static JSON files (`apps/web/public/r/<framework>/<component>.json`).

### Step 5: Flutter Package (`registry/flutter`)
- [x] Create `pubspec.yaml` for `evident_ui`.
- [x] Include generated `evident_tokens.dart` with `EvidentTheme` (`ThemeExtension`).
- [x] Build matching widgets (`EvButton`, `EvCard`, `EvInput`, `EvBadge`) sharing the exact variant API (`primary`, `secondary`, `outline`, `ghost`, `destructive`).

### Step 6: Bun & Node Compatible CLI (`packages/cli`)
- [x] Use only standard `node:fs/promises`, `node:path`, `node:process`, and Web `fetch()` so it runs identically on `bun` and `node`.
- [x] Implement `init`, `add <component>`, and `list` commands.
- [x] Verified CLI execution on both `bun` and `node`.

### Step 7: Next.js Demo & Registry Site (`apps/web`)
- [x] Scaffold Next.js App Router app in `apps/web`.
- [x] Load `evident.css` and showcase interactive live demos of all components with Light/Dark theme toggling.
- [x] Serve static registry JSON files at `/r/<framework>/<component>.json`.
- [x] Verify production build (`next build`).
