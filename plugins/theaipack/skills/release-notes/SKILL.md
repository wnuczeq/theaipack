---
name: release-notes
description: "Write release notes or a changelog from a specified commit range, pull request, or change list. Use for user-facing summaries, upgrade notes, compatibility changes, and deployment handoffs."
license: CC-BY-4.0
---

# Release Notes

## Establish the release range

- Confirm the base and head from the request, tags, or branch state. Read the diff, tests, and associated work items for the behavior that actually changed.
- Group related commits into one user-facing change. Prefer the capability, fixed symptom, or new requirement over file names and internal refactors.
- Check which changes matter to different audiences. Give users the visible effect and give operators or integrators any action required by configuration, data, or API changes.

## Write verifiable notes

- Use precise verbs and concrete nouns. State supported versions, opt-in flags, deprecations, or limitations only when the source establishes them.
- Tie claims about speed, reliability, or accessibility to test evidence or measurements. Carry uncertainty when a result was observed in a limited setting.
- Put breaking changes and required migrations where readers see them early. Follow the repository's existing changelog style and supply links to verified source changes when useful.

Deliver the draft against the requested range with enough detail for readers to decide whether they need to act.
