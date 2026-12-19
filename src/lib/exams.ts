import type { AppState, Exercise, ExamRecord, Unit } from '../types';
import { ALL_UNITS, isPro, lessonOfExercise } from './content';
import { isDone } from './engine';
import { recordWrong } from './srs';
import { seeded, shuffle } from './rng';
import type { Stage } from './stages';
import { DAY } from './dates';

export const PASS = 70;
export const STAGE_QUESTIONS = 20;
export const MONTHLY_QUESTIONS = 30;
export const MONTHLY_EVERY_DAYS = 30;
/** Fases concluídas necessárias para liberar a primeira prova do mês. */
export const MONTHLY_MIN_LESSONS = 12;

export type Skill = 'reading' | 'grammar' | 'writing' | 'listening';
export const SKILL_LABEL: Record<Skill, string> = {
  reading: 'Compreensão',
  grammar: 'Gramática e vocabulário',
  writing: 'Escrita',
  listening: 'Escuta',
};

export function skillOf(ex: Exercise): Skill | null {
  switch (ex.type) {
    case 'choice':
    case 'dialogue':
      return 'reading';
    case 'fill':
      return 'grammar';
    case 'write':
    case 'build':
      return 'writing';
    case 'listen':
      return 'listening';
    default:
      return null;
  }
}

export interface ExamQuestion {
  /** Exercício mostrado (o original ou a variante). */
  ex: Exercise;
  /** Exercício-base, usado para mandar o erro à revisão. */
  baseId: string;
  unit: Unit;
  skill: Skill;
}

/** Peso por habilidade: mais escrita e escuta do que múltipla escolha. */
const WEIGHT: Record<Skill, number> = { writing: 0.4, listening: 0.2, grammar: 0.2, reading: 0.2 };

function candidates(unit: Unit, lessonIds?: Set<string>): ExamQuestion[] {
  const out: ExamQuestion[] = [];
  for (const l of unit.lessons) {
    if (l.kind !== 'core' || (lessonIds && !lessonIds.has(l.id))) continue;
    for (const ex of l.exercises) {
      const skill = skillOf(ex);
      if (!skill) continue;
      out.push({ ex, baseId: ex.id, unit, skill });
    }
  }
  return out;
}

/** Escolhe `n` questões equilibrando habilidades e unidades; usa a variante quando existe. */
function pick(pool: ExamQuestion[], n: number, rnd: () => number, prefer?: (q: ExamQuestion) => boolean): ExamQuestion[] {
  const seed = Math.floor(rnd() * 1e9);
  const ordered = shuffle(pool, String(seed));
  if (prefer) ordered.sort((a, b) => Number(prefer(b)) - Number(prefer(a)));
  const want: Record<Skill, number> = { writing: 0, listening: 0, grammar: 0, reading: 0 };
  (Object.keys(WEIGHT) as Skill[]).forEach((k) => (want[k] = Math.round(n * WEIGHT[k])));
  const perUnit = new Map<string, number>();
  const units = new Set(pool.map((q) => q.unit.id)).size || 1;
  const unitCap = Math.max(2, Math.ceil(n / units) + 1);
  const chosen: ExamQuestion[] = [];
  const used = new Set<string>();
  const take = (q: ExamQuestion) => {
    chosen.push(q);
    used.add(q.baseId);
    perUnit.set(q.unit.id, (perUnit.get(q.unit.id) ?? 0) + 1);
    want[q.skill]--;
  };
  for (const pass of [0, 1, 2]) {
    for (const q of ordered) {
      if (chosen.length >= n) break;
      if (used.has(q.baseId)) continue;
      if (pass === 0 && (want[q.skill] <= 0 || (perUnit.get(q.unit.id) ?? 0) >= unitCap)) continue;
      if (pass === 1 && want[q.skill] <= 0) continue;
      take(q);
    }
  }
  return shuffle(chosen, String(seed + 1)).map((q) => {
    const useAlt = q.ex.alt && rnd() < 0.6;
    return useAlt ? { ...q, ex: q.ex.alt! } : q;
  });
}

