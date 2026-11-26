---
name: visualplus
description: Add a visual and motion pass after unslop on a website, landing page, dashboard, app UI, or HUD. Use as the second pass in an Unslop and Visualplus workflow. Add layered background gradients, animate every interactive control, and give hover and selection a shared gradient highlight.
license: CC-BY-4.0
---

# Visualplus

Polish the base interface with Unslop first. Then add a visual treatment that belongs to the product. Apply the treatment to the actual components and styles in the project's existing stack.

## Work with Unslop

- Use the Unslop skill supplied in the conversation. If it is not loaded, find it in the available skills or read `../unslop/SKILL.md` relative to this skill's directory. Resolve Unslop's references relative to its own directory.
- When Visualplus is the only skill invoked on a rough interface, use the same Unslop base pass before adding the visual treatment. If the user states that Unslop has already been applied, start from that result.
- For a combined request, use Unslop's audit, direction, passes, and checklist for the base UI. Use the user's brief and reference images to resolve the direction. When the user has asked you to make the edits and the direction is clear, carry both passes through. Plan the richer treatment with Unslop's product world and focal moments, then implement it after the base passes. When a previous turn already applied Unslop or the base passes find a clean screen, use that screen as the starting point for the requested enhancement.
- Keep Unslop's hierarchy, readable type, existing brand, section order, and interaction behavior. Use its color and motion rules for the base pass. The Visualplus pass adds neutral background and control gradients, state transitions across the full interface, and richer light, color, or texture where artwork, material, and data call for it.
- Give each screen one clear focal treatment. Use a second treatment only if it supports the same story, such as a product preview below a hero. Choose the effect according to what the content depicts or what the interaction communicates. Use user-provided references first and translate their visual qualities into the product's own colors, objects, and layout.

## Choose a treatment

The three example images live in Unslop under `references/refs/`. Open only the closest reference when it helps.

- **Layered scene** (`meadow-3d.webp`). Let a gradient describe real light, like the soft pale-to-blue sky. Arrange a distant layer, a display wordmark, and a foreground silhouette that overlaps the decorative type. Keep essential copy and links in calm, readable space. Use a single staggered reveal or a small shift in foreground layers as they enter view. For a custom scene, prefer existing product imagery or a purpose-made raster image, reserve space for the assets, and set a mobile crop that keeps the subject visible.
- **Quiet data UI** (`unslop-dashboard-after.webp`). Use graphite surfaces, fine borders, and a small neutral gradient on active navigation. Give a relevant object such as a payment card depth with a restrained material gradient. Let meaningful series colors and a restrained highlight carry the main chart. Keep labels and units legible, preserve values and scales, and include readable series names or symbols. Use the existing chart renderer for one-time line reveals, short transitions after a filter change, and hover or focus highlighting.
- **Textured product hero** (`unslop-hero-after.webp`). Give the artwork its own localized light gradient. Use a product-specific object or action as the subject, with a glyph or halftone treatment when it fits. See Unslop's `references/effects.md` for implementation options. Keep CTA and nav surfaces calm. Use useful callouts grounded in the product and bring them in once with the visual. Let a real product preview enter from below if it helps explain the promise.

## Background and control gradients

- Give the page background or outer app backdrop a soft gradient where the design has a background. For the dark reference look, use a charcoal base such as `#302e2d` with a wide warm-gray radial wash near the lower left (`#504c48`), a softer gray tint around the center (`#454041`), and darker edges. Blend large overlapping radial gradients into the base with soft stops. Adapt those tones to the existing theme and keep content panels and text easy to read.
- Use the same lit surface on hover and on the current or selected control. The dark reference button has a vertical gradient such as `linear-gradient(180deg, #2d2d2d, #1f1f1f)`, a fine border, and a faint inset highlight along the top. The top catches light and the lower edge blends into the surrounding surface. Use a theme-appropriate equivalent for primary, light, and destructive buttons. Keep the bounds and padding identical between states so rows stay aligned.
- Keep FiveM NUI HUDs and other overlays transparent wherever the game or underlying content should show through. Keep the document and app shell transparent. Apply gradients only inside visible HUD elements that use a surface.

## Animate every interactive control

- Cover every enabled button and icon button, nav link, tab, menu item, clickable card or row, form control, toggle, and disclosure across the requested UI. Give each an animated transition for the states that apply, including hover, focus, press, selection, and opening or closing. Use the shared components and tokens, then check controls styled locally so coverage extends past the hero and primary actions.
- Use a surface, border, icon, or text transition for feedback, a small press response, and opacity or transform for menus and disclosures. Fade a separate gradient layer in and out for smooth transitions between solid and gradient finishes. Apply the visual treatment to the control itself while preserving its hit area and focus outline.
- In a group, hovering another item moves the visible gradient highlight there immediately. When the pointer is over no item, clear the hover preview and restore the latest clicked or selected item if there is one. For example, with A selected, hovering B previews B, leaving restores A, and clicking B gives B the resting highlight. An unselected group returns to its idle appearance when hover ends. Give only one item the highlighted state at a time within each group.
- Drive the resting highlight from the existing route, tab, or selection state wherever one exists. In peer groups of ordinary action buttons, remember the last activated item locally for visual feedback. Keep its business behavior and semantics intact. A standalone momentary action transitions back to idle after press and hover end. Keep the hover preview separate from the real selection, so moving the pointer never changes a route, tab, field value, or focus.
- Scope hover previews to hover-capable pointers. Use normal activation for clicks, taps, and keyboard activation, and give keyboard focus its own visible indicator. During a press, retain the highlight and add brief press feedback. When pointer hover ends, clear the preview even if the item still has focus.

## Implement and check

- Reuse the project's styles, design tokens, and motion tooling. CSS transitions and keyframes cover most effects. Animate `transform` or `opacity` for entrances and layer shifts. If the gradient should move, transform or fade an isolated gradient layer inside the focal visual. Avoid animating layout properties, large filters, and background position. Use short feedback for controls (about 120–180 ms) and a coordinated entrance for a focal scene (about 300–500 ms), following the existing easing.
- Trigger decorative entrances once on load or on first visibility. Keep motion tied to interaction, state changes, or a single reveal. Under `prefers-reduced-motion: reduce`, render the settled scene, chart, and callouts immediately, and keep feedback for every control without movement. Keep content visible when scripts are unavailable. Decorative layers must leave pointer and keyboard interactions available.
- Check the result at supported desktop and mobile sizes, with keyboard focus and reduced motion. Verify each control type, a quick sweep across adjacent buttons, click then hover a different item, pointer exit, and tap without hover. Inspect text contrast over the actual artwork and gradients, the chart's data and labels, the reading order, and clipping. Use the project's existing checks and available non-interactive tooling. Use computer use only when the user asks for it.

Visualplus extends [Unslop by Damir Sokolovsky](https://heydamir.design/unslop). The Meadow and Ember examples are from Unslop, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
