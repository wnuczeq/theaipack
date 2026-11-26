---
name: bug-repro
description: "Isolate an ordinary application regression and produce a reliable local reproduction. Use for intermittent UI or backend failures, misleading symptoms, environment differences, and reports that need an actionable next step."
license: CC-BY-4.0
---

# Bug Repro

## Start from the reported entry point

- Capture the expected result, observed result, app version, environment, and smallest input or state the report supplies. Redact secrets and private data before reusing logs or fixtures.
- Follow the same entry point before changing code. Record the first error or incorrect state and count attempts when the failure is intermittent.
- Use the project's existing dev runner, fixtures, and test tools. Inspect related code when the reported environment is unavailable. Label which part of the reproduction is still unverified.

## Reduce the case

- Vary one condition at a time. Try a fresh state alongside the affected state to distinguish stale data, configuration, version differences, and timing.
- Remove unrelated actions and data until the failure disappears, then restore the smallest condition that brings it back. Check that nearby valid input still succeeds.
- Pin any clock, locale, identifier, or ordering that controls the behavior. For timing-sensitive cases, record the ordering of relevant events and the real trigger rather than adding a long sleep.

## Hand off

Give the exact local command or interaction, the fixture or input, the expected and observed result, and the failure frequency. Point to the earliest evidence-backed cause and call out the assumption that matters most. If a fix is in scope, rerun the same reproduction and the nearest normal case after the change.