export function stageComplete(st: Stage) {
  return st.total > 0 && st.done >= st.total;
}

export function buildStageExam(st: Stage, seed = Date.now()): ExamQuestion[] {
  const pool = st.units.flatMap(({ unit }) => candidates(unit));
  return pick(pool, STAGE_QUESTIONS, seeded(String(seed)));
}

/** Prova do mês: tudo o que já foi estudado, com prioridade para o conteúdo mais antigo. */
export function buildMonthlyExam(state: AppState, now = Date.now()): ExamQuestion[] {
  const done = new Set(Object.keys(state.completedLessons));
  const pool = ALL_UNITS.filter((u) => !isPro(u)).flatMap((u) => candidates(u, done));
  const old = (q: ExamQuestion) => {
    const lessonId = lessonOfExercise(q.baseId)?.lesson.id ?? '';
    const at = state.completedLessons[lessonId]?.lastAt ?? now;
    return now - at > 14 * DAY;
  };
  const rnd = seeded(String(now));
  // Mistura: cerca de 60% de conteúdo com mais de duas semanas, quando houver.
  const olds = pool.filter(old);
  const news = pool.filter((q) => !old(q));
  const nOld = Math.min(olds.length, Math.round(MONTHLY_QUESTIONS * 0.6));
  const a = pick(olds, nOld, rnd);
  const b = pick(news, MONTHLY_QUESTIONS - a.length, rnd);
  const rest = a.length + b.length < MONTHLY_QUESTIONS ? pick(pool.filter((q) => ![...a, ...b].some((x) => x.baseId === q.baseId)), MONTHLY_QUESTIONS - a.length - b.length, rnd) : [];
  return shuffle([...a, ...b, ...rest], String(now));
}

export function lastMonthly(state: AppState): ExamRecord | undefined {
  return [...state.exams.history].reverse().find((r) => r.kind === 'monthly');
}

export interface MonthlyStatus {
  available: boolean;
  /** Dias até a próxima prova (quando não está disponível por tempo). */
  inDays: number;
  /** Fases que faltam para liberar a primeira. */
  needLessons: number;
}

export function monthlyStatus(state: AppState, now = Date.now()): MonthlyStatus {
  const lessons = Object.keys(state.completedLessons).filter((id) => isDone(state, id)).length;
  const needLessons = Math.max(0, MONTHLY_MIN_LESSONS - lessons);
  const last = lastMonthly(state);
  const inDays = last ? Math.max(0, Math.ceil((last.at + MONTHLY_EVERY_DAYS * DAY - now) / DAY)) : 0;
  return { available: needLessons === 0 && inDays === 0, inDays, needLessons };
}

export interface ExamAnswer {
  q: ExamQuestion;
  correct: boolean;
  given: string;
}

/** Grava o resultado: histórico, melhor nota da etapa e erros na revisão. */
export function finishExam(state: AppState, kind: 'stage' | 'monthly', label: string, answers: ExamAnswer[], now: number, key?: string): AppState {
  const score = answers.filter((a) => a.correct).length;
  const total = answers.length;
  const pct = total ? Math.round((score / total) * 100) : 0;
  const errors = { ...state.errors };
  for (const a of answers) if (!a.correct) errors[a.q.baseId] = recordWrong(errors[a.q.baseId], a.q.baseId, now);
  const stages = { ...state.exams.stages };
  if (kind === 'stage' && key) {
    const prev = stages[key];
    stages[key] = { best: Math.max(prev?.best ?? 0, pct), at: now, tries: (prev?.tries ?? 0) + 1 };
  }
  const rec: ExamRecord = { kind, key, label, at: now, score, total };
  return { ...state, errors, exams: { stages, history: [...state.exams.history, rec].slice(-60) } };
}
