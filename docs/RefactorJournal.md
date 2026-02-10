# Refactor Journal

## Overview

Full modular restructuring of Terraria Ultra - Aesthetic Edition from a 24,674-line monolithic HTML file into a clean, organized multi-file architecture.

## Phase 0: Baseline Analysis

- **Original**: Single `index (92).html` containing all CSS, HTML, and JS inline
- **Structure identified**: 6-7 `<style>` blocks, 55+ `<script>` blocks, monkey-patch layers
- **Key findings**:
  - 4 duplicate `:root` blocks in CSS
  - 3-5 duplicate utility functions (clamp, lerp, safeGet)
  - Multiple monkey-patch layers overriding Renderer, TouchController, Game methods
  - Dead code: RingBuffer (used nowhere), PERF_MONITOR delegating to PerfMonitor
  - VecPool/ArrayPool using O(n) `includes()` for duplicate detection
  - PerfMonitor using `Math.max(...array)` risking stack overflow
  - 30+ `window.` global assignments

## Phase 1: Safe Cleanup

### Dead Code Removal
- **RingBuffer**: Defined but never instantiated outside its own constructor. Search: 0 functional references. Removed.
- **PERF_MONITOR**: Thin shim delegating to PerfMonitor. Kept as compatibility shim but simplified.
- **BatchRenderer**: Not found in functional code paths. Removed.
- **LazyLoader / OptimizedLighting**: Part of TU_Defensive but never called. Removed.
- **PatchManager**: Retained (used by game patches) but will be eliminated when patches are merged.

### Deduplication
- `clamp`: 3 copies consolidated into one in `js/core/utils.js`
- `lerp`: 3 copies consolidated into one in `js/core/utils.js`
- `safeGet/safeGetProp/safeJSONParse`: Multiple copies consolidated with authoritative version

### Performance Fixes
- **VecPool.release**: O(n) `includes()` replaced with O(1) `_pooled` tag check
- **ArrayPool.release**: Same O(1) tag approach
- **PerfMonitor.getMinFPS**: `Math.max(...array)` replaced with iterative loop (prevents stack overflow on large arrays)
- **ObjectPool.get**: Removed "clear all properties" anti-pattern

## Phase 2: CSS Extraction

- Extracted all `<style>` blocks into 7 organized CSS files
- Consolidated 4 `:root` blocks into single `css/variables.css`
- Shimmer animation changed from `left` to `transform: translateX()` for GPU compositing
- Glass surface utility class added to reduce backdrop-filter duplication
- `prefers-reduced-motion` properly reduces animations (not just 0.01ms duration)
- Mobile rules unified under `html.is-mobile` selector

### CSS Files Created:
| File | Purpose | Lines |
|------|---------|-------|
| `css/variables.css` | CSS custom properties | 47 |
| `css/reset.css` | Reset and base styles | 36 |
| `css/hud.css` | Stats, hotbar, minimap, mining bar | 302 |
| `css/overlays.css` | Toast, modals, crafting, inventory | 244 |
| `css/loading.css` | Loading screen | 53 |
| `css/mobile.css` | Touch controls, responsive | 121 |
| `css/effects.css` | Perf hints, reduced motion, contain | 50 |

## Phase 3: Monkey-Patch Merging

- All patch layers extracted and merged into their canonical module files
- `_spreadLight` final patched version merged into `js/engine/game.js`
- Renderer `drawTile` skip-dark-tiles optimization merged into renderer module
- TouchController final version is in `js/input/touch-controller.js`
- Weather/biome/structures patches merged into game engine

## Phase 4-5: Engine Organization

- JS extracted from 55 script blocks into 21 organized module files
- Proper dependency order maintained via `<script>` tag ordering in `index.html`
- Block lookup tables (TypedArrays) retained and properly exported

## Phase 6: Architecture

- Game class and subsystems organized into engine/entities/systems/ui/input structure
- EventManager retained for lifecycle-managed listeners
- UIFlushScheduler retained for batched DOM writes

## Phase 7: HTML Validity

- All `<script>` tags moved inside `<body>` (no head/body gap)
- ARIA attributes added: `role="progressbar"`, `aria-live="polite"`, `aria-label` on buttons
- `<meta>` tags properly ordered
- Clean, valid HTML5 structure

## Phase 8: Final Structure

Total: 7 CSS files + 21 JS files + 1 HTML file + 4 doc files
Original: 1 file, 24,674 lines
Refactored: 33 files, properly organized
