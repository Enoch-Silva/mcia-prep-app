import { useSyncExternalStore } from 'react';

// Avisos curtos no fundo do ecrã. toast() chama-se de qualquer sítio; <Toaster /> (em App) mostra-os.

export type ToastKind = 'info' | 'ok' | 'warn';

export interface Toast {
  id: number;
  msg: string;
  kind: ToastKind;
  /** Milissegundos até desaparecer (pausa com o rato ou o foco em cima) */
  dur: number;
  action?: { label: string; onClick: () => void };
}

const MAX = 3;
let toasts: Toast[] = [];
let seq = 0;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

export function toast(msg: string, opts: { kind?: ToastKind; dur?: number; action?: Toast['action'] } = {}): number {
  const t: Toast = { id: ++seq, msg, kind: opts.kind ?? 'info', dur: opts.dur ?? (opts.action ? 8000 : 5000), action: opts.action };
  toasts = [...toasts, t].slice(-MAX);
  emit();
  return t.id;
}

export function dismiss(id: number): void {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

const subscribe = (cb: () => void) => {
  subs.add(cb);
  return () => subs.delete(cb);
};

export const useToasts = () => useSyncExternalStore(subscribe, () => toasts);
