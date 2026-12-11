import { useEffect, useRef } from 'react';

interface Props {
  msg: string;
  label: string;
  onOk: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ msg, label, onOk, onCancel }: Props) {
  const okRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    okRef.current?.focus();
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);
  return (
    <div className="modal" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="mbox" role="dialog" aria-modal="true" aria-label={label}>
        <p>{msg}</p>
        <div className="ract">
          <button ref={okRef} className="btn" onClick={onOk}>
            {label}
          </button>
          <button className="btn ghost" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
