import type { ArtKind } from '@/lib/brand';

/**
 * Generative "formation" artwork. Deterministic (seeded) so server and client
 * render identically; motion is pure CSS so it costs nothing in JS.
 */

interface ArtProps {
  kind: ArtKind;
  c1: string;
  c2: string;
  bg?: string;
  seed?: string;
  tone?: 'dark' | 'light';
  className?: string;
  /** hide the soft glow blobs */
  flat?: boolean;
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rng(seed: number) {
  let a = seed || 1;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const r2 = (n: number) => Math.round(n * 100) / 100;

const W = 400;
const H = 500;

export default function Art({ kind, c1, c2, bg, seed = 'v', tone = 'dark', className, flat }: ArtProps) {
  const key = `a${hash(`${kind}${c1}${c2}${bg}${seed}${tone}`).toString(36)}`;
  const R = rng(hash(seed + kind));
  const light = tone === 'light';
  const base = bg ?? (light ? '#f5f4fa' : '#0a0a12');
  const ink = light ? 'rgba(10,10,18,0.18)' : 'rgba(255,255,255,0.16)';
  const inkStrong = light ? 'rgba(10,10,18,0.5)' : 'rgba(255,255,255,0.7)';

  const bx = 80 + R() * 240;
  const by = 80 + R() * 200;

  return (
    <svg className={`art ${className ?? ''}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <filter id={`${key}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="46" /></filter>
        <linearGradient id={`${key}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
        <radialGradient id={`${key}r`}>
          <stop offset="0" stopColor={c1} stopOpacity="0.9" />
          <stop offset="1" stopColor={c1} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={base} />
      {!flat && (
        <g filter={`url(#${key}b)`} opacity={light ? 0.55 : 0.75}>
          <circle className="float" cx={bx} cy={by} r="120" fill={c1} style={{ ['--t' as string]: '7s' }} />
          <circle className="float" cx={W - bx * 0.6} cy={H - by * 0.8} r="110" fill={c2} style={{ ['--t' as string]: '9s', ['--dl' as string]: '-3s' }} />
        </g>
      )}
      {kind === 'field' && Field({ R, c1, c2, light })}
      {kind === 'orbit' && Orbit({ R, c1, c2, ink, inkStrong })}
      {kind === 'spark' && Spark({ R, c1, c2, ink, gid: `${key}g` })}
      {kind === 'grid' && Grid({ R, c1, c2, ink })}
      {kind === 'neural' && Neural({ R, c1, c2, ink, inkStrong })}
      {kind === 'stack' && Stack({ R, c1, c2, ink, gid: `${key}g` })}
      {kind === 'flow' && Flow({ R, c1, c2 })}
      {kind === 'pulse' && Pulse({ R, c1, c2, ink, rid: `${key}r` })}
    </svg>
  );
}

type P = { R: () => number; c1: string; c2: string; ink?: string; inkStrong?: string; gid?: string; rid?: string; light?: boolean };

function Field({ R, c1, c2, light }: P) {
  const cols = 13, rows = 16;
  const ax = 0.25 + R() * 0.5, ay = 0.25 + R() * 0.5;
  const dots = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const px = (x + 0.5) * (W / cols), py = (y + 0.5) * (H / rows);
      const d = Math.hypot(px / W - ax, (py / H - ay) * 0.8);
      const s = Math.max(0.6, 7 * Math.cos(d * 7) * Math.exp(-d * 1.6));
      const col = (x + y) % 3 === 0 ? c2 : c1;
      const blink = R() > 0.86;
      dots.push(
        <circle key={`${x}-${y}`} className={blink ? 'blink' : undefined} cx={r2(px)} cy={r2(py)} r={r2(Math.abs(s))}
          fill={s > 1.5 ? col : light ? 'rgba(10,10,18,0.25)' : 'rgba(255,255,255,0.35)'}
          style={blink ? { ['--dl' as string]: `${r2(R() * -3)}s` } : undefined} />,
      );
    }
  }
  return <g>{dots}</g>;
}

function Orbit({ R, c1, c2, ink, inkStrong }: P) {
  const cx = W / 2, cy = H / 2;
  const rings = [60, 105, 150, 195];
  return (
    <g>
      {rings.map((r, i) => (
        <ellipse key={r} cx={cx} cy={cy} rx={r} ry={r * 0.42} fill="none" stroke={ink} strokeWidth="1" transform={`rotate(${-18 + i * 8} ${cx} ${cy})`} />
      ))}
      {rings.map((r, i) => (
        <g key={`o${r}`} transform={`rotate(${-18 + i * 8} ${cx} ${cy})`}>
          <g transform={`translate(${cx} ${cy}) scale(1 0.42)`}>
            <g className={`spin ${i % 2 ? 'spin-r' : ''}`} style={{ ['--t' as string]: `${18 + i * 9}s` }}>
              <circle r={r} fill="none" stroke="transparent" />
              <circle cx={r} cy="0" r={i === 3 ? 11 : 7} fill={i % 2 ? c2 : c1} />
              <circle cx={-r * Math.cos(R())} cy={r * Math.sin(1)} r="3.5" fill={inkStrong} />
            </g>
          </g>
        </g>
      ))}
      <circle cx={cx} cy={cy} r="26" fill={c1} />
      <circle className="pulse" cx={cx} cy={cy} r="26" fill="none" stroke={c1} strokeWidth="2" />
    </g>
  );
}

function Spark({ R, c1, c2, ink, gid }: P) {
  const cx = W / 2, cy = H / 2 - 10;
  const n = 18;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2;
        const len = 90 + R() * 110;
        const x2 = cx + Math.cos(a) * len, y2 = cy + Math.sin(a) * len;
        return (
          <g key={i}>
            <line x1={r2(cx + Math.cos(a) * 44)} y1={r2(cy + Math.sin(a) * 44)} x2={r2(x2)} y2={r2(y2)} stroke={ink} strokeWidth="1.2" />
            <circle className="blink" cx={r2(x2)} cy={r2(y2)} r={r2(3 + R() * 5)} fill={i % 3 ? c1 : c2} style={{ ['--dl' as string]: `${r2(-R() * 3)}s` }} />
          </g>
        );
      })}
      <g className="spin" style={{ ['--t' as string]: '24s' }}>
        <rect x={cx - 34} y={cy - 34} width="68" height="68" rx="20" fill={`url(#${gid})`} />
      </g>
      <circle className="pulse" cx={cx} cy={cy} r="46" fill="none" stroke={c2} strokeWidth="1.5" />
    </g>
  );
}

