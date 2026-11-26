---
name: frontend-performance
description: "Measure and improve a specific page-load or interaction bottleneck in a frontend. Use for slow routes, large assets or bundles, layout shifts, long tasks, and expensive renders."
license: CC-BY-4.0
---

# Frontend Performance

## Measure one user path

- Identify the route, trigger, viewport, data, and build mode. Pick the metric closest to the complaint, such as time to visible content, input delay, asset bytes, or dropped frames.
- Use the project's test runner, build stats, profiler, or locally captured trace. Use the same inputs for before and after measurements. Repeat noisy runs and distinguish cold-cache and warmed behavior.
- Locate the main cost before changing code. Separate network waits, evaluation, synchronous rendering, layout, paint, and work scheduled after the interaction.

## Fix the measured cause

- Delay route-specific work outside the critical path, reserve image dimensions, or cache stable computations when the evidence supports that intervention. Preserve perceived responsiveness and accessibility feedback.
- Check that moving work avoids extra requests, duplicate rendering, and stale data. Verify the important interaction with the same data and viewport.
- Record the before and after measurements, test conditions, and the code path responsible. State clearly when only a bundle comparison or static diagnosis was possible.
