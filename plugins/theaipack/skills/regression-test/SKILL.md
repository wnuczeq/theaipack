---
name: regression-test
description: "Write a focused regression test through a feature's normal entry point. Use when fixing a bug needs a durable check for a contract, retry, race, legacy input, or previously missed edge case."
license: CC-BY-4.0
---

# Regression Test

## Pick the observable behavior

- Follow the current test runner, fixtures, and closest tests. Choose the cheapest level that exercises the real failure path and its caller-visible result.
- Translate the reported bug into concrete inputs and assertions. Verify externally visible state, return values, or interactions that are part of the contract.
- Cover the one variation responsible for the bug. Add a second case when it proves a different boundary, such as a retry preserving the first result or older data still loading.

## Make the setup deterministic

- Use a fake clock, controlled promise, fixed seed, or fake server when it moves the test boundary closer to the failure. For a race, hold one operation until the other reaches the relevant state.
- Seed only the data each assertion needs. Prefer a stable predicate over arbitrary sleeps and use local fixtures for external responses.
- Give the test a name that states the preserved behavior in domain terms. Match existing test organization and cleanup conventions.

## Verify

Run the focused test with the original behavior when practical and confirm it fails for the intended assertion. Run it after the fix and run the nearest relevant suite. Report the exact commands and any case you were unable to exercise.
