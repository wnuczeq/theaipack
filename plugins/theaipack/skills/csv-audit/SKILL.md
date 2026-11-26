---
name: csv-audit
description: "Audit a CSV or TSV for parsing, schema, uniqueness, and data-quality issues. Use before imports, joins, cleanup, migrations, or sharing a tabular extract."
license: CC-BY-4.0
---

# CSV Audit

## Establish the file contract

- Record the delimiter, headers, encoding, newline style, quote rules, and intended key fields. Use a real CSV parser so quoted delimiters and multiline values stay intact.
- Compare field counts and headers against documented expectations. Preserve leading zeroes and empty strings when the field is an identifier or the schema treats them as meaningful.
- Distinguish full-file counts from sampled observations. For large inputs, stream the file and use bounded examples so diagnostics fit the available resources.

## Profile what affects downstream use

- Count missing, duplicate, malformed, out-of-range, and unexpected category values by field. Check whether the supposed uniqueness key is a single column or a composite.
- Inspect date and numeric formats, units, whitespace, explicit null markers, and encodings before normalizing. Keep representative examples small and redact sensitive values.
- Return counts, affected fields, examples with row locations, and assumptions. If cleanup is requested, write a separate output, explain each transformation, and reconcile accepted, rejected, and total row counts.
