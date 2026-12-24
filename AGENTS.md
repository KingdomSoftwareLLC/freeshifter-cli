# Working with Freeshifter for Mac

`fs` runs the commands built into [Freeshifter for Mac](https://freeshifter.com/#download). The [npm package](https://www.npmjs.com/package/@freeshifter/cli) supplies the launcher. The app is installed separately.

## Check the command

1. Run `command -v fs` and confirm the path belongs to Freeshifter. If it belongs to another tool, leave it in place. If Freeshifter already installed `fs`, skip npm.
2. Run `fs help` to see what the installed app supports. Run `fs status` to check whether that copy is running. Read the output because both running and stopped return success.
3. For an app outside the standard Applications folders, set `FREESHIFTER_APP` to its absolute bundle path when using the npm launcher. See the [setup guide](README.md#app-location).

## Work with the owner

- Use `fs open` to bring the app forward. When the owner asks to open a specific project, quote the path as in `fs open "Bookbinding jig.fp"`. The owner reviews the request in the app.
- For a local MCP client, use the verified absolute path to `fs` as the command and `["mcp"]` as the arguments. The app must be running with MCP enabled in **Settings → External agent**. Start with `tools/list` to check the connection without reading a drawing.
- Keep project details local unless the owner authorizes sharing them. Leave **Apply** to the owner. Report what a simulation tested and what still needs a physical check.
- Use `fs close` only when the owner asks to quit. Leave unsaved work for them to review.

For public information, use the [documentation server](https://freeshifter.com/developers). Keep project files and personal details out of public searches.

## Change the launcher

Keep `bin/fs` as the only executable. Forward arguments to the app with `--cli` and preserve standard input, output, errors and exit status. Keep command behavior in the Mac app. Run `bun test` from the repository root. The tests use a temporary fixture and work without an installed app.
