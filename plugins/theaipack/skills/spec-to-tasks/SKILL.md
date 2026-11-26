---
name: spec-to-tasks
description: "Turn rough product notes, feedback, or a feature brief into an implementation plan with actionable tasks and acceptance criteria. Use for handoffs, backlog preparation, and splitting a large request."
license: CC-BY-4.0
---

# Spec to Tasks

## Extract the outcome

- Identify who uses the change, the action they need to complete, the acceptable result, and the constraints already stated. Carry forward required terminology and supported environments.
- Read relevant project conventions when code is available. Mark assumptions that could change implementation scope or acceptance.
- Turn broad terms such as fast, accessible, or complete into visible behavior or measurable limits when evidence exists. Record missing decisions that truly block a task.

## Slice work for verification

- Prefer tasks that expose a usable or testable result. Make dependencies explicit, especially for schema changes, migrations, and client or server work that must coexist.
- Give each task a concrete acceptance check with the initial state, action, and expected result. Include failure and retry behavior where it matters.
- Identify work that can proceed while a decision is pending. Preserve the distinction between required delivery and optional polish.

Return an ordered task list with acceptance checks, dependencies, and the assumptions someone implementing it needs to know.
