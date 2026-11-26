# Impeccable

Impeccable is a frontend design skill by Paul Bakaus. This bundle uses the official [Impeccable 4.11.1 release](https://github.com/pbakaus/impeccable/releases/tag/skill-v4.11.1) at commit `2fc5e1459efbbf06d92c7306517c286bf12490cf`.

- [Codex skill](codex/skills/impeccable/SKILL.md) comes from the release's `.agents/skills/impeccable` folder. The Codex picker prompt identifies the installed plugin skill by its qualified name.
- [Claude Code skill](claude/skills/impeccable/SKILL.md) and its agent definitions come from the release's Claude plugin. Use the skill's `hooks` command to configure project hooks when needed.
- Impeccable includes its playbooks and launcher. If a compatible engine is needed, the launcher fetches its pinned upstream version and verifies the download against the bundled checksums.

[Upstream project](https://github.com/pbakaus/impeccable) · [Apache 2.0 license](codex/LICENSE) · [Upstream notices](codex/NOTICE.md)
