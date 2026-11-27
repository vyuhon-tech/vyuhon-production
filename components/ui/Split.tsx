import type { ReactNode } from 'react';

/**
 * Word-by-word rising headline. Pass lines as an array; each item may be a
 * string or { text, className } to style a phrase (e.g. spectrum gradient).
 */
type Part = string | { text: string; className?: string };

interface Props {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  lines: Part[][];
  className?: string;
  delay?: number;
}

export default function Split({ as: Tag = 'h2', lines, className = '', delay = 0 }: Props) {
  let i = 0;
  const label = lines.map(l => l.map(p => (typeof p === 'string' ? p : p.text)).join(' ')).join(' ');
  return (
    <Tag className={`split ${className}`} aria-label={label} style={{ ['--d' as string]: `${delay}s` }}>
      {lines.map((line, li) => {
        const nodes: ReactNode[] = [];
        line.forEach((part, pi) => {
          const text = typeof part === 'string' ? part : part.text;
          const cls = typeof part === 'string' ? undefined : part.className;
          text.split(' ').filter(Boolean).forEach((word, wi) => {
            const idx = i++;
            nodes.push(
              <span className="w" key={`${li}-${pi}-${wi}`} aria-hidden="true">
                <span className={cls} style={{ ['--i' as string]: idx }}>{word}</span>
              </span>,
              ' ',
            );
          });
        });
        return (
          <span key={li} style={{ display: 'block' }}>
            {nodes}
          </span>
        );
      })}
    </Tag>
  );
}
