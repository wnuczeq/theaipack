---
name: safe-refactor
description: "Simplify existing code while preserving its public behavior, supported inputs, data compatibility, and side effects. Use for removing genuine duplication, moving code between modules, or improving a confusing implementation."
license: CC-BY-4.0
---

# Safe Refactor

## Map the contract

- Find callers, related tests, public types, persisted shapes, and externally visible side effects. Include error and empty-input paths, mutation or identity expectations, ordering, cleanup, and retry behavior where relevant.
- Choose one structural objective and describe the smallest interface or module boundary that solves it. Retain distinct paths when their differences are intentional.
- Capture baseline tests, lint output, and any meaningful sample result before editing.

## Make the change

- Move code in a way that preserves initialization order, transaction boundaries, exception handling, and cancellation. Keep existing public entry points and changes to package exports deliberate.
- Consolidate shared logic around a genuine invariant. Leave caller-specific mapping, error text, or cleanup at the boundary that owns it.
- Keep cleanup tied to the refactor. Add coverage only when an uncovered observable behavior could reasonably change during the edit.

## Check callers

Run baseline tests and check representative staged or legacy inputs. Inspect the diff for changes to signature defaults, input coercion, exposed types, or hidden extra work. Report the simplification and the evidence that matters to its callers.
