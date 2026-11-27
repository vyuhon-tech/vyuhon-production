'use client';
import { useSearchParams } from 'next/navigation';
import { Sparkle } from '@/components/ui/Icons';

/**
 * When a visitor arrives from the homepage prompt (/contact?brief=…), echo
 * their idea back and offer a one-click email with it pre-filled.
 */
export default function BriefNote() {
  const brief = useSearchParams().get('brief')?.slice(0, 300);
  if (!brief) return null;
  const href = `mailto:hello@vyuhon.com?subject=${encodeURIComponent('Project brief')}&body=${encodeURIComponent(`Hi Vyuhon,\n\nWe'd like to explore: ${brief}\n\n`)}`;
  return (
    <div className="prompt reveal" style={{ marginTop: 40, maxWidth: 760, borderRadius: 'var(--r-md)', padding: '18px 18px 18px 22px', flexWrap: 'wrap' }}>
      <Sparkle className="prompt-icon" />
      <div style={{ flex: 1, minWidth: 200 }}>
        <div className="small" style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your idea</div>
        <div style={{ fontSize: '1.05rem', color: 'var(--ink)' }}>{brief}</div>
      </div>
      <a href={href} className="btn btn-ink btn-sm">Send this brief</a>
    </div>
  );
}
