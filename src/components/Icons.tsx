import type { CSSProperties, ReactNode } from 'react';
import { INK } from '../lib/colors';

// Ilustrações em SVG desenhadas para a app (estilo autocolante: contorno escuro + cor da secção).
// Ficam embutidas no código, por isso funcionam offline.

const W = '#FFFFFF';
const S = { stroke: INK, strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const C: CSSProperties = { fill: 'var(--c)' };

function Sticker({ size, children }: { size: number; children: ReactNode }) {
  return (
    <svg className="ico" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const INF = 'M24 24c-4-5-7.5-8-11.5-8a8 8 0 0 0 0 16c4 0 7.5-3 11.5-8s7.5-8 11.5-8a8 8 0 0 1 0 16c-4 0-7.5-3-11.5-8z';

const SECTION_GLYPHS: Record<number, ReactNode> = {
  // 1. Iniciar soluções: bandeira no topo da colina
  1: (
    <>
      <path d="M4 42c5-7 11-10 20-10s15 3 20 10z" fill={W} {...S} />
      <path d="M19 32V7" fill="none" {...S} />
      <path d="M19 8h18l-4.5 5.5L37 19H19z" style={C} {...S} />
    </>
  ),
  // 2. Runtime plane: nuvem com servidor
  2: (
    <>
      <path d="M24 30v4" fill="none" {...S} />
      <path d="M13 30a7 7 0 0 1 0-14a10 10 0 0 1 19-3a8.5 8.5 0 0 1 3 17z" style={C} {...S} />
      <rect x="15" y="34" width="18" height="9" rx="2.5" fill={W} {...S} />
      <path d="M19.5 38.5h2M26 38.5h2.5" fill="none" {...S} />
    </>
  ),
  // 3. Paradigmas: mensagem distribuída a vários destinos
  3: (
    <>
      <path d="M33 22l8-7M33 28l8 7" fill="none" {...S} />
      <rect x="5" y="14" width="28" height="20" rx="3.5" style={C} {...S} />
      <path d="M6.5 16.5l12.5 9.5 12.5-9.5" fill="none" {...S} />
      <circle cx="42" cy="13" r="3.5" fill={W} {...S} />
      <circle cx="42" cy="37" r="3.5" fill={W} {...S} />
    </>
  ),
  // 4. Apps Mule: janela de código
  4: (
    <>
      <rect x="5" y="8" width="38" height="32" rx="4.5" fill={W} {...S} />
      <path d="M5 12.5A4.5 4.5 0 0 1 9.5 8h29a4.5 4.5 0 0 1 4.5 4.5V16H5z" style={C} {...S} />
      <path d="M18 22l-5 5 5 5M30 22l5 5-5 5M26.5 21l-5 12" fill="none" {...S} />
    </>
  ),
  // 5. Testes: frasco de laboratório com visto
  5: (
    <>
      <path d="M14 29h20l3.4 6.4a3 3 0 0 1-2.6 4.6H13.2a3 3 0 0 1-2.6-4.6z" style={C} />
      <path d="M18 7h12M21 7v11.5L10.6 35.6A3 3 0 0 0 13.2 40h21.6a3 3 0 0 0 2.6-4.4L27 18.5V7" fill="none" {...S} />
      <path d="M14 29h20" fill="none" {...S} />
      <circle cx="21" cy="34.5" r="1.7" fill={W} />
      <path d="M33 11l3 3 7-8" fill="none" {...S} />
    </>
  ),
  // 6. Persistência: base de dados
  6: (
    <>
      <path d="M10 12v24c0 2.8 6.3 5 14 5s14-2.2 14-5V12" style={C} {...S} />
      <path d="M10 20.5c0 2.8 6.3 5 14 5s14-2.2 14-5M10 28.5c0 2.8 6.3 5 14 5s14-2.2 14-5" fill="none" {...S} />
      <ellipse cx="24" cy="12" rx="14" ry="5" fill={W} {...S} />
    </>
  ),
  // 7. Fiabilidade: boia de salvação
  7: (
    <>
      <path fillRule="evenodd" d="M24 8a16 16 0 1 0 0 32a16 16 0 1 0 0-32zm0 9a7 7 0 1 1 0 14a7 7 0 1 1 0-14z" fill={W} />
      {[0, 90, 180, 270].map((r) => (
        <path key={r} transform={`rotate(${r} 24 24)`} d="M18.53 8.96A16 16 0 0 1 29.47 8.96L26.39 17.42A7 7 0 0 0 21.61 17.42Z" style={C} {...S} />
      ))}
      <circle cx="24" cy="24" r="16" fill="none" {...S} />
      <circle cx="24" cy="24" r="7" fill="none" {...S} />
    </>
  ),
  // 8. Desempenho: relâmpago com linhas de velocidade
  8: (
    <>
      <path d="M4 15h8M3 22h6M5 29h6" fill="none" {...S} />
      <path d="M28 4L13 26h10.5L20 44l17-24H26.5z" style={C} {...S} />
    </>
  ),
  // 9. Segurança: cadeado
  9: (
    <>
      <path d="M16 21v-6a8 8 0 0 1 16 0v6" fill="none" {...S} />
      <rect x="10" y="21" width="28" height="21" rx="4.5" style={C} {...S} />
      <circle cx="24" cy="30" r="3.2" fill={W} {...S} />
      <path d="M24 33.5v3.5" fill="none" {...S} />
    </>
  ),
  // 10. DevOps: ciclo contínuo
  10: (
    <>
      <path d={INF} fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d={INF} fill="none" style={{ stroke: 'var(--c)' }} strokeWidth={5} strokeLinejoin="round" />
      <path d="M33.5 13.5l3.5 2.5-3 3" fill="none" {...S} />
    </>
  ),
};

export function SectionIcon({ id, size = 40 }: { id: number; size?: number }) {
  return <Sticker size={size}>{SECTION_GLYPHS[id]}</Sticker>;
}

const MODE_GLYPHS = {
  // Simulado: cronómetro
  exam: (
    <>
      <rect x="19.5" y="3" width="9" height="5" rx="1.5" fill={W} {...S} />
      <path d="M24 8v3M36.5 12.5l3-3" fill="none" {...S} />
      <circle cx="24" cy="27" r="16" fill={W} {...S} />
      <path d="M24 27V14a13 13 0 0 1 13 13z" style={C} />
      <path d="M24 14v13h13" fill="none" {...S} strokeWidth={1.5} />
      <path d="M24 27l-6 6" fill="none" {...S} />
      <circle cx="24" cy="27" r="2.2" fill={INK} />
    </>
  ),
  // Prática: lápis
  practice: (
    <>
      <g transform="rotate(-40 24 22)">
        <rect x="8" y="17" width="25" height="10" rx="1.5" style={C} {...S} />
        <rect x="4" y="17" width="5" height="10" rx="1.5" fill="#FF6FA8" {...S} />
        <path d="M33 17l9 5-9 5z" fill={W} {...S} />
        <path d="M39.3 20.5l2.7 1.5-2.7 1.5z" fill={INK} />
      </g>
      <path d="M8 42c4-3 7 3 11 0s7 3 11 0 7 3 11 0" fill="none" {...S} />
    </>
  ),
  // Revisão: marcador com estrela
  review: (
    <>
      <path d="M13 5h22a2 2 0 0 1 2 2v36l-13-8.5L11 43V7a2 2 0 0 1 2-2z" style={C} {...S} />
      <path d="M24 12.5l2.1 4.3 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7z" fill={W} {...S} strokeWidth={2} />
    </>
  ),
  // Guia: livro aberto
  guide: (
    <>
      <path d="M24 13c-5-4-12-5-19-4v29c7-1 14 0 19 4 5-4 12-5 19-4V9c-7-1-14 0-19 4z" fill={W} {...S} />
      <path d="M24 13v29M10 16c3.5-.4 7 .2 9.5 1.6M10 22c3.5-.4 7 .2 9.5 1.6M28.5 17.6c2.5-1.4 6-2 9.5-1.6M28.5 23.6c2.5-1.4 6-2 9.5-1.6" fill="none" {...S} strokeWidth={2} />
      <path d="M33 8.5v13l3-2.5 3 2.5V8" style={C} {...S} strokeWidth={2} />
    </>
  ),
  // Exame misto: setas cruzadas
  shuffle: (
    <>
      <path d="M5 14h8c7 0 9 20 17 20h8M5 34h8c7 0 9-20 17-20h8" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M5 14h8c7 0 9 20 17 20h8M5 34h8c7 0 9-20 17-20h8" fill="none" style={{ stroke: 'var(--c)' }} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M36 8.5l6 5.5-6 5.5M36 28.5l6 5.5-6 5.5" fill="none" {...S} strokeWidth={3} />
    </>
  ),
  // Exame oficial: folha com carimbo
  paper: (
    <>
      <path d="M10 5h20l8 8v30H10z" fill={W} {...S} />
      <path d="M30 5v8h8" fill="none" {...S} />
      <path d="M15 17h12M15 23h17M15 29h10" fill="none" {...S} strokeWidth={2} />
      <circle cx="33" cy="35" r="7.5" style={C} {...S} />
      <path d="M29.8 35l2.2 2.2 4-4.4" fill="none" {...S} strokeWidth={2.2} />
    </>
  ),
  // Passou: troféu
  pass: (
    <>
      <path d="M15 10H8.5a6 6 0 0 0 7 9M33 10h6.5a6 6 0 0 1-7 9" fill="none" {...S} />
      <path d="M14 6h20v12a10 10 0 0 1-20 0z" fill="#FFC23D" {...S} />
      <path d="M24 9.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill={W} {...S} strokeWidth={1.8} />
      <path d="M21 28h6v6h-6z" fill={W} {...S} />
      <rect x="14" y="34" width="20" height="8" rx="2" style={C} {...S} />
    </>
  ),
  // Ainda não: montanha com bandeira
  fail: (
    <>
      <path d="M3 42l13-18 6 8 8-12 15 22z" fill={W} {...S} />
      <path d="M26 26l4-6 4 6-2 1.5-2-1.5-2 1.5z" fill="#3BB8F0" {...S} strokeWidth={2} />
      <path d="M30 20V7" fill="none" {...S} />
      <path d="M30 8h10l-2.5 3 2.5 3H30z" style={C} {...S} />
      <path d="M8 42l3-4M20 42l3-5" fill="none" {...S} strokeWidth={2} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type ArtName = keyof typeof MODE_GLYPHS;

export function Art({ name, size = 64 }: { name: ArtName; size?: number }) {
  return <Sticker size={size}>{MODE_GLYPHS[name]}</Sticker>;
}

const UI = {
  clock: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 13.5V10M10 3h4M12 3v3M18.2 6.8l1.4-1.4" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
    </>
  ),
  star: <path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />,
  grid: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  back: <path d="M19 12H5M11 6l-6 6 6 6" />,
  download: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
  upload: <path d="M12 16V5M7 10l5-5 5 5M5 20h14" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  alert: <path d="M12 7v6.5M12 17.5v.01" />,
  info: <path d="M12 11v6.5M12 6.5v.01" />,
  close: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
} satisfies Record<string, ReactNode>;

export function UiIcon({ name, size = 20 }: { name: keyof typeof UI; size?: number }) {
  return (
    <svg className="ui" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {UI[name]}
    </svg>
  );
}

/** Marca da app: pequena rede de nós coloridos. */
export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="1.5" y="1.5" width="37" height="37" rx="11" fill="#2457F5" stroke={INK} strokeWidth="2.5" />
      <path d="M12 13l8 8 8-8M20 21v9" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="12" cy="13" r="4.4" fill="#FF5A3C" stroke={INK} strokeWidth="2" />
      <circle cx="28" cy="13" r="4.4" fill="#FFC23D" stroke={INK} strokeWidth="2" />
      <circle cx="20" cy="21" r="4.4" fill="#fff" stroke={INK} strokeWidth="2" />
      <circle cx="20" cy="30" r="4.4" fill="#12B5A6" stroke={INK} strokeWidth="2" />
    </svg>
  );
}
