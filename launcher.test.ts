import { expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { bin } from "./package.json";

const launcher = join(import.meta.dir, bin.fs);

test("installs only fs", () => {
  expect(bin).toEqual({ fs: "bin/fs" });
});

function run(bundle: string, args: string[], input = "") {
  return spawnSync(launcher, args, {
    env: { FREESHIFTER_APP: bundle, PATH: "/usr/bin:/bin" },
    input, encoding: "utf8"
  });
}

test("passes arguments intact and leaves MCP streams and exit status to the app", () => {
  const dir = mkdtempSync(join(tmpdir(), ".launcher test-"));
  try {
    const bin = join(dir, "Contents/MacOS");
    mkdirSync(bin, { recursive: true });
    writeFileSync(join(bin, "Freeshifter"), `#!/bin/sh
printf '%s\\n' "$@" >&2
cat
exit 7
`, { mode: 0o700 });
    const path = "Jig's $(name) *.fp";
    const open = run(dir, ["open", path]);
    expect(open.stderr).toBe(`--cli\nopen\n${path}\n`);
    const message = '{"jsonrpc":"2.0","id":1,"method":"tools/list"}\n';
    const relay = run(dir, ["mcp"], message);
    expect(relay.stdout).toBe(message);
    expect(relay.stderr).toBe("--cli\nmcp\n");
    expect(relay.status).toBe(7);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a bad override fails without trying another copy or writing to stdout", () => {
  expect(run("./Freeshifter.app", ["status"]).status).toBe(64);
  const missing = run("/dev/null", ["mcp"]);
  expect(missing.status).toBe(127);
  expect(missing.stdout).toBe("");
});
