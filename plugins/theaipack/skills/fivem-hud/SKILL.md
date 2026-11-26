---
name: fivem-hud
description: "Build or refine a FiveM NUI overlay for in-game status, vehicle data, voice indicators, or similar HUD features. Keep the document and HUD shell transparent and validate the game-to-UI bridge."
license: CC-BY-4.0
---

# FiveM HUD

## Fit the resource

- Read the resource manifest, existing client events, and framework adapters. Reuse the actual game-side source for health, armor, vehicle status, or voice data and follow the project's resource conventions.
- For a new NUI page, point the manifest's `ui_page` at the bundled HTML and enumerate the static assets under `files`. Check paths relative to the resource.
- Define the smallest state the UI needs. Send it with `SendNUIMessage` using a named message type and documented payload. Validate incoming values before updating the browser UI.

## Keep the game visible

- Keep `html`, `body`, the root, and full-screen layout wrappers transparent. Use gradient fills or blur only inside visible HUD elements that need a surface.
- Anchor controls with relative sizing, safe margins, and font ranges that survive wide and narrow resolutions. Preserve legible labels or shapes when values change and under reduced motion.
- Keep a passive HUD free of keyboard and mouse focus. For an interactive menu, pair open and close focus changes. Always resolve a registered NUI callback, and release focus when the interactive UI or resource closes.

## Verify the visible states

Use the project's local preview or a supplied capture to check default, hidden, zero, full, paused, and vehicle transitions as applicable. Confirm that transparent regions really let the game show through. Verify the resource integration in FiveM when it is available and state which checks were preview-only. [FiveM NUI reference](https://docs.fivem.net/docs/scripting-manual/nui-development/full-screen-nui/)
