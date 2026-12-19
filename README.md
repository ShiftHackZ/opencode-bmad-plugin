# BMAD Method for OpenCode

Use BMAD Method in any OpenCode project without installing `_bmad` in each
repository. The plugin ships twelve skills with their reference files. Code
changes go in the repository you have open.

## Quick install

For [OpenCode Desktop 2.6.4](https://opencode.ai/docs/), install the Rune version from [npm](https://www.npmjs.com/package/@morozinc/opencode-bmad-plugin):

```sh
opencode plugin add @morozinc/opencode-bmad-plugin@0.2.0
```

Enable **BMAD Method** when Desktop prompts. It requests `server-rpc` to
read and change storage through the BMAD server plugin.

## Build from source

Requires OpenCode 2.6.4 and Node 22.20+. Desktop loads the Rune source in
`gui/` directly. The build checks it against the desktop API.

```sh
npm ci
npm run check
npm run build
```

Add the plugin directory to `plugins` in your **global** `~/.config/opencode/opencode.jsonc`, preserving other entries:

```jsonc
{
  "plugins": ["/absolute/path/to/opencode-bmad-plugin"],
}
```

## Usage

Ask OpenCode to use a BMAD workflow or call a skill by name. Start with
`bmad-help` if you’re unsure which skill fits. The workflows run on request.

- Planning: `bmad-product-brief`, `bmad-prd`, `bmad-create-architecture`,
  `bmad-create-epics-and-stories`, `bmad-sprint-planning`.
- Development: `bmad-create-story`, `bmad-dev-story`, `bmad-quick-dev`,
  `bmad-code-review`.
- Documentation: `bmad-document-project`, `bmad-generate-project-context`.

### Artifact storage

Open **Settings > BMAD Method** or run **Open BMAD Settings** from the command
palette. By default, BMAD saves Markdown to `_bmad-output/` in the active
repository.

![BMAD Method settings with Repository Markdown and TencentDB storage options](docs/screenshots/artifact-storage.png)

If [TencentDB Memory](https://github.com/ShiftHackZ/opencode-tencentdb-plugin) is active, you can
save artifacts in its project scope instead. BMAD uses the `tdai_scenario_*`
document tools and the `bmad_prefix` returned by `tdai_context`. Switching
storage leaves existing artifacts where they are. If TencentDB is selected and
goes offline, writes stop until it comes back or you switch storage.

## Source and license

The skills are adapted from BMAD Method by BMad Code, LLC. The original
methodology is in the reference files. This plugin adapts the artifact storage
instructions for OpenCode. See [NOTICE.md](NOTICE.md) and [LICENSE](LICENSE).
BMad trademarks remain with BMad Code, LLC.

Developed by [Moroz Inc.](https://moroz.cc).

This project is not affiliated with OpenCode or Anomaly.
