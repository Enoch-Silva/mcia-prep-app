import type { HistoryEntry, Progress, QStat, Run } from '../types';
import { today } from './quiz';

// Tudo fica no localStorage deste navegador: a app não precisa de internet nem de conta.
const PS = 'ia-prep-progress-v1';
const RS = 'ia-prep-run-v1';

export const emptyProgress = (): Progress => ({ q: {}, h: [], m: [], u: 0 });

export function loadProgress(): Progress {
  try {
    const s = localStorage.getItem(PS);
    return (s && parseProgress(s)) || emptyProgress();
  } catch {
    return emptyProgress();
  }
}

/** Devolve false se o armazenamento falhar (modo privado, quota): a app continua a funcionar nesta sessão. */
export function saveProgress(p: Progress): boolean {
  try {
    localStorage.setItem(PS, JSON.stringify(p));
    return true;
  } catch {
    return false;
  }
}

export function loadRun(): Run | null {
  try {
    const s = localStorage.getItem(RS);
    if (!s) return null;
    const r = JSON.parse(s) as Run;
    return r && Array.isArray(r.ids) && r.perm && r.sel ? r : null;
  } catch {
    return null;
  }
}

/** Ver saveProgress. */
export function saveRun(r: Run | null): boolean {
  try {
    if (r) localStorage.setItem(RS, JSON.stringify(r));
    else localStorage.removeItem(RS);
    return true;
  } catch {
    return false;
  }
}

/** Valida e limpa um progresso vindo de um ficheiro ou do localStorage. */
export function parseProgress(text: string): Progress | null {
  try {
    const o = JSON.parse(text) as Record<string, unknown>;
    if (!o || typeof o !== 'object' || typeof o.q !== 'object' || o.q === null || !Array.isArray(o.h) || !Array.isArray(o.m)) return null;
    const q: Record<string, QStat> = {};
    for (const [k, v] of Object.entries(o.q as Record<string, Partial<QStat>>)) {
      if (v && typeof v === 'object') q[k] = { s: Number(v.s) || 0, c: Number(v.c) || 0, l: v.l ? 1 : 0 };
    }
    const h: HistoryEntry[] = (o.h as Partial<HistoryEntry>[])
      .filter((e) => e && typeof e === 'object' && Number(e.n) > 0)
      .map((e) => ({ d: String(e.d ?? ''), k: String(e.k ?? ''), c: Number(e.c) || 0, n: Number(e.n), t: Number(e.t) || 0 }));
    const m = (o.m as unknown[]).filter((x): x is string => typeof x === 'string');
    return { q, h, m, u: Number(o.u) || 0 };
  } catch {
    return null;
  }
}

export function downloadProgress(p: Progress): void {
  const blob = new Blob([JSON.stringify(p, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ia-prep-progresso-${today()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
