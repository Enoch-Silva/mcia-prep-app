import { useState } from 'react';
import { INK } from '../lib/colors';

// Ilustração da página inicial: uma rede de aplicações API-led (Experience → Process → System),
// com um pedido a atravessar as camadas.

type Glyph = 'phone' | 'web' | 'globe' | 'merge' | 'loop' | 'db' | 'cloud' | 'grid';
interface Node {
  x: number;
  y: number;
  c: string;
  g: Glyph;
}

const W = '#FFFFFF';
const ROWS = [
  { y: 62, label: 'Experience' },
  { y: 172, label: 'Process' },
  { y: 282, label: 'System' },
];
const NODES: Node[] = [
  { x: 196, y: 62, c: '#FF6FA8', g: 'phone' },
  { x: 300, y: 62, c: '#FFC23D', g: 'web' },
  { x: 398, y: 62, c: '#12B5A6', g: 'globe' },
  { x: 248, y: 172, c: '#FF8A2A', g: 'merge' },
  { x: 362, y: 172, c: '#A6D93B', g: 'loop' },
  { x: 180, y: 282, c: '#2DBE6C', g: 'db' },
  { x: 290, y: 282, c: '#3BB8F0', g: 'cloud' },
  { x: 398, y: 282, c: '#7A5AF8', g: 'grid' },
];
// [de, para, assíncrono?]
const EDGES: [number, number, boolean][] = [
  [0, 3, false],
  [1, 3, false],
  [1, 4, false],
  [2, 4, true],
  [3, 5, false],
  [3, 6, false],
  [4, 6, true],
  [4, 7, false],
];

function GlyphShape({ g, x, y }: { g: Glyph; x: number; y: number }) {
  const s = { stroke: INK, strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const;
  switch (g) {
    case 'phone':
      return (
        <>
          <rect x={x - 7} y={y - 11} width={14} height={22} rx={3} {...s} fill={W} />
          <circle cx={x} cy={y + 6.5} r={1.6} fill={INK} />
        </>
      );
    case 'web':
      return (
        <>
          <rect x={x - 12} y={y - 9} width={24} height={18} rx={3} {...s} fill={W} />
          <path d={`M${x - 12} ${y - 3.5}h24`} {...s} />
        </>
      );
    case 'globe':
      return (
        <>
          <circle cx={x} cy={y} r={11} {...s} fill={W} />
          <ellipse cx={x} cy={y} rx={4.5} ry={11} {...s} />
          <path d={`M${x - 11} ${y}h22`} {...s} />
        </>
      );
    case 'merge':
      return <path d={`M${x - 12} ${y - 7}h5c5 0 6 7 11 7h7M${x - 12} ${y + 7}h5c5 0 6-7 11-7M${x + 7} ${y - 4}l4 4-4 4`} {...s} strokeWidth={3} />;
    case 'loop':
      return (
        <>
          <path d={`M${x + 9} ${y}a9 9 0 1 1-2.6-6.4`} {...s} strokeWidth={3} />
          <path d={`M${x + 7} ${y - 11}v5h-5`} {...s} strokeWidth={3} />
        </>
      );
    case 'db':
      return (
        <>
          <path d={`M${x - 10} ${y - 6}v12c0 2.2 4.5 4 10 4s10-1.8 10-4v-12`} {...s} fill={W} />
          <path d={`M${x - 10} ${y}c0 2.2 4.5 4 10 4s10-1.8 10-4`} {...s} />
          <ellipse cx={x} cy={y - 6} rx={10} ry={4} {...s} fill={W} />
        </>
      );
    case 'cloud':
      return <path d={`M${x - 7} ${y + 7}a6 6 0 0 1 0-12a8 8 0 0 1 15-2a6.5 6.5 0 0 1 1 14z`} {...s} fill={W} />;
    case 'grid':
      return (
        <>
          {[
            [-10, -10],
            [1, -10],
            [-10, 1],
            [1, 1],
          ].map(([dx, dy], i) => (
            <rect key={i} x={x + dx} y={y + dy} width={9} height={9} rx={2} {...s} fill={i === 1 ? INK : W} />
          ))}
        </>
      );
  }
}

export default function HeroArt() {
  const [reduce] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  return (
    <svg className="hero-svg" viewBox="0 0 440 340" role="img" aria-label="Rede de aplicações em três camadas: Experience, Process e System">
      {ROWS.map((r) => (
        <g key={r.label}>
          <rect x={8} y={r.y - 36} width={424} height={72} rx={36} fill={W} opacity={0.12} />
          <text x={26} y={r.y + 5}>
            {r.label}
          </text>
        </g>
      ))}
      {EDGES.map(([a, b, dash], i) => (
        <line
          key={i}
          x1={NODES[a].x}
          y1={NODES[a].y}
          x2={NODES[b].x}
          y2={NODES[b].y}
          stroke={W}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={dash ? '1 11' : undefined}
          opacity={0.92}
        />
      ))}
      {reduce ? (
        <circle cx={222} cy={117} r={7} fill="#FFC23D" stroke={INK} strokeWidth={2.5} />
      ) : (
        <circle r={7} fill="#FFC23D" stroke={INK} strokeWidth={2.5}>
          <animateMotion dur="4.5s" repeatCount="indefinite" path="M196 62 L248 172 L290 282" />
        </circle>
      )}
      {NODES.map((n, i) => (
        <g key={i}>
          <circle cx={n.x + 4} cy={n.y + 4} r={26} fill={INK} />
          <circle cx={n.x} cy={n.y} r={26} fill={n.c} stroke={INK} strokeWidth={3} />
          <GlyphShape g={n.g} x={n.x} y={n.y} />
        </g>
      ))}
    </svg>
  );
}
