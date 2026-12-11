import { pct } from '../lib/quiz';

/** Régua do acerto atual com a marca dos 70% (nota mínima para passar). */
export default function Meter({ f }: { f: number | null }) {
  const v = f == null ? 0 : Math.round(f * 100);
  return (
    <div className="meter" role="img" aria-label={`Acerto atual ${pct(f)}, meta de 70%`}>
      <div className="m-track">
        {v > 0 && <i className={v >= 70 ? 'hi' : 'lo'} style={{ width: `${v}%` }} />}
        <span className="m-mark">
          <em>70% para passar</em>
        </span>
      </div>
      <div className="m-scale">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}
