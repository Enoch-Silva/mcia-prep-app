import type { Progress } from '../types';
import { BANK, secQs } from '../data/bank';
import { secStyle, VIEW_COLORS } from '../lib/colors';
import { mastery, pct } from '../lib/quiz';
import { Inline } from '../lib/rich';
import { Art, SectionIcon } from '../components/Icons';
import PageHead from '../components/PageHead';

export default function Guide({ progress, onSection }: { progress: Progress; onSection: (sid: number) => void }) {
  return (
    <>
      <PageHead
        title="Guia de estudo"
        lead="Os conceitos que mais aparecem, secção a secção, com o peso de cada uma no exame."
        color={VIEW_COLORS.guide}
        art={<Art name="guide" size={84} />}
      />
      <section className="wrap page">
        <div className="scroll toc">
          {BANK.sections.map((s) => (
            <button key={s.id} style={secStyle(s.id)} onClick={() => document.getElementById(`g${s.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
              <SectionIcon id={s.id} size={24} />
              {s.pt}
            </button>
          ))}
        </div>
        {BANK.sections.map((s) => {
          const m = mastery(progress, secQs(s.id).map((q) => q.id));
          return (
            <article key={s.id} className="card gsec" id={`g${s.id}`} style={secStyle(s.id)}>
              <div className="gsec-h">
                <SectionIcon id={s.id} size={52} />
                <div className="gsec-t">
                  <small>
                    Secção {s.id} · {s.w} perguntas no exame · o teu acerto: {pct(m.f)}
                  </small>
                  <h2>{s.pt}</h2>
                  <span lang="en">{s.en}</span>
                </div>
                <button className="btn ghost sm" onClick={() => onSection(s.id)}>
                  Praticar
                </button>
              </div>
              <ul>
                {(BANK.guide[String(s.id)] ?? []).map((b, i) => (
                  <li key={i}>
                    <Inline text={b} />
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </section>
    </>
  );
}
