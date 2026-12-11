import { ALL, Q } from '../data/bank';
import type { Mode, PracticeCfg, Progress, Run } from '../types';

export const LET = 'ABCDE';

export const pad = (n: number): string => String(n).padStart(2, '0');

export function shuffle<T>(input: T[]): T[] {
  const a = input.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function fmtT(total: number): string {
  const s = Math.max(0, Math.floor(total));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const x = s % 60;
  return h ? `${h}:${pad(m)}:${pad(x)}` : `${m}:${pad(x)}`;
}

/** Data e hora locais, ex.: 10/12/2026 09:57 */
export function stamp(): string {
  const d = new Date();
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Data local para nomes de ficheiro, ex.: 2026-12-10 */
export function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export const pct = (f: number | null): string => (f == null ? '—' : `${Math.round(f * 100)}%`);

export function mastery(p: Progress, ids: string[]): { a: number; c: number; f: number | null } {
  let a = 0;
  let c = 0;
  for (const id of ids) {
    const s = p.q[id];
    if (s) {
      a++;
      if (s.l) c++;
    }
  }
  return { a, c, f: a ? c / a : null };
}

export const wrongIds = (p: Progress): string[] =>
  ALL.filter((q) => p.q[q.id] && !p.q[q.id].l).map((q) => q.id);

export function isOK(run: Run, id: string): boolean {
  const a = [...(run.sel[id] ?? [])].sort().join();
  const b = [...Q[id].ans].sort().join();
  return a === b;
}

export function newRun(mode: Mode, ids: string[], title: string, dur = 0): Run {
  const perm: Record<string, number[]> = {};
  for (const id of ids) perm[id] = shuffle(Q[id].opts.map((_, i) => i));
  return { mode, ids, title, perm, sel: {}, done: {}, flag: {}, i: 0, t0: Date.now(), dur, fin: false, res: null, map: false };
}

/** Conta certas no total e por secção. No modo prática só contam as perguntas verificadas. */
export function tally(run: Run) {
  const s: Record<number, [number, number]> = {};
  const ok: Record<string, boolean> = {};
  let c = 0;
  for (const id of run.ids) {
    const q = Q[id];
    const good = (run.mode === 'exam' || !!run.done[id]) && isOK(run, id);
    ok[id] = good;
    if (good) c++;
    const e = (s[q.sec] ??= [0, 0]);
    e[1]++;
    if (good) e[0]++;
  }
  return { c, n: run.ids.length, s, ok };
}

export function record(p: Progress, id: string, ok: boolean): Progress {
  const s = p.q[id] ?? { s: 0, c: 0, l: 0 };
  return { ...p, q: { ...p.q, [id]: { s: s.s + 1, c: s.c + (ok ? 1 : 0), l: ok ? 1 : 0 } }, u: Date.now() };
}

export function poolFor(cfg: PracticeCfg, p: Progress) {
  return ALL.filter(
    (q) =>
      cfg.secs.includes(q.sec) &&
      (cfg.src === 'all' || q.src === cfg.src) &&
      (cfg.f === 'all' || (cfg.f === 'new' && !p.q[q.id]) || (cfg.f === 'wrong' && !!p.q[q.id] && !p.q[q.id].l)),
  );
}

/** A frase com a pergunta propriamente dita, encurtada para listas. */
export function shortStem(text: string): string {
  const parts = text.split(/\n\n+/).reverse();
  const t = (parts.find((x) => x.includes('?')) ?? text).replace(/\s+/g, ' ');
  return t.length > 150 ? `${t.slice(0, 147)}…` : t;
}
