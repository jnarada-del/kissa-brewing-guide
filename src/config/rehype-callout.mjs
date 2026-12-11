const CALLOUT_TYPES = {
  '[!POINT]': {
    variant: 'point',
    label: 'ワンポイント',
    // 전구 아이콘
    paths: [
      { d: 'M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5' },
      { d: 'M9 18h6' },
      { d: 'M10 22h4' },
    ],
  },
  '[!WARN]': {
    variant: 'warn',
    label: '失敗しやすいポイント',
    // 경고 아이콘
    paths: [
      { d: 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z' },
      { d: 'M12 9v4' },
      { d: 'M12 17h.01' },
    ],
  },
  '[!NOTE]': {
    variant: 'note',
    label: '補足',
    // 정보 아이콘
    paths: [
      { d: 'M12 16v-4' },
      { d: 'M12 8h.01' },
    ],
    circle: { cx: '12', cy: '12', r: '10' },
  },
};

function findFirstTextNode(node) {
  if (!node) return null;
  if (node.type === 'text') return node;
  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      const found = findFirstTextNode(child);
      if (found) return found;
    }
  }
  return null;
}

function createIconSvg(config) {
  const children = [];
  if (config.circle) {
    children.push({
      type: 'element',
      tagName: 'circle',
      properties: config.circle,
      children: [],
    });
  }
  for (const p of config.paths) {
    children.push({
      type: 'element',
      tagName: 'path',
      properties: { d: p.d },
      children: [],
    });
  }
  return {
    type: 'element',
    tagName: 'svg',
    properties: {
      width: '14',
      height: '14',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: '1.5',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    children,
  };
}

export function rehypeCallout() {
  return (tree) => {
    const visit = (node) => {
      if (!node || !Array.isArray(node.children)) return;
      for (const child of node.children) {
        if (child.type === 'element' && child.tagName === 'blockquote') {
          const firstParagraph = child.children?.find(
            (el) => el.type === 'element' && el.tagName === 'p'
          );
          const firstText = findFirstTextNode(firstParagraph);
          if (firstText && typeof firstText.value === 'string') {
            const trimmed = firstText.value.trimStart();
            const matchedKey = Object.keys(CALLOUT_TYPES).find((key) =>
              trimmed.startsWith(key)
            );
            if (matchedKey) {
              const cfg = CALLOUT_TYPES[matchedKey];
              firstText.value = trimmed.slice(matchedKey.length).replace(/^\s+/, '');

              const existingClasses = Array.isArray(child.properties?.className)
                ? child.properties.className
                : [];
              child.properties = {
                ...child.properties,
                className: [...existingClasses, 'callout', `callout--${cfg.variant}`],
              };

              const labelSpan = {
                type: 'element',
                tagName: 'span',
                properties: { className: ['callout__label'] },
                children: [
                  createIconSvg(cfg),
                  { type: 'text', value: cfg.label },
                ],
              };

              const pIdx = child.children.indexOf(firstParagraph);
              child.children.splice(pIdx, 0, labelSpan);
              continue;
            }
          }
        }
        visit(child);
      }
    };
    visit(tree);
  };
}
