# Unslop + Visualplus

Two English-language design skills for Codex and Claude Code. Unslop refines an existing interface. Visualplus follows with layered gradients, motion, and responsive control states.

![TradingHub preview with a blue glyph chart, graphite surfaces, and a working market terminal](docs/previews/tradinghub-desktop.webp)

[Install](#install) · [Tutorial](#tutorial) · [Preview](#preview) · [Publish on GitHub](#publish-on-github)

## Install

Use the commands for your client. To install from an extracted ZIP or a local clone, run the same commands from the folder containing this README and replace `wnuczeq/theaipack` with `./`.

### Codex

```sh
codex plugin marketplace add wnuczeq/theaipack
codex plugin add unslop-visualplus@visualplus-skills
```

Open a new Codex chat in the project you want to work on. Type `$` and select the skills under **Unslop + Visualplus**, or use their full names in the prompt.

```text
$unslop-visualplus:unslop $unslop-visualplus:visualplus Polish this dashboard. Keep the brand, content, and navigation. Add a soft charcoal backdrop and animate hover, press, and selection on each control. Go ahead and apply the edits.
```

### Claude Code

```sh
claude plugin marketplace add wnuczeq/theaipack
claude plugin install unslop-visualplus@visualplus-skills
```

Start a new Claude Code session in your project. In an interactive terminal, you can invoke both skills in the same message.

```text
/unslop-visualplus:unslop /unslop-visualplus:visualplus Polish this dashboard. Add layered gradients and animate every interactive control. Go ahead and apply the edits.
```

You can also start with `/unslop-visualplus:visualplus`. It loads the bundled Unslop guide when a base pass is needed.

### Use `$unslop $Visualplus` in Codex

The optional local installer provides the original uppercase shortcut in one project. Run it from this repository with Python 3.10 or later, replacing the path with your target project directory. Use `python3` if that is the Python command on your system.

```sh
python install-codex.py --project "/path/to/your-project"
```

The installer copies both skills into the target project's `.agents/skills/`. Open that project in Codex, then type `$unslop $Visualplus` followed by your brief.

## Tutorial

1. Open the project that contains the UI. Point the agent to the page or components and provide a screenshot if you have one.
2. Invoke **Unslop** for spacing, typography, hierarchy, and cleanup. Add **Visualplus** for layered lighting and motion across controls.
3. Tell the agent which brand, interactions, and content to preserve, then ask it to apply the edits. If you already ran Unslop, ask Visualplus to build on that pass.
4. Check a control group. Hovering a peer previews its highlight. Moving away restores the selected item. Clicking a peer gives it the resting highlight. Try the same group with the keyboard and on a touch screen.

For a FiveM HUD, describe the visible HUD elements and ask to keep the NUI page and app shell transparent. Gradients belong inside HUD elements with a visible surface.

## Preview

Clone or extract this repository and open `docs/demo/index.html` from disk. The TradingHub demo runs offline. Try **Chart**, **Markets**, **Watchlist**, and **Alerts** in the terminal sidebar. The chart ranges, watchlist, and session-only price alerts work with sample data.

![TradingHub sidebar showing how hover temporarily moves the gradient highlight and click changes the resting selection](docs/previews/interaction.gif)

[Demo source](docs/demo/index.html) · [Mobile preview](docs/previews/tradinghub-mobile.webp)

## Publish on GitHub

Create an empty GitHub repository. In the extracted folder that contains this README, run the following commands with your repository slug. Git will include both hidden marketplace directories.

```sh
git init -b main
git add .
git commit -m "Add Unslop and Visualplus skills"
git remote add origin https://github.com/OWNER/REPO.git
git push -u origin main
```

## Attribution

Unslop was created by Damir Sokolovsky. The bundled skills use the Creative Commons Attribution 4.0 International license. The demo fonts include their own license files. [Original Unslop project](https://heydamir.design/unslop) · [Bundled attribution](plugins/unslop-visualplus/NOTICE.md) · [CC BY 4.0](LICENSE)
