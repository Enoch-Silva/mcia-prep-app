import { useEffect, useState } from 'react';
import { dismiss, useToasts, type Toast } from '../lib/toast';
import { UiIcon } from './Icons';

const ICON = { info: 'info', ok: 'check', warn: 'alert' } as const;

function Item({ t }: { t: Toast }) {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const h = setTimeout(() => dismiss(t.id), t.dur);
    return () => clearTimeout(h);
  }, [paused, t]);
  return (
    <div
      className={`toast ${t.kind}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="toast-ico">
        <UiIcon name={ICON[t.kind]} size={18} />
      </span>
      <p>{t.msg}</p>
      {t.action && (
        <button
          className="btn sm sun"
          onClick={() => {
            t.action?.onClick();
            dismiss(t.id);
          }}
        >
          {t.action.label}
        </button>
      )}
      <button className="toast-x" aria-label="Fechar aviso" onClick={() => dismiss(t.id)}>
        <UiIcon name="close" size={18} />
      </button>
    </div>
  );
}

/** Zona dos avisos: está sempre no DOM para os leitores de ecrã anunciarem cada aviso novo. */
export default function Toaster() {
  const toasts = useToasts();
  return (
    <div className="toasts" aria-live="polite" aria-relevant="additions">
      {toasts.map((t) => (
        <Item key={t.id} t={t} />
      ))}
    </div>
  );
}
