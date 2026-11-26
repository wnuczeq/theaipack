---
name: api-contract-review
description: "Review a proposed API, event, or serialized schema change for compatibility. Use for endpoint diffs, SDK changes, versioned JSON, webhook payloads, pagination, and public request or response models."
license: CC-BY-4.0
---

# API Contract Review

## Establish who depends on the contract

- Identify the public entry points and version boundary. Compare current and proposed schemas, handlers, SDK types, examples, and available consumer code.
- Walk representative old requests into the new implementation and new responses into known old consumers. Check omitted fields, null values, empty arrays, defaults, unknown enum members, and additive fields against actual decoders.
- Check observable semantics alongside types. Include status codes, error body shape, idempotency keys, pagination stability, timestamp and numeric units, and event ordering when those are supported contracts.

## Find a transition that fits the consumers

- Identify the smallest old input or use pattern the change affects. Distinguish deployed behavior from intended documentation when they disagree.
- Prefer an additive field, adapter, tolerant read, or version transition when it preserves old callers. Account for old and new clients coexisting during rollout.
- Cite the changed lines and the consumer or test that demonstrates the consequence. Use a local contract check when it settles an ambiguity.

Return actionable compatibility findings and any migration requirement supported by the evidence. Apply a fix only when editing is part of the request.
