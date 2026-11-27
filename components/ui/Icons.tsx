// Small icon set used across the site (stroke icons, 24px grid).

type P = { size?: number; className?: string };

export const Arrow = ({ size = 18, className }: P) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ArrowUR = ({ size = 18, className }: P) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

export const ArrowL = ({ size = 18, className }: P) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const Sparkle = ({ size = 20, className }: P) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2c.4 3.9 1.6 6.4 3.4 7.9 1.6 1.3 3.8 1.9 6.6 2.1-3.9.4-6.4 1.6-7.9 3.4-1.3 1.6-1.9 3.8-2.1 6.6-.4-3.9-1.6-6.4-3.4-7.9C7 12.8 4.8 12.2 2 12c3.9-.4 6.4-1.6 7.9-3.4C11.2 7 11.8 4.8 12 2z" />
  </svg>
);

export const LinkedIn = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export const Instagram = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const XLogo = ({ size = 15 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.629L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

/** Abstract glyphs for principles / pillars — built from the brand's three shapes. */
export const Glyph = ({ i, c1 = '#9775FF', c2 = '#29DCA4', className }: { i: number; c1?: string; c2?: string; className?: string }) => {
  const g = i % 6;
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      {g === 0 && (<><circle cx="18" cy="24" r="14" fill={c1} /><circle cx="32" cy="24" r="14" fill={c2} style={{ mixBlendMode: 'multiply' }} /></>)}
      {g === 1 && (<><rect x="4" y="4" width="18" height="18" rx="6" fill={c1} /><rect x="26" y="4" width="18" height="18" rx="9" fill={c2} /><rect x="4" y="26" width="18" height="18" rx="9" fill={c2} /><rect x="26" y="26" width="18" height="18" rx="6" fill={c1} /></>)}
      {g === 2 && (<><path d="M24 4l20 36H4z" fill={c1} /><circle cx="24" cy="30" r="8" fill={c2} /></>)}
      {g === 3 && (<><circle cx="24" cy="24" r="20" fill="none" stroke={c1} strokeWidth="4" /><circle cx="24" cy="24" r="9" fill={c2} /></>)}
      {g === 4 && (<><rect x="4" y="8" width="40" height="10" rx="5" fill={c1} /><rect x="10" y="22" width="34" height="10" rx="5" fill={c2} /><rect x="16" y="36" width="28" height="8" rx="4" fill={c1} opacity="0.5" /></>)}
      {g === 5 && (<><path d="M4 24c0-11 9-20 20-20v20z" fill={c1} /><path d="M44 24c0 11-9 20-20 20V24z" fill={c2} /><circle cx="24" cy="24" r="5" fill="#0a0a12" /></>)}
    </svg>
  );
};
