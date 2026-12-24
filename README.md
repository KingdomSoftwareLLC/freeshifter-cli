# @freeshifter/cli

Run the built-in [Freeshifter for Mac](https://freeshifter.com/) commands from your terminal. This package finds the installed app and passes your arguments directly to its command line.

**Requires Freeshifter for Mac**, installed separately. [Check Mac release availability](https://freeshifter.com/#download) before installing. The npm package works only with a copy of the app that supports `--cli`.

## Get started

Try a command without a global install.

```sh
npx @freeshifter/cli status
```

For regular use, install the launcher once.

```sh
npm install --global @freeshifter/cli
freeshifter help
```

If you already installed `freeshifter` through the Mac app, you have the same commands. You can skip npm. The npm launcher installs only the `freeshifter` command.

## Commands

| Command | What happens |
| --- | --- |
| `freeshifter open` | Launch Freeshifter or bring it forward. |
| `freeshifter open "Bookbinding jig.fp"` | Ask the app to open a local project. Review the request in Freeshifter. |
| `freeshifter status` | Report whether this copy of the app is running. Both running and stopped are successful checks. |
| `freeshifter close` | Ask the app to quit. Check the app for unsaved work. |
| `freeshifter mcp` | Connect an MCP client over standard input and output. |
| `freeshifter help` | Show the installed app’s command reference. |

## App location

The launcher looks in `/Applications` first, then `~/Applications`. For a different location or a specific copy, set the absolute path to the app bundle.

```sh
FREESHIFTER_APP="/Volumes/Tools/Freeshifter.app" freeshifter status
```

## Local MCP access

Open Freeshifter, go to **Settings → External agent** and enable MCP only for clients you trust. Keep the app open. For a local client that supports stdio, use the full path printed by `command -v freeshifter` as the command and `["mcp"]` as the arguments.

While access is enabled, local clients running as your Mac user can connect. Your client may send drawing data to its model provider. Review proposed edits in Freeshifter. Turn off access in Settings when you’re done.

The [public documentation server](https://freeshifter.com/developers) answers questions about Freeshifter independently of your Mac and cannot read your projects.

## License

The launcher is [MIT licensed](LICENSE). Freeshifter for Mac is distributed separately under its own terms.
