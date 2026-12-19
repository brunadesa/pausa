import type { AppState, BuildExercise, CardState, Exercise, Lesson, Unit, WriteExercise } from '../types';
import { dayKey, daysBetween } from './dates';
import { isDone } from './engine';
import type { Stage } from './stages';
import { ALL_UNITS } from './content';

/** Cartão de memorização: frase em português na frente, inglês no verso. */
export interface Card {
  id: string;
  pt: string;
  en: string;
  lessonId: string;
  unitTitle: string;
}

/** Intervalos (em dias) depois de cada "Lembrei": caixa 1 → 1 dia … caixa 5+ → 30 dias. */
export const CARD_STEPS = [1, 3, 7, 15, 30];
export const MASTER_BOX = CARD_STEPS.length;

function cap(s: string) {
  const t = s.trim();
  return t ? t[0].toUpperCase() + t.slice(1) : t;
}

const LEAD = new Set(['hi', 'hello', 'bye', 'goodbye', 'yes', 'no', 'thanks', 'sorry', 'well', 'oh', 'ok', 'okay', 'wow', 'yeah', 'actually', 'luckily', 'unfortunately', 'however', 'anyway']);

/** Os blocos de montar vêm sem vírgulas: repõe as mais comuns para a leitura. */
export function tilesSentence(tiles: string[], end = ''): string {
  const w = [...tiles];
  if (w.length > 1 && LEAD.has(w[0].toLowerCase()) && !/[,.!?]$/.test(w[0])) w[0] += ',';
  const last = w.length - 1;
  if (last > 0 && w[last].toLowerCase() === 'please' && !/,$/.test(w[last - 1])) w[last - 1] += ',';
  return cap(w.join(' ')) + end;
}

function toCard(ex: Exercise | undefined, lesson: Lesson, unit: Unit): Card | null {
  if (!ex) return null;
  if (ex.type === 'write') {
    const w = ex as WriteExercise;
    return { id: w.id, pt: w.source, en: w.model, lessonId: lesson.id, unitTitle: unit.title };
  }
  if (ex.type === 'build') {
    const b = ex as BuildExercise;
    return { id: b.id, pt: b.source, en: tilesSentence(b.tiles, b.end ?? ''), lessonId: lesson.id, unitTitle: unit.title };
  }
  return null;
}

/** Frases para montar e escrever de cada fase (e suas variantes), sem repetir. */
export function lessonCards(lesson: Lesson, unit: Unit): Card[] {
  if (lesson.kind !== 'core') return [];
  const out: Card[] = [];
  const seen = new Set<string>();
  for (const ex of lesson.exercises) {
    for (const c of [toCard(ex, lesson, unit), toCard(ex.alt, lesson, unit)]) {
      if (!c) continue;
      const k = c.en.toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(c);
    }
  }
  return out;
}

const cache = new Map<string, Card[]>();
export function stageCards(st: Stage): Card[] {
  let c = cache.get(st.key + st.units.length);
  if (!c) {
    c = st.units.flatMap(({ unit }) => unit.lessons.flatMap((l) => lessonCards(l, unit)));
    cache.set(st.key + st.units.length, c);
  }
  return c;
}

/** Só entram cartões de fases já concluídas. */
export const availableCards = (state: AppState, st: Stage) => stageCards(st).filter((c) => isDone(state, c.lessonId));

export function isDue(cs: CardState | undefined, today: string) {
  return !!cs && daysBetween(cs.due, today) >= 0;
}

export interface StageMemory {
  available: number;
  seen: number;
  due: number;
  fresh: number;
  /** 0–1: média das caixas (até 5) sobre os cartões liberados. */
  mastery: number;
}

export function stageMemory(state: AppState, st: Stage, now: number): StageMemory {
  const today = dayKey(now);
  const av = availableCards(state, st);
  let seen = 0;
  let due = 0;
  let sum = 0;
  for (const c of av) {
    const cs = state.cards[c.id];
    if (!cs) continue;
    seen++;
    if (isDue(cs, today)) due++;
    sum += Math.min(cs.box, MASTER_BOX);
  }
  return { available: av.length, seen, due, fresh: av.length - seen, mastery: av.length ? sum / (av.length * MASTER_BOX) : 0 };
}

/** Sessão: primeiro os que vencem hoje, depois até `newMax` cartões novos. */
export function sessionCards(state: AppState, stages: Stage[], now: number, newMax = 10, cap = 30): Card[] {
  const today = dayKey(now);
  const due: Card[] = [];
  const fresh: Card[] = [];
  for (const st of stages)
    for (const c of availableCards(state, st)) {
      const cs = state.cards[c.id];
      if (!cs) fresh.push(c);
      else if (isDue(cs, today)) due.push(c);
    }
  due.sort((a, b) => (state.cards[a.id].due < state.cards[b.id].due ? -1 : 1));
  return [...due, ...fresh.slice(0, newMax)].slice(0, cap);
}

function addDays(today: string, n: number) {
  const [y, m, d] = today.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n, 12).getTime());
}

/** Lembrei: sobe uma caixa. Não lembrei: volta para a caixa 0 e reaparece amanhã. */
export function gradeCard(state: AppState, id: string, remembered: boolean, now: number): AppState {
  const today = dayKey(now);
  const prev = state.cards[id];
  const box = remembered ? Math.min((prev?.box ?? 0) + 1, MASTER_BOX) : 0;
  const days = remembered ? CARD_STEPS[box - 1] : 1;
  const next: CardState = { box, due: addDays(today, days), seen: (prev?.seen ?? 0) + 1 };
  return { ...state, cards: { ...state.cards, [id]: next } };
}

/** Textos em inglês dos cartões (para gerar as gravações). */
export function cardAudioTexts(): string[] {
  const out = new Set<string>();
  for (const unit of ALL_UNITS) for (const l of unit.lessons) for (const c of lessonCards(l, unit)) out.add(c.en);
  return [...out];
}