function Grid({ R, c1, c2, ink }: P) {
  const cols = 5, rows = 6, gap = 14;
  const size = (W - 60 - gap * (cols - 1)) / cols;
  const oy = (H - (rows * size + (rows - 1) * gap)) / 2;
  const cells = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const v = R();
      const px = 30 + x * (size + gap), py = oy + y * (size + gap);
      const shape = R();
      const fill = v > 0.78 ? c1 : v > 0.62 ? c2 : 'none';
      const anim = v > 0.62 && R() > 0.4;
      cells.push(
        shape > 0.7 && fill !== 'none'
          ? <circle key={`${x}${y}`} className={anim ? 'blink' : undefined} cx={r2(px + size / 2)} cy={r2(py + size / 2)} r={r2(size / 2)} fill={fill} style={{ ['--dl' as string]: `${r2(-R() * 4)}s`, ['--t' as string]: '4s' }} />
          : <rect key={`${x}${y}`} className={anim ? 'blink' : undefined} x={r2(px)} y={r2(py)} width={r2(size)} height={r2(size)} rx={r2(size * 0.28)} fill={fill} stroke={fill === 'none' ? ink : 'none'} style={{ ['--dl' as string]: `${r2(-R() * 4)}s`, ['--t' as string]: '4s' }} />,
      );
    }
  }
  return <g>{cells}</g>;
}

