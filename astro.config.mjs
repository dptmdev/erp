// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

/**
 * Wrap every <table> in <div class="table-wrap"> so wide tables scroll inside
 * their own box on mobile instead of forcing the whole page to scroll sideways.
 * Dependency-free rehype plugin (manual tree walk).
 */
function rehypeWrapTables() {
  return (tree) => {
    const walk = (node) => {
      if (!node.children) return;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (child.type === 'element' && child.tagName === 'table') {
          node.children[i] = {
            type: 'element',
            tagName: 'div',
            properties: { className: ['table-wrap'] },
            children: [child],
          };
        } else {
          walk(child);
        }
      }
    };
    walk(tree);
  };
}

// https://astro.build/config
export default defineConfig({
  integrations: [mdx()],
  markdown: {
    rehypePlugins: [rehypeWrapTables],
  },
  build: {
    // Emit /modules/foo/index.html so URLs work cleanly on any static host.
    format: 'directory',
  },
});
