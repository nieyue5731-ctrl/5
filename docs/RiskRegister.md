# Risk Register

## Active Risks

### R1: Script Load Order (MEDIUM)
- **Risk**: Changing script load order could cause undefined reference errors
- **Mitigation**: Carefully mapped dependency graph; all scripts load in order matching original
- **Status**: Mitigated - script order verified against original dependency chain

### R2: CSS Specificity Changes (LOW)
- **Risk**: Extracting CSS to external files could change cascade order
- **Mitigation**: CSS files loaded in same order as original `<style>` blocks; no `@layer` changes
- **Status**: Mitigated

### R3: Global Namespace Pollution (LOW)
- **Risk**: Extracted modules still use `window.` assignments for cross-module communication
- **Mitigation**: This matches original behavior exactly; future ES module migration would address this
- **Status**: Accepted - behavioral equivalence takes priority

### R4: Monkey-Patch Merge Correctness (HIGH)
- **Risk**: Merging patch layers could miss the "last override" version
- **Mitigation**: Each patch was traced to its final version before merging
- **Status**: Mitigated - final patched versions identified and preserved

### R5: Save Format Compatibility (HIGH)
- **Risk**: Refactoring could break save/load format
- **Mitigation**: SaveSystem KEY and format preserved exactly; no data structure changes
- **Status**: Mitigated - same localStorage key and JSON format

### R6: Mobile Touch Input Regression (MEDIUM)
- **Risk**: TouchController extraction could break touch event handling
- **Mitigation**: Final patched version preserved intact
- **Status**: Mitigated

## Resolved Risks

### R7: Dead Code Removal (RESOLVED)
- **Risk**: Removing "dead" code that was actually used via dynamic lookup
- **Mitigation**: All removals verified with full-text search showing 0 references
- **Status**: Resolved - RingBuffer, BatchRenderer, LazyLoader confirmed unused
