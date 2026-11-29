import { defineConfig } from 'astro/config';
import { site } from './src/site.config.ts';

/**
 * Wide tables (the tables of a standard) scroll inside a focusable, named region instead of
 * pushing the page sideways on a phone. Written by hand: one small visitor, no dependency.
 */
function scrollableTables() {
  const visit = (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      visit(child);
      if (child.type === 'element' && child.tagName === 'table') {
        return {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-scroll'], role: 'region', tabIndex: 0, ariaLabel: site.strings.tableLabel },
          children: [child],
        };
      }
      return child;
    });
  };
  return (tree) => visit(tree);
}

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  markdown: { rehypePlugins: [scrollableTables], smartypants: false },
  devToolbar: { enabled: false },
});
