import type { Progress } from '../types';
import { ALL, Q } from '../data/bank';
import { colorVars, secStyle, VIEW_COLORS } from '../lib/colors';
import { shortStem, wrongIds } from '../lib/quiz';
import { Art, SectionIcon } from '../components/Icons';
import PageHead from '../components/PageHead';

interface Props {
  progress: Progress;
  onStart: (ids: string[], title: string) => void;
}

function List({ ids, empty, onOpen }: { ids: string[]; empty: string; onOpen: (id: string) => void }) {
  if (!ids.length) return <p className="mut pad">{empty}</p>;
  return (
    <div className="qlist">
      {ids.map((id) => {
        const q = Q[id];
        return (
          <button key={id} className="qi" style={secStyle(q.sec)} onClick={() => onOpen(id)}>
            <SectionIcon id={q.sec} size={32} />
            <span>
              <b>{q.src === 'pdf' ? `Exame de prática · Q${q.n}` : 'Extra'}</b>
              <small lang="en">{shortStem(q.q)}</small>
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function Review({ progress, onStart }: Props) {
  const wrong = wrongIds(progress);
  const saved = progress.m.filter((id) => Q[id]);
  const unseen = ALL.filter((q) => !progress.q[q.id]).length;
  const open = (id: string) => onStart([id], 'Revisão');
  return (
    <>
      <PageHead
        title="Revisão"
        lead="As perguntas em que a tua última resposta estava errada e as que guardaste para ver outra vez."
        color={VIEW_COLORS.review}
        art={<Art name="review" size={84} />}
      />
      <section className="wrap page">
        <div className="picks">
          <div className="card list-card" style={colorVars('#FF5A3C', '#161A2B')}>
            <div className="list-h">
              <h2>
                Erradas <span className="cnt">{wrong.length}</span>
              </h2>
              <button className="btn sm" disabled={!wrong.length} onClick={() => onStart(wrong, 'Revisão · erradas')}>
                Praticar estas
              </button>
            </div>
            <List ids={wrong} empty="Nenhuma pergunta errada por agora." onOpen={open} />
          </div>
          <div className="card list-card" style={colorVars('#FFC23D', '#161A2B')}>
            <div className="list-h">
              <h2>
                Guardadas <span className="cnt">{saved.length}</span>
              </h2>
              <button className="btn sm" disabled={!saved.length} onClick={() => onStart(saved, 'Revisão · guardadas')}>
                Praticar estas
              </button>
            </div>
            <List ids={saved} empty="Carrega em Guardar numa pergunta para a juntares aqui." onOpen={open} />
          </div>
        </div>
        <p className="fine">{unseen} perguntas ainda por responder.</p>
      </section>
    </>
  );
}
