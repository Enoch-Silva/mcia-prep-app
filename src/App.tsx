import { useEffect, useRef, useState } from 'react';
import type { Mode, PracticeCfg, Progress, Run, View } from './types';
import { ALL, BANK, Q, SEC, secQs } from './data/bank';
import { isOK, newRun, poolFor, record, shuffle, stamp, tally } from './lib/quiz';
import { loadProgress, loadRun, saveProgress, saveRun } from './lib/storage';
import { toast } from './lib/toast';
import Header from './components/Header';
import ConfirmDialog from './components/ConfirmDialog';
import Toaster from './components/Toaster';
import Home from './views/Home';
import ExamSetup from './views/ExamSetup';
import PracticeSetup from './views/PracticeSetup';
import Review from './views/Review';
import Guide from './views/Guide';
import Quiz from './views/Quiz';
import Results from './views/Results';

// Rotas simples por hash (#inicio, #simulado…): funcionam também ao abrir o ficheiro offline diretamente.
const VIEWS: Record<string, View> = { inicio: 'home', simulado: 'exam', pratica: 'practice', revisao: 'review', guia: 'guide' };
const hashView = (): View | null => VIEWS[window.location.hash.slice(1)] ?? null;
const toTop = () => window.scrollTo(0, 0);
const EXAM_SECONDS = 120 * 60;

type Confirm = { msg: string; label: string; onOk: () => void } | null;

