import type { Progress, Run, View } from '../types';
import { ALL, BANK, secQs } from '../data/bank';
import { colorVars, VIEW_COLORS } from '../lib/colors';
import { fmtT, mastery, pct, wrongIds } from '../lib/quiz';
import { Art, UiIcon, type ArtName } from '../components/Icons';
import HeroArt from '../components/HeroArt';
import Meter from '../components/Meter';
import SectionTile from '../components/SectionTile';
import Backup from '../components/Backup';

interface Props {
  progress: Progress;
  run: Run | null;
  onGo: (v: View) => void;
  onSection: (sid: number) => void;
  onResume: () => void;
  onDiscard: () => void;
  onImport: (p: Progress) => void;
}

export default function Home({ progress, run, onGo, onSection, onResume, onDiscard, onImport }: Props) {
  const m = mastery(progress, ALL.map((q) => q.id));
  const last = progress.h[0];
  const best = progress.h.length ? Math.max(...progress.h.map((h) => h.c / h.n)) : null;
  const extra = ALL.filter((q) => q.src === 'extra').length;
  const wrong = wrongIds(progress).length;

  const modes: { v: View; art: ArtName; title: string; text: string; cta: string; color: { c: string; on: string } }[] = [
    { v: 'exam', art: 'exam', title: 'Simulado', text: '60 perguntas, 120 minutos e a nota por secção no fim, como no dia do exame.', cta: 'Escolher simulado', color: VIEW_COLORS.exam },
    { v: 'practice', art: 'practice', title: 'Prática', text: 'Respondes e vês logo a explicação. Filtra por secção ou só pelas que erraste.', cta: 'Configurar prática', color: VIEW_COLORS.practice },
    { v: 'review', art: 'review', title: 'Revisão', text: `${wrong} erradas e ${progress.m.length} guardadas à tua espera.`, cta: 'Abrir revisão', color: VIEW_COLORS.review },
  ];

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>Prepara o exame de MuleSoft Integration Architect</h1>
            <p className="hero-lead">Perguntas e respostas em inglês, como no exame. Explicações em português, para perceberes o porquê de cada resposta.</p>
            {run && !run.fin ? (
              <div className="resume">
                <div>
                  <b>{run.mode === 'exam' ? 'Tens um simulado a meio' : 'Tens uma prática a meio'}</b>
                  <span>
                    {run.title} · pergunta {run.i + 1} de {run.ids.length}
                  </span>
                </div>
                <div className="ract">
                  <button className="btn sun" onClick={onResume}>
                    Continuar <UiIcon name="arrow" size={18} />
                  </button>
                  <button className="btn ghost" onClick={onDiscard}>
                    Descartar
                  </button>
                </div>
              </div>
            ) : (
              <div className="sticker">
                <b>{ALL.length} perguntas</b>
                <span>
                  {ALL.length - extra} do exame de prática · {extra} extra
                </span>
              </div>
            )}
          </div>
          <div className="hero-art">
            <HeroArt />
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="card score">
          <div className="score-big">
            <b>{pct(m.f)}</b>
            <span>acerto atual</span>
          </div>
          <Meter f={m.f} />
          <div className="stats">
            <div className="stat" style={colorVars('#12B5A6', '#161A2B')}>
              <b>
                {m.a}
                <small>/{ALL.length}</small>
              </b>
              <span>respondidas</span>
            </div>
            <div className="stat" style={colorVars('#FF6FA8', '#161A2B')}>
              <b>{last ? `${Math.round((last.c / last.n) * 100)}%` : '—'}</b>
              <span>último simulado</span>
            </div>
            <div className="stat" style={colorVars('#FFC23D', '#161A2B')}>
              <b>{best == null ? '—' : `${Math.round(best * 100)}%`}</b>
              <span>melhor simulado</span>
            </div>
          </div>
        </div>

        <div className="sech">
          <h2>As 10 secções do exame</h2>
          <span>Escolhe uma para praticar só essa. O traço na barra marca os 70%.</span>
        </div>
        <div className="tiles">
          {BANK.sections.map((s) => {
            const ids = secQs(s.id).map((q) => q.id);
            const sm = mastery(progress, ids);
            return <SectionTile key={s.id} s={s} answered={sm.a} total={ids.length} f={sm.f} onClick={() => onSection(s.id)} />;
          })}
        </div>

        <div className="sech">
          <h2>Como queres estudar hoje?</h2>
        </div>
        <div className="modes">
          {modes.map((md) => (
            <div key={md.v} className="mode" style={colorVars(md.color.c, md.color.on)}>
              <div className="mode-art">
                <Art name={md.art} size={60} />
              </div>
              <h3>{md.title}</h3>
              <p>{md.text}</p>
              <button className="btn ghost" onClick={() => onGo(md.v)}>
                {md.cta} <UiIcon name="arrow" size={18} />
              </button>
            </div>
          ))}
        </div>

        <div className="duo">
          {progress.h.length ? (
            <div className="card">
              <h2>Histórico de simulados</h2>
              <div className="scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Data</th>
                      <th>Simulado</th>
                      <th className="tr">Nota</th>
                      <th className="tr">Tempo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {progress.h.map((h, i) => {
                      const p = Math.round((h.c / h.n) * 100);
                      return (
                        <tr key={i}>
                          <td className="nw">{h.d}</td>
                          <td>{h.k}</td>
                          <td className="tr">
                            <span className={`grade ${p >= 70 ? 'ok' : 'no'}`}>{p}%</span> {h.c}/{h.n}
                          </td>
                          <td className="tr">{fmtT(h.t)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="card empty">
              <Art name="exam" size={56} />
              <div>
                <h2>Histórico de simulados</h2>
                <p>Ainda não fizeste nenhum simulado. Quando terminares um, aparece aqui com a nota e o tempo.</p>
              </div>
            </div>
          )}
          <Backup progress={progress} onImport={onImport} />
        </div>
      </section>
    </>
  );
}
