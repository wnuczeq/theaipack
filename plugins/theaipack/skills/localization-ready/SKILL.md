---
name: localization-ready
description: "Make an interface or feature ready for localization and verify existing locale behavior. Use for string extraction, plural rules, localized dates and money, language direction, and translation-length layout issues."
license: CC-BY-4.0
---

# Localization Ready

## Find the localization boundary

- Read the existing locale loader, translation files, fallback policy, and formatter helpers. Inventory the visible strings, validation messages, titles, and accessibility labels in the requested flow.
- Store full messages in the catalog and use named placeholders for values. Give translators enough context to choose grammar and meaning. Use the locale's plural rules for count-dependent messages.
- Keep stable identifiers and transport values independent of translations. Format dates, numbers, currencies, units, and lists at the presentation boundary with the selected locale and relevant time zone.

## Verify the flow in context

- Try the source language, a longer translation, and a missing-key fallback. Check line wrapping, text truncation, controls with dynamic values, and announcements.
- When the project supports RTL, use direction-aware layout properties and verify icons, navigation, mixed-direction inline values, and reading order.
- Deliver the catalog changes and a concise list of strings that still need actual translation or review. Preserve the language and meaning of supplied translations.
