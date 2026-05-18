export function needsWindowsShell(command, platform = process.platform) {
  return platform === "win32" && (!/[\\/]/u.test(command) || /\.(?:cmd|bat)$/iu.test(command));
}
