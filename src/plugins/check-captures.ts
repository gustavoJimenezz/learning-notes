import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineMdastPlugin } from 'satteri';

const isRemote = (url: string) => /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(url);

/**
 * Checks every Markdown image of a note. Missing alternative text stops the
 * build. A missing file only warns, and its alternative text is shown instead.
 */
export const checkCaptures = defineMdastPlugin({
  name: 'check-captures',
  image(node, context) {
    const { fileURL } = context;
    const note = fileURL ? fileURLToPath(fileURL) : 'unknown note';

    if (!node.alt?.trim()) {
      throw new Error(
        `[check-captures] ${note}: image without alternative text: ${node.url}`,
      );
    }
    if (!fileURL || isRemote(node.url)) return;
    if (existsSync(new URL(node.url, fileURL))) return;

    console.warn(`[check-captures] ${note}: image not found: ${node.url}`);
    return { type: 'text', value: `[Captura no disponible: ${node.alt}]` };
  },
});
