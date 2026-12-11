import type { PracticeCfg, Progress } from '../types';
import { BANK } from '../data/bank';
import { secStyle, VIEW_COLORS } from '../lib/colors';
import { poolFor } from '../lib/quiz';
import { Art, SectionIcon, UiIcon } from '../components/Icons';
import PageHead from '../components/PageHead';

interface Props {
  cfg: PracticeCfg;
  progress: Progress;
  onCfg: (c: PracticeCfg) => void;
  onStart: () => void;
}

function Seg<K extends keyof PracticeCfg>({
  k,
  opts,
  cfg,
  onCfg,
}: {
  k: K;
  opts: [PracticeCfg[K], string][];
  cfg: PracticeCfg;
  onCfg: (c: PracticeCfg) => void;
}) {
  return (
    <div className="seg" role="group">
      {opts.map(([v, label]) => (
        <button key={String(v)} aria-pressed={cfg[k] === v} onClick={() => onCfg({ ...cfg, [k]: v })}>
          {label}
        </button>
      ))}
    </div>
  );
}

export default function PracticeSetup({ cfg, progress, onCfg, onStart }: Props) {
  const pool = poolFor(cfg, progress);
  const n = cfg.n === 'all' ? pool.length : Math.min(cfg.n, pool.length);
  const toggle = (sid: number) =>
    onCfg({ ...cfg, secs: cfg.secs.includes(sid) ? cfg.secs.filter((x) => x !== sid) : [...cfg.secs, sid] });
  return (
    <>
      <PageHead
        title="Prática"
        lead="Respondes, carregas em Verificar e vês logo se acertaste e porquê."
        color={VIEW_COLORS.practice}
        art={<Art name="practice" size={84} />}
      />
      <section className="wrap page">
        <div className="card setup">
          <div>
            <div className="fl">
              <span>1. Secções</span>
              <button className="lnk" onClick={() => onCfg({ ...cfg, secs: BANK.sections.map((s) => s.id) })}>
                todas
              </button>
              <button className="lnk" onClick={() => onCfg({ ...cfg, secs: [] })}>
                nenhuma
              </button>
            </div>
            <div className="chips">
              {BANK.sections.map((s) => (
                <button key={s.id} className="chip" style={secStyle(s.id)} aria-pressed={cfg.secs.includes(s.id)} onClick={() => toggle(s.id)}>
                  <SectionIcon id={s.id} size={30} />
                  {s.pt}
                </button>
              ))}
            </div>
          </div>
          <div className="opts-row">
            <div>
              <div className="fl">2. Origem</div>
              <Seg k="src" cfg={cfg} onCfg={onCfg} opts={[['all', 'Todas'], ['pdf', 'Exame de prática'], ['extra', 'Extra']]} />
            </div>
            <div>
              <div className="fl">3. Quais</div>
              <Seg k="f" cfg={cfg} onCfg={onCfg} opts={[['all', 'Todas'], ['new', 'Só novas'], ['wrong', 'Só as que errei']]} />
            </div>
            <div>
              <div className="fl">4. Quantas</div>
              <Seg k="n" cfg={cfg} onCfg={onCfg} opts={[[10, '10'], [20, '20'], [40, '40'], ['all', 'Todas']]} />
            </div>
          </div>
          <div className="go">
            <span>
              <b>{pool.length}</b> perguntas disponíveis{pool.length ? ` · vais responder a ${n}` : ''}
            </span>
            <button className="btn" disabled={!n} onClick={onStart}>
              Começar <UiIcon name="arrow" size={18} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
