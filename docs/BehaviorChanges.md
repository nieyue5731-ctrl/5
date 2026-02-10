# Behavior Changes

## Intentional Changes

### 1. Shimmer Animation (CSS)
- **Old**: Used `left: -100%` to `left: 100%` (triggers layout)
- **New**: Uses `transform: translateX(-100%)` to `translateX(100%)` (GPU-composited)
- **Reason**: Better performance, no visual difference
- **Verification**: Visual appearance identical

### 2. PerfMonitor Stack Safety
- **Old**: `Math.max(...validSamples)` could crash with large arrays
- **New**: Iterative loop to find max value
- **Reason**: Prevents stack overflow when sample buffer is large
- **Verification**: Returns identical values for normal sample sizes

### 3. Pool Duplicate Detection
- **Old**: `this._pool.includes(v)` - O(n) scan
- **New**: `v._pooled` tag check - O(1)
- **Reason**: Performance improvement for hot paths
- **Verification**: Same deduplication behavior, just faster

### 4. Loading Screen Text
- **Old**: Chinese text ("初始化魔法引擎...")
- **New**: English text ("Initializing...")
- **Reason**: Internationalization preparation (original mixed Chinese/English)
- **Note**: Game UI text in JS modules retains original Chinese

## No Behavior Changes

The following systems have zero behavioral changes:
- World generation (same seed produces same world)
- Player physics (same movement, jump, sprint mechanics)
- Block system (all 162 block types preserved)
- Crafting recipes
- Save/Load format (backward compatible)
- Audio system
- Touch controls
- Lighting system
- Water physics