function Neural({ R, c1, c2, ink, inkStrong }: P) {
  const layers = [3, 5, 6, 5, 3];
  const nodes: { x: number; y: number; l: number }[][] = layers.map((n, l) => {
    const x = 60 + l * ((W - 120) / (layers.length - 1));
    return Array.from({ length: n }).map((_, i) => ({ x, y: H / 2 + (i - (n - 1) / 2) * 62 + (R() - 0.5) * 16, l }));
  });
  const links = [];
  for (let l = 0; l < nodes.length - 1; l++) {
    for (const a of nodes[l]) for (const b of nodes[l + 1]) {
      if (R() > 0.55) continue;
      const mx = (a.x + b.x) / 2;
      const hot = R() > 0.72;
      links.push(
        <path key={`${a.x}${a.y}${b.y}`} className={hot ? 'dash' : undefined} d={`M${r2(a.x)} ${r2(a.y)} C${r2(mx)} ${r2(a.y)} ${r2(mx)} ${r2(b.y)} ${r2(b.x)} ${r2(b.y)}`} fill="none" stroke={hot ? c1 : ink} strokeWidth={hot ? 1.6 : 1} style={hot ? { ['--t' as string]: `${r2(4 + R() * 4)}s` } : undefined} />,
      );
    }
  }
  return (
    <g>
      {links}
      {nodes.flat().map((n, i) => (
        <g key={i}>
          <circle cx={r2(n.x)} cy={r2(n.y)} r="9" fill={n.l === 2 ? c2 : n.l % 2 ? c1 : inkStrong} />
          {n.l === 2 && <circle className="pulse" cx={r2(n.x)} cy={r2(n.y)} r="9" fill="none" stroke={c2} style={{ ['--dl' as string]: `${r2(-R() * 3)}s` }} />}
        </g>
      ))}
    </g>
  );
}

function Stack({ R, c1, c2, ink, gid }: P) {
  const cx = W / 2;
  const layers = 6;
  return (
    <g>
      {Array.from({ length: layers }).map((_, i) => {
        const y = 120 + i * 48;
        const w = 220 - Math.abs(i - 2.5) * 12;
        const top = i === 0;
        return (
          <g key={i} className="float" style={{ ['--t' as string]: `${4 + i * 0.4}s`, ['--dl' as string]: `${-i * 0.5}s` }}>
            <path d={`M${cx} ${y - 34} L${cx + w / 2} ${y} L${cx} ${y + 34} L${cx - w / 2} ${y} Z`}
              fill={top ? `url(#${gid})` : i % 2 ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.06)'}
              stroke={top ? 'none' : i === 3 ? c2 : ink} strokeWidth="1.2" />
          </g>
        );
      })}
      {Array.from({ length: 8 }).map((_, i) => (
        <circle key={`d${i}`} className="blink" cx={r2(cx + (R() - 0.5) * 300)} cy={r2(60 + R() * 380)} r="2.5" fill={i % 2 ? c1 : c2} style={{ ['--dl' as string]: `${r2(-R() * 3)}s` }} />
      ))}
    </g>
  );
}

function Flow({ R, c1, c2 }: P) {
  const lines = 9;
  return (
    <g>
      {Array.from({ length: lines }).map((_, i) => {
        const y0 = 90 + i * 40;
        const amp = 20 + R() * 30;
        const ph = R() * Math.PI * 2;
        let d = `M-60 ${r2(y0)}`;
        for (let x = -60; x <= W + 60; x += 10) d += ` L${x} ${r2(y0 + Math.sin(x / 60 + ph + i * 0.35) * amp)}`;
        return (
          <path key={i} className="wave" d={d} fill="none" stroke={i % 3 === 0 ? c2 : c1} strokeOpacity={0.35 + (i % 4) * 0.18} strokeWidth={i === 4 ? 3 : 1.4}
            style={{ ['--t' as string]: `${6 + i * 0.6}s`, ['--dl' as string]: `${-i}s` }} />
        );
      })}
      <circle className="pulse" cx={W * 0.7} cy={H * 0.48} r="10" fill={c2} />
    </g>
  );
}

function Pulse({ R, c1, c2, ink, rid }: P) {
  const cx = W / 2, cy = H / 2 - 20;
  let d = `M0 ${cy + 150}`;
  const beats = [0, 0, 0, -12, 18, -90, 70, -16, 0, 0, 0, -8, 10, 0, 0, 0];
  beats.forEach((b, i) => { d += ` L${r2((i + 1) * (W / beats.length))} ${r2(cy + 150 + b)}`; });
  return (
    <g>
      <circle cx={cx} cy={cy} r="150" fill={`url(#${rid})`} opacity="0.35" />
      {[50, 90, 130, 170].map((r, i) => (
        <circle key={r} className="pulse" cx={cx} cy={cy} r={r} fill="none" stroke={i % 2 ? c2 : ink} strokeWidth="1.2" style={{ ['--t' as string]: '4s', ['--dl' as string]: `${-i * 0.8}s` }} />
      ))}
      <circle cx={cx} cy={cy} r="20" fill={c1} />
      <path className="dash" d={d} fill="none" stroke={c2} strokeWidth="2.2" strokeLinejoin="round" style={{ ['--t' as string]: `${r2(5 + R())}s` }} />
    </g>
  );
}
