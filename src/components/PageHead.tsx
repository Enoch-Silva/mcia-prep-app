import type { ReactNode } from 'react';
import { colorVars } from '../lib/colors';

interface Props {
  title: string;
  lead: ReactNode;
  color: { c: string; on: string };
  art: ReactNode;
}

/** Faixa colorida no topo de cada vista, com a ilustração num autocolante. */
export default function PageHead({ title, lead, color, art }: Props) {
  return (
    <div className={`band${color.on === '#FFFFFF' ? ' light' : ''}`} style={colorVars(color.c, color.on)}>
      <div className="wrap">
        <div>
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
        <div className="art-sticker">{art}</div>
      </div>
    </div>
  );
}
