import raw from './questions.json';
import type { Bank, Question, Section } from '../types';

/** O banco de perguntas é embutido no bundle: não há pedidos de rede. */
export const BANK = raw as unknown as Bank;
export const ALL: Question[] = BANK.questions;
export const Q: Record<string, Question> = Object.fromEntries(ALL.map((q) => [q.id, q]));
export const SEC: Record<number, Section> = Object.fromEntries(BANK.sections.map((s) => [s.id, s]));
export const secQs = (s: number): Question[] => ALL.filter((q) => q.sec === s);
