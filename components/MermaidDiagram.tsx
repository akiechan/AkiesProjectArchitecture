'use client';

import { useEffect, useState } from 'react';

let mermaidPromise: Promise<typeof import('mermaid')> | null = null;

function getMermaid() {
  if (!mermaidPromise) {
    mermaidPromise = import('mermaid').then((m) => {
      m.default.initialize({
        startOnLoad: false,
        theme: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'default',
        flowchart: { curve: 'basis', padding: 15, nodeSpacing: 30, rankSpacing: 40 },
      });
      return m;
    });
  }
  return mermaidPromise;
}

let counter = 0;

export default function MermaidDiagram({ chart, label }: { chart: string; label?: string }) {
  const [svg, setSvg] = useState('');

  useEffect(() => {
    const id = `mermaid-${counter++}`;
    getMermaid().then((m) => {
      m.default.render(id, chart).then(({ svg }) => {
        setSvg(svg);
      });
    });
  }, [chart]);

  return (
    <div className="mermaid-wrap">
      {label && <div className="mermaid-label">{label}</div>}
      <div dangerouslySetInnerHTML={{ __html: svg }} />
    </div>
  );
}
