import type { Section } from '../types';
import { secStyle } from '../lib/colors';
import { pct } from '../lib/quiz';
import { SectionIcon } from './Icons';

interface Props {
  s: Section;
  answered: number;
  total: number;
  f: number | null;
  onClick: () => void;
}

/** Mosaico de uma secção do exame: ilustração, nome, barra de acerto (com marca dos 70%). */
export default function SectionTile({ s, answered, total, f, onClick }: Props) {
  return (
    <button className="tile" style={secStyle(s.id)} onClick={onClick}>
      <span className="tile-top">
        <SectionIcon id={s.id} size={46} />
        <span className="tile-n">{s.id}</span>
      </span>
      <b className="tile-name">{s.pt}</b>
      <span className="bar">
        <i style={{ width: `${f == null ? 0 : Math.round(f * 100)}%` }} />
      </span>
      <span className="tile-foot">
        <b>{pct(f)}</b>
        <span>
          {answered}/{total} · {s.w} no exame
        </span>
      </span>
    </button>
  );
}
