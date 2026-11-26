---
name: design-tokens
description: "Extract or update design tokens from existing interface styles. Use for inconsistent colors, type, spacing, radii, motion, theme variants, or a cleanup that needs reusable semantic roles."
license: CC-BY-4.0
---

# Design Tokens

## Inventory usage

- Read the project theme, component variants, and the values applied at runtime. Sample one real screen per theme or state involved.
- Group repeated values by purpose. Assign semantic names such as surface, text, border, action, and focus only where consumers share the same reason to change.
- Keep distinct roles when they happen to use the same value today. Record the component-specific exceptions worth keeping and their purpose.

## Migrate a complete slice

- Follow the existing token mechanism, theme cascade, fallback behavior, and package boundaries. Define primitives only when they provide a useful palette or scale for the semantic roles.
- Replace usages in one coherent component group and compare the computed output in the affected themes. Verify hover, selection, disabled, focus, error, and reduced-motion values where present.
- Check the smallest viewport and any contrast-sensitive text against the actual surfaces. Leave enough context for later migrations by naming the source value and its semantic destination.
