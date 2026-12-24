# @freeshifter/cli

Use `fs` to control [Freeshifter for Mac](https://freeshifter.com/) from your terminal or a local MCP client. The app runs every command. This package just locates the app and passes it your arguments.

**Requires Freeshifter for Mac**, installed separately. [Check Mac release availability](https://freeshifter.com/#download) before installing. The npm package works only with a copy of the app that supports `--cli`.

## Get started

If you already set up `fs` in Freeshifter, run `fs help`. You can skip npm.

To try the CLI without installing a global command, run

```sh
npx @freeshifter/cli status
```

To install `fs` with npm, first run `command -v fs`. If it prints a path, check which tool owns it before installing. If the name is free, run

```sh
npm install --global @freeshifter/cli
fs help
```

The package installs only `fs`. Choose either the in-app installer or npm.

For agent setup, see [AGENTS.md](https://github.com/KingdomSoftwareLLC/freeshifter-cli/blob/main/AGENTS.md).

## Commands

| Command | What happens |
| --- | --- |
| `fs open` | Launch Freeshifter or bring it forward. |
| `fs open "Bookbinding jig.fp"` | Ask the app to open a local project. Review the request in Freeshifter. |
| `fs status` | Report whether this copy of the app is running. Both running and stopped are successful checks. |
| `fs close` | Ask the app to quit. Check the app for unsaved work. |
| `fs mcp` | Connect an MCP client over standard input and output. |
| `fs help` | Show the installed app’s command reference. |

## App location

The launcher looks in `/Applications` first, then `~/Applications`. For a different location or a specific copy, set the absolute path to the app bundle.

```sh
FREESHIFTER_APP="/Volumes/Tools/Freeshifter.app" fs status
```

## Local MCP access

Open Freeshifter, go to **Settings → External agent** and enable MCP only for clients you trust. Keep the app open. For a local client that supports stdio, use the full path printed by `command -v fs` as the command and `["mcp"]` as the arguments.

While access is enabled, local clients running as your Mac user can connect. Your client may send drawing data to its model provider. Review proposed edits in Freeshifter. Turn off access in Settings when you’re done.

The [public documentation server](https://freeshifter.com/developers) answers questions about Freeshifter independently of your Mac and cannot read your projects.

## License

The launcher is [MIT licensed](LICENSE). Freeshifter for Mac is distributed separately under its own terms.
