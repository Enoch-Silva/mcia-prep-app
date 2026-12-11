import { secStyle } from '../lib/colors';
import { pct } from '../lib/quiz';
import { SectionIcon } from './Icons';

interface Props {
  id: number;
  title: string;
  sub: string;
  f: number | null;
}

/** Linha de resultado por secção, na cor da secção. */
export default function SectionRow({ id, title, sub, f }: Props) {
  return (
    <div className="srow" style={secStyle(id)}>
      <SectionIcon id={id} size={38} />
      <span className="st">
        <b>{title}</b>
        <small>{sub}</small>
      </span>
      <span className="bar">
        <i style={{ width: `${f == null ? 0 : Math.round(f * 100)}%` }} />
      </span>
      <span className="sv">{pct(f)}</span>
    </div>
  );
}
