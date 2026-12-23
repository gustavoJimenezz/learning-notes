import { defineHastPlugin, type HastNode } from 'satteri';
import { getSectionKey } from '../lib/sections';

type Children = Extract<HastNode, { type: 'root' }>['children'];

/**
 * Wraps every second-level heading of a note, with the content that follows it,
 * in a <section>. Content before the first one stays outside.
 */
export const wrapSections = defineHastPlugin({
  name: 'wrap-sections',
  after(root, context) {
    const children: Children = [];
    let section: Children | undefined;

    for (const node of root.children) {
      if (node.type === 'element' && node.tagName === 'h2') {
        section = [];
        children.push({
          type: 'element',
          tagName: 'section',
          properties: {
            'data-section': getSectionKey(context.textContent(node)),
          },
          children: section as never,
        });
      }
      (section ?? children).push(node);
    }
    if (section) context.setField(root, 'children', children);
  },
});
