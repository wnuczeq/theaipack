---
name: keyboard-qa
description: "Audit and repair keyboard interaction in a frontend. Use for unreachable controls, lost focus, dialogs, menus, tabs, mobile keyboards, and keyboard accessibility regressions."
license: CC-BY-4.0
---

# Keyboard QA

## Walk an actual task

- Start at the user's entry point, then complete the main task using Tab, Shift+Tab, Enter, Space, Escape, and the keys the widget supports.
- Mark where focus goes after opening, dismissal, route changes, item removal, validation, and async completion. Repeat with representative empty and loading states.
- Check visible focus against the actual surface and clipped containers. Compare DOM order with reading and visual order at a narrow viewport.

## Fix the interaction model

- Prefer native buttons, links, radios, checkboxes, and disclosure elements. Derive accessible names from visible labels where possible.
- For a composite widget, follow its established keyboard pattern. For example, move within tabs with arrows and use Tab to leave the tab list. Keep selection, hover, and keyboard focus as distinct states.
- For a modal, put initial focus at a useful starting point, contain it while modal, support its dismissal, and restore it to the opener or the nearest useful surviving control.
- Use the project's testing tools for focus and activation checks. Record the key sequence, expected focus targets, and which flows were verified in a rendered interface.
