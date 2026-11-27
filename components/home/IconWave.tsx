import Link from 'next/link';
import { ICONS } from '@/lib/icons';

/**
 * A row of circular icons that floats in a travelling wave — each circle bobs
 * a beat after its neighbour, so the whole ribbon seems to drift. Discipline
 * icons link to their service; capability icons link to the AI Platform.
 * Pure CSS motion (see .wave-* in globals.css); hover lifts a circle and shows its name.
 */

const EXTRA = {
  agent: 'M12 7.5V4.5M9.5 4.5h5M5.5 8h13v9.5a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2zM9.5 12.6h.01M14.5 12.6h.01M10 16h4',
  search: 'M17.5 10.5a6.5 6.5 0 1 1-13 0a6.5 6.5 0 1 1 13 0M20 20l-4.6-4.6',
  data: 'M4.5 6.5c0-1.7 3.4-3 7.5-3s7.5 1.3 7.5 3-3.4 3-7.5 3-7.5-1.3-7.5-3zM4.5 6.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3',
  cloud: 'M7.5 18.5a4 4 0 0 1-.7-7.9A5.8 5.8 0 0 1 18 9.6a4.5 4.5 0 0 1-.6 8.9z',
  shield: 'M12 3.5l7 2.8v5c0 4.3-2.9 7.6-7 9.2-4.1-1.6-7-4.9-7-9.2v-5zM9.2 12l2 2 3.8-3.9',
  chart: 'M4 20.5h16M6.5 17V11M11 17V6M15.5 17v-4.5M20 17V8.5',
  chat: 'M4.5 5.5h15v10.5H10l-5.5 4z M8.5 10h7M8.5 13h4',
  mobile: 'M7.5 2.5h9a1 1 0 0 1 1 1v17a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1zM11 18.5h2',
  gear: 'M15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8',
  rocket: 'M14.5 4.5c2.5-1 4.4-1 5-.5.5.6.5 2.5-.5 5-1.2 2.9-4 5.8-7 7.5l-4.5-4.5c1.7-3 4.6-5.8 7-7.5zM9 13l-3.5.5L4 15.5l4 .5M11 15l-.5 3.5L8.5 20l-.5-4M15.5 8.5h.01',
} as const;

const PATHS: Record<string, string> = { ...ICONS, ...EXTRA };

const ITEMS: { icon: keyof typeof PATHS; label: string; href: string; filled?: boolean }[] = [
  { icon: 'chat', label: 'LLM integration', href: '/ai-platform#capabilities' },
  { icon: 'target', label: 'Strategy & Advisory', href: '/services#discipline-01' },
  { icon: 'search', label: 'RAG & retrieval', href: '/ai-platform#capabilities' },
  { icon: 'bulb', label: 'Product & Innovation', href: '/services#discipline-02' },
  { icon: 'data', label: 'Data platforms', href: '/ai-platform#capabilities' },
  { icon: 'cursor', label: 'Experience Design', href: '/services#discipline-03' },
  { icon: 'agent', label: 'AI agents', href: '/ai-platform#capabilities' },
  { icon: 'sparkle', label: 'AI & Data', href: '/services#discipline-04', filled: true },
  { icon: 'chart', label: 'AI analytics', href: '/ai-platform#capabilities' },
  { icon: 'code', label: 'Engineering', href: '/services#discipline-05' },
  { icon: 'cloud', label: 'Cloud & DevOps', href: '/services#discipline-05' },
  { icon: 'nodes', label: 'Enterprise Implementation', href: '/services#discipline-06' },
  { icon: 'shield', label: 'AI governance', href: '/ai-platform#capabilities' },
  { icon: 'infinity', label: 'Managed Services', href: '/services#discipline-07' },
  { icon: 'gear', label: 'Process automation', href: '/ai-platform#capabilities' },
  { icon: 'mobile', label: 'Mobile engineering', href: '/services#discipline-05' },
  { icon: 'rocket', label: 'MVP launch', href: '/services#discipline-02' },
];

export default function IconWave() {
  return (
    <nav className="wave" aria-label="Disciplines and capabilities">
      <ul className="wave-row">
        {ITEMS.map((it, i) => (
          <li key={it.label} className="wave-item" style={{ ['--i' as string]: i }}>
            <Link href={it.href} className="wave-btn" data-label={it.label} aria-label={it.label}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"
                fill={it.filled ? 'currentColor' : 'none'} stroke={it.filled ? 'none' : 'currentColor'}
                strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={PATHS[it.icon]} />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
