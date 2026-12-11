import { useEffect, useRef } from 'react';
import type { Run } from '../types';
import { Q, SEC } from '../data/bank';
import { secStyle } from '../lib/colors';
import { LET, isOK } from '../lib/quiz';
import { Rich } from '../lib/rich';
import Exhibit from '../components/Exhibit';
import Timer from '../components/Timer';
import { SectionIcon, UiIcon } from '../components/Icons';

interface Props {
  run: Run;
  saved: boolean;
  onPick: (oi: number) => void;
  onCheck: () => void;
  onNext: () => void;
  onPrev: () => void;
  onJump: (i: number) => void;
  onFlag: () => void;
  onMap: () => void;
  onFinish: () => void;
  onQuit: () => void;
  onSave: () => void;
  onResults: () => void;
  onTimeUp: () => void;
}

export default function Quiz(p: Props) {
  const { run } = p;
  const id = run.ids[run.i];
  const q = Q[id];
  const perm = run.perm[id];
  const sel = run.sel[id] ?? [];
  const exam = run.mode === 'exam';
  const shown = run.fin || (!exam && !!run.done[id]);
  const ok = isOK(run, id);
  const multi = q.ans.length > 1;
  const s = SEC[q.sec];
  const last = run.i === run.ids.length - 1;
  const answered = run.ids.filter((x) => (run.sel[x] ?? []).length > 0).length;
  const primaryRef = useRef<HTMLButtonElement>(null);
  const expRef = useRef<HTMLDivElement>(null);

  // Depois de "Verificar", traz a explicação para a vista (só na mesma pergunta).
  const prev = useRef({ id, shown });
  useEffect(() => {
    if (prev.current.id === id && !prev.current.shown && shown) expRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    prev.current = { id, shown };
  }, [id, shown]);

  // Atalhos: A–E / 1–5 escolhem, Enter executa a ação principal, setas navegam no simulado e na revisão.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('.modal')) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
      if (t && t.tagName === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) {
        if (!(e.key === 'Enter' && t.classList.contains('opt'))) return;
      }
      const k = e.key.toLowerCase();
      let di = 'abcde'.indexOf(k);
      if (di < 0) di = '12345'.indexOf(k);
      if (k.length === 1 && di >= 0 && di < perm.length) {
        e.preventDefault();
        p.onPick(perm[di]);
        return;
      }
      if (e.key === 'Enter') {
        const b = primaryRef.current;
        if (b && !b.disabled) {
          e.preventDefault();
          b.click();
        }
        return;
      }
      if (exam || run.fin) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          p.onNext();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          p.onPrev();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const correctLetters = perm
    .map((oi, di) => (q.ans.includes(oi) ? LET[di] : null))
    .filter(Boolean)
    .join(' e ');

  let actions;
  if (run.fin) {
    actions = (
      <>
        <button className="btn ghost" disabled={!run.i} onClick={p.onPrev}>
          <UiIcon name="back" size={18} /> Anterior
        </button>
        <button ref={primaryRef} className="btn" disabled={last} onClick={p.onNext}>
          Seguinte <UiIcon name="arrow" size={18} />
        </button>
      </>
    );
  } else if (exam) {
    actions = (
      <>
        <button className="btn ghost" disabled={!run.i} onClick={p.onPrev}>
          <UiIcon name="back" size={18} /> Anterior
        </button>
        <button className={`btn ghost flag${run.flag[id] ? ' on' : ''}`} aria-pressed={!!run.flag[id]} onClick={p.onFlag}>
          {run.flag[id] ? 'Marcada para rever' : 'Marcar para rever'}
        </button>
        <button ref={primaryRef} className="btn" onClick={last ? p.onFinish : p.onNext}>
          {last ? 'Terminar' : 'Seguinte'} <UiIcon name="arrow" size={18} />
        </button>
      </>
    );
  } else {
    actions = shown ? (
      <button ref={primaryRef} className="btn" onClick={p.onNext}>
        {last ? 'Ver resultado' : 'Seguinte'} <UiIcon name="arrow" size={18} />
      </button>
    ) : (
      <button ref={primaryRef} className="btn" disabled={sel.length !== q.ans.length} onClick={p.onCheck}>
        Verificar
      </button>
    );
  }

  return (
    <div style={secStyle(q.sec)}>
      <div className="qbar">
        <div className="wrap qbarin">
          <div className="qt">
            <b>{run.title}</b>
            <span>
              Pergunta {run.i + 1} de {run.ids.length}
              {exam && !run.fin ? ` · ${answered} respondidas` : ''}
            </span>
          </div>
          {exam && !run.fin && <Timer t0={run.t0} dur={run.dur} onTimeUp={p.onTimeUp} />}
          <button className="btn ghost sm" aria-expanded={run.map} onClick={p.onMap}>
            <UiIcon name="grid" size={16} /> Mapa
          </button>
          {run.fin ? (
            <button className="btn ghost sm" onClick={p.onResults}>
              Resultado
            </button>
          ) : exam ? (
            <button className="btn sm" onClick={p.onFinish}>
              Terminar
            </button>
          ) : (
            <button className="btn ghost sm" onClick={p.onQuit}>
              Sair
            </button>
          )}
        </div>
        <div className="prog">
          <i style={{ width: `${((run.i + 1) / run.ids.length) * 100}%` }} />
        </div>
      </div>

      {run.map && (
        <div className="wrap">
          <div className="qmap">
            {run.ids.map((x, i) => {
              let c = '';
              if (run.fin || (!exam && run.done[x])) c = isOK(run, x) ? 'mg' : 'mr';
              else if ((run.sel[x] ?? []).length) c = 'ma';
              const cls = [c, run.flag[x] ? 'mf' : '', i === run.i ? 'mc' : ''].filter(Boolean).join(' ');
              return (
                <button key={x} className={cls} aria-label={`Pergunta ${i + 1}`} onClick={() => p.onJump(i)}>
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <section className="wrap qwrap">
        <article className="qcard">
          <header className="qhead">
            <SectionIcon id={s.id} size={44} />
            <div className="qs">
              <small>Secção {s.id}</small>
              <b>{s.pt}</b>
            </div>
            <div className="qtags">
              <span className={`pill ${q.src}`}>{q.src === 'pdf' ? `Exame de prática · Q${q.n}` : 'Extra'}</span>
              {multi && <span className="pill multi">Escolhe {q.ans.length}</span>}
              <button className="save" aria-pressed={p.saved} onClick={p.onSave}>
                <UiIcon name="star" size={18} />
                {p.saved ? 'Guardada' : 'Guardar'}
              </button>
            </div>
          </header>

          <div className="qbody">
            <div className="stem" lang="en">
              <Rich text={q.q} />
            </div>
            <Exhibit id={q.ex} />
            {q.code && (
              <pre className="code" lang="en">
                <code>{q.code}</code>
              </pre>
            )}

            <div className="opts" lang="en">
              {perm.map((oi, di) => {
                const isSel = sel.includes(oi);
                const isAns = q.ans.includes(oi);
                const cls = shown ? (isAns ? ' ok' : isSel ? ' bad' : ' dim') : isSel ? ' sel' : '';
                return (
                  <button key={oi} className={`opt${cls}`} aria-pressed={isSel} aria-disabled={shown || undefined} onClick={() => p.onPick(oi)}>
                    <span className="ol">{LET[di]}</span>
                    <span className="otx">{q.opts[oi]}</span>
                    {shown && isAns && <span className="om">Certa</span>}
                    {shown && !isAns && isSel && <span className="om">A tua</span>}
                  </button>
                );
              })}
            </div>

            {shown && (
              <div ref={expRef} className={`exp ${ok ? 'is-ok' : 'is-bad'}`}>
                <div className="exp-h">
                  <span className="verdict">{!sel.length ? 'Sem resposta' : ok ? 'Certo!' : 'Não foi desta'}</span>
                  <span className="exp-ans">Resposta certa: {correctLetters}</span>
                </div>
                <h3>
                  <span className="bulb">
                    <UiIcon name="bulb" size={18} />
                  </span>
                  Porquê
                </h3>
                <Rich text={q.exp} />
              </div>
            )}

            <div className="qact">{actions}</div>
          </div>
        </article>
        <p className="keys">
          Atalhos: A–E escolhem, Enter {exam && !run.fin ? 'avança' : 'verifica e avança'}
          {exam || run.fin ? ', ← → navegam' : ''}
        </p>
      </section>
    </div>
  );
}
