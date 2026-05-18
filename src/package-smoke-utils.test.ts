import { describe, expect, it } from "vitest";

// @ts-expect-error scripts are plain ESM files outside the TypeScript project.
import { needsWindowsShell } from "../scripts/package-smoke-utils.mjs";

describe("needsWindowsShell", () => {
  it("uses a shell for bare Windows command names", () => {
    expect(needsWindowsShell("npm", "win32")).toBe(true);
  });

  it("does not use a shell for absolute executable paths", () => {
    expect(needsWindowsShell("C:\\Users\\Name With Space\\node.exe", "win32")).toBe(false);
    expect(needsWindowsShell("/usr/local/bin/node", "win32")).toBe(false);
  });

  it("uses a shell for Windows command launchers", () => {
    expect(needsWindowsShell("C:\\Users\\Name With Space\\clawpatch.cmd", "win32")).toBe(true);
    expect(needsWindowsShell("C:\\tools\\script.bat", "win32")).toBe(true);
  });

  it("does not use a shell on non-Windows platforms", () => {
    expect(needsWindowsShell("npm", "darwin")).toBe(false);
    expect(needsWindowsShell("clawpatch.cmd", "linux")).toBe(false);
  });
});
