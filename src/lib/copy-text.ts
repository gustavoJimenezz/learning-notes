/** Copies text and reports whether it worked. Browsers can deny or lack the clipboard. */
export async function copyText(
  text: string,
  getClipboard: () => Pick<Clipboard, 'writeText'>,
): Promise<boolean> {
  try {
    await getClipboard().writeText(text);
    return true;
  } catch {
    return false;
  }
}
