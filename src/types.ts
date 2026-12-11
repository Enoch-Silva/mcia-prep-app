export interface Section {
  id: number;
  /** Nome oficial da secção (inglês) */
  en: string;
  /** Nome curto em português */
  pt: string;
  /** Número de perguntas desta secção no exame */
  w: number;
}

export interface Question {
  id: string;
  /** Número da pergunta no PDF oficial (só para src = 'pdf') */
  n?: number;
  src: 'pdf' | 'extra';
  sec: number;
  /** Enunciado em inglês; parágrafos separados por linha em branco */
  q: string;
  /** Opções em inglês, na ordem original */
  opts: string[];
  /** Índices (em opts) das respostas certas */
  ans: number[];
  /** Explicação em português; suporta **negrito**, `código` e listas com "- " */
  exp: string;
  /** Bloco de código/configuração mostrado como exhibit */
  code?: string;
  /** Id de um exhibit visual (ver components/Exhibit.tsx) */
  ex?: string;
}

export interface Bank {
  sections: Section[];
  guide: Record<string, string[]>;
  questions: Question[];
}

/** Estatística por pergunta: vistas, certas, última resposta certa (1) ou errada (0) */
export interface QStat {
  s: number;
  c: number;
  l: 0 | 1;
}

export interface HistoryEntry {
  d: string;
  k: string;
  c: number;
  n: number;
  t: number;
}

export interface Progress {
  q: Record<string, QStat>;
  h: HistoryEntry[];
  m: string[];
  u: number;
}

export type Mode = 'exam' | 'practice';

export interface RunResult {
  c: number;
  n: number;
  s: Record<number, [number, number]>;
  t: number;
}

export interface Run {
  mode: Mode;
  ids: string[];
  title: string;
  /** Ordem baralhada das opções por pergunta (índices originais) */
  perm: Record<string, number[]>;
  /** Opções escolhidas (índices originais) */
  sel: Record<string, number[]>;
  /** Perguntas já verificadas (modo prática) */
  done: Record<string, boolean>;
  /** Perguntas marcadas para rever (simulado) */
  flag: Record<string, boolean>;
  i: number;
  t0: number;
  /** Duração em segundos (0 = sem limite) */
  dur: number;
  fin: boolean;
  res: RunResult | null;
  map: boolean;
}

export type View = 'home' | 'exam' | 'practice' | 'review' | 'guide' | 'quiz' | 'results';

export interface PracticeCfg {
  secs: number[];
  src: 'all' | 'pdf' | 'extra';
  f: 'all' | 'new' | 'wrong';
  n: number | 'all';
}
