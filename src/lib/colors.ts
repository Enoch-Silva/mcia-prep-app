import type { CSSProperties } from 'react';

export const INK = '#161A2B';

/** Cada secção do exame tem a sua cor; `on` é a cor do texto por cima dela. */
export const SECTION_COLORS: Record<number, { c: string; on: string }> = {
  1: { c: '#FF5A3C', on: INK }, // Iniciar soluções — tomate
  2: { c: '#2457F5', on: '#FFFFFF' }, // Runtime plane — cobalto
  3: { c: '#12B5A6', on: INK }, // Paradigmas — verde-água
  4: { c: '#FFC23D', on: INK }, // Apps Mule — sol
  5: { c: '#FF6FA8', on: INK }, // Testes — rosa
  6: { c: '#FF8A2A', on: INK }, // Persistência — laranja
  7: { c: '#2DBE6C', on: INK }, // Fiabilidade — verde
  8: { c: '#3BB8F0', on: INK }, // Desempenho — céu
  9: { c: '#7A5AF8', on: '#FFFFFF' }, // Segurança — violeta
  10: { c: '#A6D93B', on: INK }, // DevOps — lima
};

/** Cores das vistas principais (cabeçalhos e cartões de modo). */
export const VIEW_COLORS = {
  exam: { c: '#FF5A3C', on: INK },
  practice: { c: '#12B5A6', on: INK },
  review: { c: '#FFC23D', on: INK },
  guide: { c: '#7A5AF8', on: '#FFFFFF' },
  pass: { c: '#2DBE6C', on: INK },
  fail: { c: '#FF5A3C', on: INK },
} as const;

export const colorVars = (c: string, on: string): CSSProperties => ({ '--c': c, '--on': on }) as CSSProperties;

export const secStyle = (id: number): CSSProperties => {
  const s = SECTION_COLORS[id] ?? { c: '#2457F5', on: '#FFFFFF' };
  return colorVars(s.c, s.on);
};
