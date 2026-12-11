import { useEffect, useRef, useState } from 'react';
import { fmtT } from '../lib/quiz';
import { toast } from '../lib/toast';
import { UiIcon } from './Icons';

const WARN = 600; // aos 10 minutos o relógio fica vermelho e aparece um aviso

/** Tempo restante do simulado; chama onTimeUp quando chega a zero. */
export default function Timer({ t0, dur, onTimeUp }: { t0: number; dur: number; onTimeUp: () => void }) {
  const [now, setNow] = useState(() => Date.now());
  const cb = useRef(onTimeUp);
  useEffect(() => {
    cb.current = onTimeUp;
  });
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = Math.max(0, Math.round((t0 + dur * 1000 - now) / 1000));
  // Só avisa quando passa a marca com o simulado aberto (ao retomar já abaixo dela, o relógio vermelho basta).
  const warned = useRef(left < WARN);
  useEffect(() => {
    if (left <= 0) cb.current();
    else if (left < WARN && !warned.current) {
      warned.current = true;
      toast('Faltam 10 minutos para o fim do simulado.', { kind: 'warn', dur: 8000 });
    }
  }, [left]);
  return (
    <span className={`timer${left < WARN ? ' warn' : ''}`} aria-label="Tempo restante">
      <UiIcon name="clock" size={18} />
      {fmtT(left)}
    </span>
  );
}
