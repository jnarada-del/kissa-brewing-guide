export function rehypeTableWrapper() {
  return (tree) => {
    const wrapTables = (node) => {
      if (!node || !Array.isArray(node.children)) return;
      node.children = node.children.map((child) => {
        if (child.type === 'element' && child.tagName === 'table') {
          return {
            type: 'element',
            tagName: 'div',
            properties: { className: ['table-scroll-wrapper'] },
            children: [child],
          };
        }
        wrapTables(child);
        return child;
      });
    };
    wrapTables(tree);
  };
}
