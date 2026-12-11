export function rehypeTableWrapper() {
  return (tree) => {
    const wrapTables = (node) => {
      if (!node || !Array.isArray(node.children)) return;
      const nextChildren = [];
      for (const child of node.children) {
        if (child.type === 'element' && child.tagName === 'table') {
          nextChildren.push({
            type: 'element',
            tagName: 'div',
            properties: { className: ['table-scroll-wrapper'] },
            children: [child],
          });
          nextChildren.push({
            type: 'element',
            tagName: 'p',
            properties: { className: ['table-scroll-hint', 'sm:hidden'] },
            children: [{ type: 'text', value: '横にスクロールできます →' }],
          });
        } else {
          wrapTables(child);
          nextChildren.push(child);
        }
      }
      node.children = nextChildren;
    };
    wrapTables(tree);
  };
}
