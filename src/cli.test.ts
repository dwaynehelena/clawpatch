import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { packageVersion, parseArgs } from "./cli.js";
import { ClawpatchError } from "./errors.js";

const require = createRequire(import.meta.url);

describe("cli arguments", () => {
  it("parses default command with global json flag", () => {
    expect(parseArgs(["--json"])).toMatchObject({
      command: "status",
      flags: {},
      global: { json: true },
      help: false,
      version: false,
    });
  });

  it("parses command flags separately from global flags", () => {
    expect(parseArgs(["--json", "show", "--finding", "abc"])).toMatchObject({
      command: "show",
      flags: { finding: "abc" },
      global: { json: true },
    });
  });

  it("rejects missing required command flags", () => {
    expect(() => parseArgs(["show"])).toThrow(
      new ClawpatchError("missing --finding", 2, "invalid-usage"),
    );
  });

  it("rejects unsupported flags for a command", () => {
    expect(() => parseArgs(["status", "--feature", "x"])).toThrow(
      new ClawpatchError("unsupported flag for status: --feature", 2, "invalid-usage"),
    );
  });

  it("returns early for help and version flags", () => {
    expect(parseArgs(["show", "--help"])).toMatchObject({
      command: "show",
      help: true,
      version: false,
    });
    expect(parseArgs(["--version"])).toMatchObject({
      command: "",
      help: false,
      version: true,
    });
  });

  it("reads the package version from package.json", () => {
    const pkg = JSON.parse(readFileSync(require.resolve("../package.json"), "utf8")) as {
      version: string;
    };

    expect(packageVersion()).toBe(pkg.version);
  });
});
