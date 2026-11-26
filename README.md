# The AI Pack

22 English-language skills for Codex and Claude Code. Rewrite a draft with Humanize, test a regression, improve an interface, or check the data behind a chart.

[Install](#install) · [Use the skills](#use-the-skills) · [Skill directory](#skill-directory) · [Previews](#preview)

![TradingHub with a blue glyph chart, graphite surfaces, and an interactive market terminal](docs/previews/tradinghub-desktop.webp)

## Install

Add the marketplace once, then install the packs you want. For an extracted copy or a local clone, run the marketplace command from this directory and replace `wnuczeq/theaipack` with `./`.

### Codex

```bash
codex plugin marketplace add wnuczeq/theaipack
codex plugin add theaipack@visualplus-skills
codex plugin add unslop-visualplus@visualplus-skills
codex plugin add impeccable@visualplus-skills
```

If you already added this marketplace, refresh it with `codex plugin marketplace upgrade visualplus-skills` before installing the new packs.

### Claude Code

```bash
claude plugin marketplace add wnuczeq/theaipack
claude plugin install theaipack@visualplus-skills
claude plugin install unslop-visualplus@visualplus-skills
claude plugin install impeccable@visualplus-skills
```

If you already added this marketplace, refresh it with `claude plugin marketplace update visualplus-skills` before installing the new packs.

## Use the skills

Open a new session in the project you want to work on. In Codex, type `$` to pick a skill or use its full name. In Claude Code, enter the slash command for the installed plugin.

| Task | Codex | Claude Code |
| --- | --- | --- |
| Rewrite the selected draft in the author's voice | `$theaipack:humanize` | `/theaipack:humanize` |
| Check a CSV for duplicate IDs and bad dates | `$theaipack:csv-audit` | `/theaipack:csv-audit` |
| Build a transparent FiveM HUD | `$theaipack:fivem-hud` | `/theaipack:fivem-hud` |
| Audit the settings panel with Impeccable | `$impeccable:impeccable audit` | `/impeccable:impeccable audit` |

Follow the command with a file, selected text, or a brief. For Humanize, try a brief such as “Rewrite the selected draft for a teammate. Keep the dates and technical terms.”

Use `$unslop-visualplus:unslop $unslop-visualplus:visualplus` in Codex to clean up a UI and then add gradients and motion. In an interactive Claude Code session, invoke `/unslop-visualplus:visualplus` with your brief. Visualplus picks up the bundled Unslop guide when the UI needs a base pass.

Impeccable follows the requested subcommand, including `audit`, `critique`, `polish`, `layout`, and `animate`. When a local engine is needed, its launcher fetches the pinned upstream version and verifies the download. [Impeccable command reference](plugins/impeccable/codex/skills/impeccable/SKILL.md#commands)

### Project shortcuts

To use `/humanize` in Claude Code, copy the `humanize` directory into your project's `.claude/skills/humanize` and start a new session. [Humanize skill files](plugins/theaipack/skills/humanize)

To use the original `$unslop $Visualplus` spelling in Codex, run the project installer with Python 3.10 or newer and point it at your project.

```bash
python install-codex.py --project "/path/to/your-project"
```

## Skill directory

### Writing and planning

| Skill | Use it to |
| --- | --- |
| [`humanize`](plugins/theaipack/skills/humanize/SKILL.md) | Make supplied writing sound natural and intentional |
| [`ui-copy`](plugins/theaipack/skills/ui-copy/SKILL.md) | Write clear labels, errors, empty states, and actions |
| [`release-notes`](plugins/theaipack/skills/release-notes/SKILL.md) | Turn verified changes into user-facing release notes |
| [`setup-guide`](plugins/theaipack/skills/setup-guide/SKILL.md) | Write setup steps from working project entry points |
| [`spec-to-tasks`](plugins/theaipack/skills/spec-to-tasks/SKILL.md) | Turn rough feature notes into verifiable tasks |
| [`prompt-eval`](plugins/theaipack/skills/prompt-eval/SKILL.md) | Build targeted evaluations for a prompt or agent |

### Engineering

| Skill | Use it to |
| --- | --- |
| [`bug-repro`](plugins/theaipack/skills/bug-repro/SKILL.md) | Find the smallest case for an application regression |
| [`regression-test`](plugins/theaipack/skills/regression-test/SKILL.md) | Add a focused test that fails for the original bug |
| [`safe-refactor`](plugins/theaipack/skills/safe-refactor/SKILL.md) | Refactor code while preserving observable behavior |
| [`dependency-upgrade`](plugins/theaipack/skills/dependency-upgrade/SKILL.md) | Upgrade a dependency with a scoped lockfile diff |
| [`api-contract-review`](plugins/theaipack/skills/api-contract-review/SKILL.md) | Review compatibility across an API or schema change |
| [`frontend-performance`](plugins/theaipack/skills/frontend-performance/SKILL.md) | Measure and fix a specific frontend bottleneck |

### UI and game overlays

| Skill | Use it to |
| --- | --- |
| [`keyboard-qa`](plugins/theaipack/skills/keyboard-qa/SKILL.md) | Check keyboard paths, focus, and widget behavior |
| [`design-tokens`](plugins/theaipack/skills/design-tokens/SKILL.md) | Extract semantic design tokens from real components |
| [`localization-ready`](plugins/theaipack/skills/localization-ready/SKILL.md) | Prepare UI strings, dates, and layouts for locales |
| [`fivem-hud`](plugins/theaipack/skills/fivem-hud/SKILL.md) | Build transparent FiveM NUI HUDs with a clean bridge |

### Data and visualization

| Skill | Use it to |
| --- | --- |
| [`chart-review`](plugins/theaipack/skills/chart-review/SKILL.md) | Check visualizations against the data they represent |
| [`csv-audit`](plugins/theaipack/skills/csv-audit/SKILL.md) | Profile CSV structure, values, and data-quality risks |
| [`sql-query-review`](plugins/theaipack/skills/sql-query-review/SKILL.md) | Validate SQL grain, joins, filters, and query plans |

### Design packs

| Skill | Use it to |
| --- | --- |
| [`unslop`](plugins/unslop-visualplus/skills/unslop/SKILL.md) | Refine the spacing, typography, hierarchy, and visual direction of an interface |
| [`visualplus`](plugins/unslop-visualplus/skills/visualplus/SKILL.md) | Add layered gradients, interaction motion, and hover and selection states |
| [`impeccable`](plugins/impeccable/UPSTREAM.md) | Use Paul Bakaus's design playbooks for new UI work, critique, audits, and refinement |

## Preview

### Humanize

![Before and after example rewriting a sync notification in natural language](docs/previews/humanize-preview.webp)

### Impeccable

![Design audit example for keyboard controls in the desktop and mobile TradingHub tabs](docs/previews/impeccable-preview.webp)

### TradingHub

Open `docs/demo/index.html` from a local clone or extracted copy to try the offline TradingHub demo. In the sidebar, hover over a peer tab to preview its highlight, move the pointer away to restore the selected tab, then click a tab to change the selection.

![Sidebar animation showing a hover preview, pointer exit, and a new selection](docs/previews/interaction.gif)

[Demo source](docs/demo/index.html) · [Mobile preview](docs/previews/tradinghub-mobile.webp)

## Attribution

The AI Pack skills and the Unslop + Visualplus bundle use CC BY 4.0. Damir Sokolovsky created Unslop. [License](LICENSE) · [Unslop attribution](plugins/unslop-visualplus/NOTICE.md)

Impeccable 4.11.1 is by Paul Bakaus and uses Apache 2.0. The demo fonts include their own licenses. [Impeccable source and notices](plugins/impeccable/UPSTREAM.md)
