export function unsupportedNodeMessage(
  napiVersion?: string,
  nodeVersion?: string
): string | null {
  const napi = Number(napiVersion ?? process.versions.napi);
  if (Number.isFinite(napi) && napi >= 10) {
    return null;
  }
  const running = nodeVersion ?? process.version;
  return `Elen needs Node.js 22.14 or newer. You are running ${running}. Install a current Node.js release from https://nodejs.org and start Elen again.`;
}

export function assertSupportedNode(): void {
  const message = unsupportedNodeMessage();
  if (message) {
    throw new Error(message);
  }
}
