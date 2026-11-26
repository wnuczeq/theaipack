---
name: sql-query-review
description: "Review an analytics or application SQL query for correctness and performance. Use for duplicates, missing rows, skewed aggregates, date boundaries, pagination, or expensive query plans."
license: CC-BY-4.0
---

# SQL Query Review

## Define what a row means

- Identify the dialect, intended output grain, key uniqueness, filter boundaries, and expected total or row count. Follow real schema constraints and available fixtures.
- Trace join cardinality and filter placement. Check whether unmatched rows survive, whether many-to-many joins multiply facts, and how nulls affect comparisons, grouping, and distinct values.
- Verify one small case by counting matched and unmatched rows before aggregation. Include repeated keys, missing records, and date boundaries when they affect the result.

## Inspect the real cost

- Use an authorized read-only plan or the project's dev data when available. Compare plan estimates with observed row counts only when both are available.
- Prefer a correction that follows the intended grain, such as pre-aggregating a many-side table, using an existence check, or expressing a half-open date range. Make any index proposal depend on the actual plan and workload.
- Return prioritized findings with the affected query fragment, a concrete sample, and the observable result. Include a revised query and verification only when editing is in scope.
