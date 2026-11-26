---
name: chart-review
description: "Review a chart or dashboard widget for truthful data encoding, readable labels, and sound handling of gaps. Use for comparison, trend, percentage, and time-based visualizations."
license: CC-BY-4.0
---

# Chart Review

## Trace data to marks

- Find the exact data source or query, unit, grain, grouping, filter, and aggregation. Recompute one visible point or bar by hand from input rows.
- Check date boundaries, time zone, null versus zero, incomplete periods, sampling, and the denominator for rates or shares. Preserve explicit gaps where continuity would misstate missing measurements.
- Match the mark to the task. Use a shared baseline for comparing bar lengths, consistent domains when comparing panels, and visibly labeled units when a different axis or logarithmic scale is appropriate.

## Make interpretation possible

- Put series distinctions in labels, shape, or line style as well as color. Keep legend, axis, tooltip, and accessible descriptions consistent with the same data and rounding rules.
- Verify empty, partial, and outlier cases and a representative narrow view. Confirm that toggles and filters update the title, values, and scales coherently.
- Report the most consequential interpretation issue first, with one concrete data example. If edits are in scope, include the corrected chart and the check that confirms its values.