export default function App() {
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [run, setRun] = useState<Run | null>(() => {
    const r = loadRun();
    return r && r.ids.every((id) => Q[id]) ? r : null;
  });
  const [view, setView] = useState<View>(() => hashView() ?? 'home');
  const [cfg, setCfg] = useState<PracticeCfg>({ secs: BANK.sections.map((s) => s.id), src: 'all', f: 'all', n: 20 });
  const [confirm, setConfirm] = useState<Confirm>(null);
  const finished = useRef<number | null>(null);

  // Se o navegador não deixar guardar (modo privado, sem espaço), avisa uma vez em vez de perder o progresso em silêncio.
  const storageWarned = useRef(false);
  const saved = (ok: boolean) => {
    if (ok || storageWarned.current) return;
    storageWarned.current = true;
    toast('Este navegador não está a guardar o progresso (modo privado ou sem espaço). Exporta uma cópia de segurança antes de fechar.', { kind: 'warn', dur: 12000 });
  };
  useEffect(() => {
    saved(saveProgress(progress));
  }, [progress]);
  useEffect(() => {
    saved(saveRun(run));
  }, [run]);
  useEffect(() => {
    const h = Object.keys(VIEWS).find((k) => VIEWS[k] === view);
    if (h && window.location.hash !== `#${h}`) window.location.hash = h;
  }, [view]);
  useEffect(() => {
    const onHash = () => {
      const v = hashView();
      if (v) setView(v);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const current: View = (view === 'quiz' || view === 'results') && !run ? 'home' : view;
  const navActive: View = current === 'quiz' || current === 'results' ? (run?.mode === 'exam' ? 'exam' : 'practice') : current;

  const go = (v: View) => {
    setView(v);
    toTop();
  };
  const start = (mode: Mode, ids: string[], title: string, dur = 0) => {
    if (!ids.length) return;
    finished.current = null;
    setRun(newRun(mode, ids, title, dur));
    setView('quiz');
    toTop();
  };
  const startExam = (k: 'pdf' | 'mix') => {
    const ids =
      k === 'pdf'
        ? shuffle(ALL.filter((q) => q.src === 'pdf').map((q) => q.id))
        : shuffle(BANK.sections.flatMap((s) => shuffle(secQs(s.id).map((q) => q.id)).slice(0, s.w)));
    start('exam', ids, k === 'pdf' ? 'Simulado · exame de prática oficial' : 'Simulado · exame misto', EXAM_SECONDS);
  };
  const startSection = (sid: number) => start('practice', shuffle(secQs(sid).map((q) => q.id)), `Prática · ${SEC[sid].pt}`);
  const startPractice = () => {
    const pool = shuffle(poolFor(cfg, progress).map((q) => q.id));
    start('practice', cfg.n === 'all' ? pool : pool.slice(0, cfg.n), 'Prática');
  };

  const pick = (oi: number) =>
    setRun((r) => {
      if (!r) return r;
      const id = r.ids[r.i];
      const q = Q[id];
      if (r.fin || (r.mode !== 'exam' && r.done[id])) return r;
      let s = [...(r.sel[id] ?? [])];
      if (q.ans.length > 1) {
        if (s.includes(oi)) s = s.filter((x) => x !== oi);
        else {
          s.push(oi);
          if (s.length > q.ans.length) s.shift();
        }
      } else s = [oi];
      return { ...r, sel: { ...r.sel, [id]: s } };
    });

  const check = () => {
    if (!run || run.mode === 'exam') return;
    const id = run.ids[run.i];
    if (run.done[id]) return;
    const ok = isOK(run, id);
    setRun({ ...run, done: { ...run.done, [id]: true } });
    setProgress((p) => record(p, id, ok));
  };

  const nav = (d: number) => {
    if (!run) return;
    const j = run.i + d;
    if (j < 0 || j >= run.ids.length) return;
    setRun({ ...run, i: j });
    toTop();
  };

  const finishExam = (timeUp = false) => {
    if (!run || run.fin || finished.current === run.t0) return;
    if (timeUp) toast('O tempo acabou: o simulado foi entregue com as respostas que tinhas.', { kind: 'info', dur: 8000 });
    finished.current = run.t0;
    const t = tally(run);
    const secs = Math.min(run.dur, Math.round((Date.now() - run.t0) / 1000));
    setProgress((p) => {
      let next = p;
      for (const id of run.ids) next = record(next, id, t.ok[id]);
      const entry = { d: stamp(), k: run.title.replace('Simulado · ', ''), c: t.c, n: t.n, t: secs };
      return { ...next, h: [entry, ...next.h].slice(0, 30), u: Date.now() };
    });
    setRun({ ...run, fin: true, map: false, i: 0, res: { c: t.c, n: t.n, s: t.s, t: secs } });
    setConfirm(null);
    setView('results');
    toTop();
  };

  const endPractice = () => {
    if (!run) return;
    const t = tally(run);
    setRun({ ...run, fin: true, map: false, i: 0, res: { c: t.c, n: t.n, s: t.s, t: Math.round((Date.now() - run.t0) / 1000) } });
    setView('results');
    toTop();
  };

  const next = () => {
    if (!run) return;
    if (run.mode === 'practice' && !run.fin && run.i === run.ids.length - 1) endPractice();
    else nav(1);
  };

  const askFinish = () => {
    if (!run) return;
    const un = run.ids.filter((x) => !(run.sel[x] ?? []).length).length;
    const fl = run.ids.filter((x) => run.flag[x]).length;
    const parts = ['Terminar o simulado?'];
    if (un) parts.push(`Tens ${un} pergunta${un > 1 ? 's' : ''} sem resposta.`);
    if (fl) parts.push(`${fl} marcada${fl > 1 ? 's' : ''} para rever.`);
    setConfirm({ msg: parts.join(' '), label: 'Terminar', onOk: () => finishExam() });
  };

  const quit = () =>
    setConfirm({
      msg: 'Sair desta sessão? As respostas que já verificaste ficam no teu progresso.',
      label: 'Sair',
      onOk: () => {
        setRun(null);
        go('home');
      },
    });

  const toggleSave = (id: string) =>
    setProgress((p) => ({ ...p, m: p.m.includes(id) ? p.m.filter((x) => x !== id) : [...p.m, id], u: Date.now() }));

  const redo = () => {
    if (!run) return;
    const t = tally(run);
    start('practice', shuffle(run.ids.filter((id) => !t.ok[id])), `Prática · erradas do ${run.mode === 'exam' ? 'simulado' : 'treino'}`);
  };

  const importProgress = (p: Progress) =>
    setConfirm({
      msg: 'Substituir o progresso atual pelo do ficheiro? O histórico e as perguntas guardadas também são substituídos.',
      label: 'Substituir',
      onOk: () => {
        setProgress(p);
        toast('Progresso importado.', { kind: 'ok' });
      },
    });

  // Descartar é imediato (sem diálogo), por isso o aviso permite desfazer.
  const discard = () => {
    const prev = run;
    if (!prev) return;
    setRun(null);
    toast(prev.mode === 'exam' ? 'Simulado descartado.' : 'Prática descartada.', {
      action: { label: 'Desfazer', onClick: () => setRun((r) => r ?? prev) },
    });
  };

  let body;
  if (current === 'quiz' && run) {
    body = (
      <Quiz
        run={run}
        saved={progress.m.includes(run.ids[run.i])}
        onPick={pick}
        onCheck={check}
        onNext={next}
        onPrev={() => nav(-1)}
        onJump={(i) => setRun({ ...run, i })}
        onFlag={() => {
          const id = run.ids[run.i];
          setRun({ ...run, flag: { ...run.flag, [id]: !run.flag[id] } });
        }}
        onMap={() => setRun({ ...run, map: !run.map })}
        onFinish={askFinish}
        onQuit={quit}
        onSave={() => toggleSave(run.ids[run.i])}
        onResults={() => go('results')}
        onTimeUp={() => finishExam(true)}
      />
    );
  } else if (current === 'results' && run) {
    body = (
      <Results
        run={run}
        onReviewAll={() => {
          setRun({ ...run, i: 0, map: true });
          go('quiz');
        }}
        onRedo={redo}
        onGo={go}
      />
    );
  } else if (current === 'exam') body = <ExamSetup onStart={startExam} />;
  else if (current === 'practice') body = <PracticeSetup cfg={cfg} progress={progress} onCfg={setCfg} onStart={startPractice} />;
  else if (current === 'review') body = <Review progress={progress} onStart={(ids, title) => start('practice', shuffle(ids), title)} />;
  else if (current === 'guide') body = <Guide progress={progress} onSection={startSection} />;
  else
    body = (
      <Home
        progress={progress}
        run={run}
        onGo={go}
        onSection={startSection}
        onResume={() => run && go(run.fin ? 'results' : 'quiz')}
        onDiscard={discard}
        onImport={importProgress}
      />
    );

  return (
    <>
      <Header active={navActive} onGo={go} />
      <main>{body}</main>
      {confirm && (
        <ConfirmDialog
          msg={confirm.msg}
          label={confirm.label}
          onOk={() => {
            const f = confirm.onOk;
            setConfirm(null);
            f();
          }}
          onCancel={() => setConfirm(null)}
        />
      )}
      <Toaster />
    </>
  );
}
