---
name: setup-guide
description: "Write or improve a setup guide for running an existing project locally. Use when a README is incomplete, platform-specific, or out of sync with the real entry points."
license: CC-BY-4.0
---

# Setup Guide

## Find the shortest working path

- Read package manifests, lockfiles, development scripts, sample environment files, and tests. Identify the runtime, package manager, and services the normal entry point uses.
- Separate defaults from platform-specific requirements by checking what the project actually detects. Use safe example values for required configuration variables.
- Follow the steps in a fresh or clean development environment when available. Record the exact worked command, working directory, expected output, and prerequisite for each dependency.

## Write for the next person

- Give the reader the shortest path to see a working result, then explain the normal checks and how to restart or reset local state.
- Include targeted fixes for errors you reproduced or can trace to code. Make it clear how to tell whether a step succeeded.
- Prefer repository-relative paths in the guide. Review commands against the current branch and flag platform steps you could inspect but could not run.
