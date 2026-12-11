import type { Run, View } from '../types';
import { BANK } from '../data/bank';
import { colorVars, VIEW_COLORS } from '../lib/colors';
import { fmtT } from '../lib/quiz';
import { Art } from '../components/Icons';
import SectionRow from '../components/SectionRow';

interface Props {
  run: Run;
  onReviewAll: () => void;
  onRedo: () => void;
  onGo: (v: View) => void;
}

export default function Results({ run, onReviewAll, onRedo, onGo }: Props) {
  const r = run.res;
  if (!r) return null;
  const p = Math.round((r.c / r.n) * 100);
  const exam = run.mode === 'exam';
  const pass = p >= 70;
  const color = pass ? VIEW_COLORS.pass : VIEW_COLORS.fail;
  const need = Math.max(0, Math.ceil(r.n * 0.7) - r.c);
  return (
    <>
      <section className="band rband" style={colorVars(color.c, color.on)}>
        <div className="wrap">
          <div className="art-sticker big">
            <Art name={pass ? 'pass' : 'fail'} size={104} />
          </div>
          <div className="rbig">
            <b>{p}%</b>
            <span>
              {r.c} de {r.n} certas{exam ? ` · ${fmtT(r.t)}` : ''}
            </span>
          </div>
          <div className="rtxt">
            <h1>{exam ? (pass ? 'Passavas no exame!' : 'Ainda não chegava para passar.') : 'Sessão de prática terminada.'}</h1>
            <p>
              {exam
                ? pass
                  ? 'Estás acima dos 70%. Revê as secções que ficaram abaixo do traço para ganhares margem.'
                  : `Faltaram ${need} respostas certas para os 70%. Começa pelas secções que ficaram abaixo do traço.`
                : 'Revê as explicações das que falhaste ou volta a praticar só essas.'}
            </p>
            <div className="ract">
              <button className="btn" onClick={onReviewAll}>
                Rever respostas
              </button>
              {r.c < r.n && (
                <button className="btn ghost" onClick={onRedo}>
                  Praticar as {r.n - r.c} erradas
                </button>
              )}
              <button className="btn ghost" onClick={() => onGo('home')}>
                Início
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap page">
        <div className="card">
          <div className="list-h">
            <h2>Por secção</h2>
            <span className="mut">O traço em cada barra marca os 70%.</span>
          </div>
          <div className="rows">
            {BANK.sections
              .filter((s) => r.s[s.id])
              .map((s) => {
                const [c, n] = r.s[s.id];
                return <SectionRow key={s.id} id={s.id} title={s.pt} sub={`${c} de ${n} certas`} f={c / n} />;
              })}
          </div>
        </div>
      </section>
    </>
  );
}
