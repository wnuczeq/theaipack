---
name: prompt-eval
description: "Design and run a small evaluation for a prompt, response format, or agent behavior. Use for comparing prompt revisions, checking schema compliance, or catching regressions in ordinary product workflows."
license: CC-BY-4.0
---

# Prompt Eval

## Define what success looks like

- Identify the prompt, model or runner, expected output, and upstream behavior the evaluator may assume. Split the goal into observable properties, such as extracting the right fields, using the supplied context, or following a tool contract.
- Write a few representative cases and at least one case for each known failure mode. Include expected behavior and explain why each case is useful. Reuse sanitized real examples when available.
- Pick a check that matches the output. Use schema or exact checks for deterministic fields and a focused rubric for natural-language judgments. Define acceptable variants in the rubric.

## Compare under the same conditions

- Keep inputs, mock tool responses, model settings, and scoring fixed when comparing versions. Use local fixtures for tool effects.
- Record prompt versions and outcomes per case. Rerun ambiguous cases when output variance matters and inspect unexpected passes as well as failures.
- Deliver the cases, scoring criteria, and the smallest evidence-backed change. Preserve a missed case as a regression check when the fix targets it.
