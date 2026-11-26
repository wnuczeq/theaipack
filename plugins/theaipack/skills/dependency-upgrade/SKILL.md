---
name: dependency-upgrade
description: "Upgrade a named dependency or supported dependency family in an existing project. Use for version bumps, framework migrations, and lockfile updates that need compatibility checks."
license: CC-BY-4.0
---

# Dependency Upgrade

## Read the installed state

- Identify the real package manager from the checked-in lockfile and project commands. Read workspace overrides, runtime constraints, peer requirements, and the current resolved version.
- Use the package's release notes and migration guide for the target version. Identify changes relevant to imported APIs, supported platforms, configuration, or the build chain.
- Select the target the user requested. When a target is unspecified, choose one compatible with the project's runtime and explain the version range it changes.

## Update and validate

- Use the project's package manager to update the manifest and lockfile together. Review transitive changes and peer warnings before mixing in a wider upgrade.
- Check the highest-risk entry points with a real build, type check, or focused tests. Include generated clients or build plugins only when the dependency touches them.
- Keep migrations scoped to the changed dependency and favor project-native config conventions. For a major upgrade, record code and configuration changes the next maintainer will need to understand.

Report old and new resolved versions, validation commands, and outstanding compatibility risks with concrete evidence.
