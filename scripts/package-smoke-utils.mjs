export function needsWindowsShell(command, platform = process.platform) {
  return platform === "win32" && (!/[\\/]/u.test(command) || /\.(?:cmd|bat)$/iu.test(command));
}

export function packageInstallArgs({ npmCache }) {
  return ["install", "--omit=dev", "--ignore-scripts", "--cache", npmCache];
}

export function packageOfflineCiArgs({ npmCache }) {
  return ["ci", "--omit=dev", "--ignore-scripts", "--offline", "--cache", npmCache];
}
