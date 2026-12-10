import { describe, expect, it } from 'vitest';
import { UNITS } from '../data/units';
import { DIAGNOSTIC, suggestLevel } from '../data/diagnostic';
import { normalize, matchAnswer, checkSpeech } from './answer';
import { ALL_UNITS, allExerciseIds, getExercise, correctAnswerText } from './content';
import { PRO_UNITS } from '../data/proUnits';
import { DAY } from './dates';
import {
  advance, answer, defaultState, finish, isUnlocked, levelInfo, lessonStatus, nextLesson,
  startLesson, startQuick, startReview, startSpeaking, answer as answerFn, QUICK_SIZES,
} from './engine';
import { dueItems } from './srs';
import { bonusFor, BONUS_ORDER, BONUS_XP, finishBonus, lineBetween, makeGrid } from './bonus';
import { CATEGORIES, categoryDeck, CATEGORY_ROUND, cleanPair, finishGame, gameXp, OPPOSITES, oppositesDeck, pairsDeck, PAIRS_MIN, truefalseDeck } from './games';
import { hydrate } from './storage';
import type { AppState, Exercise } from '../types';

const T0 = new Date(2026, 11, 3, 9, 0, 0).getTime();
const BASIC_IDS = UNITS.filter((u) => u.section === 'basics').flatMap((u) => u.lessons.map((l) => l.id));
/** Estado novo do zero (começa pelos Fundamentos). */
const zero = (): AppState => ({ ...defaultState(), onboarded: true });
/** Estado novo com os Fundamentos já feitos (a maioria dos testes parte da unidade 1). */
const fresh = (): AppState => {
  const s = zero();
  return { ...s, completedLessons: Object.fromEntries(BASIC_IDS.map((id) => [id, { times: 1, lastAt: 0, perfect: true }])) };
};

/** Resposta correta (ou errada) para o exercício atual. */
function respond(s: AppState, correct: boolean, now: number) {
  const it = s.activeSession!.items[s.activeSession!.index];
  const ex = getExercise(it.exId)!;
  return advance(answer(s, { correct, given: correct ? correctAnswerText(ex) : 'xxx' }, now), now);
}

function playLesson(s: AppState, lessonId: string, now: number, wrongAt: number[] = []) {
  s = startLesson(s, lessonId, now);
  let i = 0;
  while (s.activeSession) {
    const src = s.activeSession.items[s.activeSession.index].source;
    s = respond(s, src === 'retry' ? true : !wrongAt.includes(i), now);
    if (src !== 'retry') i++;
  }
  return s;
}

describe('conteúdo', () => {
  it('tem a trilha completa (5 seções, 159 unidades) com lições completas', () => {
    expect(UNITS.length).toBe(159);
    // Fundamentos: 29 unidades no começo da trilha.
    expect(UNITS.slice(0, 131).every((u) => u.section === 'basics')).toBe(true);
    expect(UNITS.filter((u) => u.section === 'basics').length).toBe(131);
    for (const lv of ['A1', 'A2', 'B1', 'B2']) expect(UNITS.filter((u) => u.level === lv && !u.section).length).toBe(7);
    // Títulos de lição não se repetem na trilha.
    const titles = ALL_UNITS.flatMap((u) => u.lessons.map((l) => l.title));
    expect(new Set(titles).size).toBe(titles.length);
    // Trilha principal em ordem de nível (seções A1 → A2 → B1).
    const order = UNITS.map((u) => ['A1', 'A2', 'B1', 'B2'].indexOf(u.level));
    expect(order).toEqual([...order].sort((a, b) => a - b));
    for (const u of ALL_UNITS) {
      const core = u.lessons.filter((l) => l.kind === 'core');
      expect(core.length).toBeGreaterThanOrEqual(3);
      for (const l of u.lessons) expect(l.exercises.length).toBeGreaterThanOrEqual(6);
    }
  });

  it('tem 4 unidades profissionais independentes', () => {
    expect(PRO_UNITS.map((u) => u.id)).toEqual(['u4', 'u5', 'u6', 'u7']);
    for (const u of PRO_UNITS) {
      expect(u.track).toBe('pro');
      expect(u.lessons.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('ids únicos, respostas válidas e modelos aceitos', () => {
    const ids = allExerciseIds();
    expect(new Set(ids).size).toBe(ids.length);
    const check = (ex: Exercise) => {
      if ('options' in ex) {
        expect(ex.answer).toBeGreaterThanOrEqual(0);
        expect(ex.answer).toBeLessThan(ex.options.length);
        expect(new Set(ex.options).size).toBe(ex.options.length);
      }
      if (ex.type === 'build') expect(matchAnswer(ex.tiles.join(' '), [ex.tiles.join(' '), ...(ex.accept ?? [])])).not.toBeNull();
      if (ex.type === 'write') expect(matchAnswer(ex.model, [ex.model, ...(ex.accept ?? [])])).not.toBeNull();
      if (ex.type === 'fill') expect(ex.sentence).toContain('___');
      expect(ex.explain.length).toBeGreaterThan(10);
    };
    for (const u of ALL_UNITS) for (const l of u.lessons) for (const ex of l.exercises) {
      check(ex);
      if (ex.alt) { check(ex.alt); expect(ex.alt.type).toBe(ex.type); }
    }
  });

  it('cada lição alterna tipos de atividade', () => {
    for (const u of ALL_UNITS) for (const l of u.lessons) {
      expect(new Set(l.exercises.map((e) => e.type)).size).toBeGreaterThanOrEqual(5);
    }
  });
});

describe('checagem de respostas abertas', () => {
  it('ignora pontuação, maiúsculas e espaços', () => {
    expect(normalize('  A coffee,   PLEASE!! ')).toBe(normalize('a coffee please'));
  });
  it('trata contrações e aspas curvas', () => {
    expect(normalize('I don’t eat meat.')).toBe(normalize('I do not eat meat'));
    expect(normalize("I'm a bit late")).toBe(normalize('I am a bit late'));
    expect(normalize("Can't")).toBe(normalize('cannot'));
  });
  it('aceita variações previamente definidas e rejeita o resto', () => {
    const ex = getExercise('u2l1-5')!;
    if (ex.type !== 'write') throw new Error();
    const acc = [ex.model, ...(ex.accept ?? [])];
    expect(matchAnswer('is it far from here?', acc)).not.toBeNull();
    expect(matchAnswer('Is it FAR', acc)).not.toBeNull();
    expect(matchAnswer('it is far', acc)).toBeNull();
    expect(matchAnswer('', acc)).toBeNull();
  });
});

describe('fala', () => {
  it('toda fase termina com um exercício de fala', () => {
    for (const u of ALL_UNITS) for (const l of u.lessons) {
      const last = l.exercises[l.exercises.length - 1];
      expect(last.type).toBe('speak');
    }
  });
  it('aceita a frase com pequenas falhas do reconhecimento e marca o que faltou', () => {
    const t = "I'd like a coffee with milk, please.";
    expect(checkSpeech('I would like a coffee with milk please', t).ok).toBe(true);
    expect(checkSpeech('I like a coffee with milk please', t).ok).toBe(true); // 1 falha em 8 palavras
    const r = checkSpeech('a coffee please', t);
    expect(r.ok).toBe(false);
    expect(r.words.filter((w) => !w.hit).map((w) => w.w)).toEqual(["I'd", 'like', 'with', 'milk,']);
    expect(checkSpeech('', t).ok).toBe(false);
    expect(checkSpeech('Thank you', 'Thank you.').ok).toBe(true);
    expect(checkSpeech('Thank', 'Thank you.').ok).toBe(false);
  });
  it('treino de fala usa só exercícios de fala e dá conquista pelo microfone', () => {
    let s = playLesson(fresh(), 'u1l1', T0);
    s = startSpeaking(s, T0 + 1000);
    const items = s.activeSession!.items;
    expect(items.length).toBeGreaterThan(0);
    for (const it of items) expect(getExercise(it.exId)!.type).toBe('speak');
    s = answerFn(s, { correct: true, given: 'x', usedMic: true }, T0 + 2000);
    expect(s.achievements.good_voice).toBeTruthy();
  });
});

describe('diagnóstico', () => {
  it('sugere níveis coerentes', () => {
    const all = Object.fromEntries(DIAGNOSTIC.map((q) => [q.id, true]));
    const none = Object.fromEntries(DIAGNOSTIC.map((q) => [q.id, false]));
    expect(suggestLevel(all)).toBe('B1');
    expect(suggestLevel(none)).toBe('A1');
    expect(suggestLevel({ d1: true, d2: true, d3: true, d4: false })).toBe('A2');
  });
});

describe('progresso e desbloqueio', () => {
  it('quem começa do zero passa pelos Fundamentos, mesmo se já avançou no A1', () => {
    let s = zero();
    expect(nextLesson(s)?.lesson.id).toBe('u33l1');
    expect(isUnlocked(s, 'u33l2')).toBe(false);
    expect(isUnlocked(s, 'u1l1')).toBe(false);
    s = playLesson(s, 'u33l1', T0);
    expect(nextLesson(s)?.lesson.id).toBe('u33l2');
    // Progresso antigo no A1, sem os Fundamentos: tudo aberto, e o básico vem primeiro.
    const old: AppState = { ...zero(), completedLessons: { u1l1: { times: 1, lastAt: T0, perfect: true }, u1l2: { times: 1, lastAt: T0, perfect: true } } };
    expect(isUnlocked(old, 'u35l2')).toBe(true);
    expect(nextLesson(old)?.lesson.id).toBe('u33l1');
    // Quem começa no A2 não é puxado de volta.
    expect(nextLesson({ ...zero(), startLevel: 'A2' })?.lesson.id).toBe('u2l1');
  });

  it('libera a próxima fase ao concluir a anterior', () => {
    let s = fresh();
    expect(isUnlocked(s, 'u1l1')).toBe(true);
    expect(isUnlocked(s, 'u1l2')).toBe(false);
    s = playLesson(s, 'u1l1', T0);
    expect(lessonStatus(s, 'u1l1')).toBe('done');
    expect(isUnlocked(s, 'u1l2')).toBe(true);
    expect(nextLesson(s)?.lesson.id).toBe('u1l2');
  });

  it('começar no A2 libera a unidade 1 e aponta para a unidade 2', () => {
    const s = { ...fresh(), startLevel: 'A2' as const };
    expect(nextLesson(s)?.lesson.id).toBe('u2l1');
    expect(isUnlocked(s, 'u1l3')).toBe(true);
    expect(isUnlocked(s, 'u2l2')).toBe(false);
  });

  it('fase bônus de trabalho não bloqueia a trilha e some se desligada', () => {
    let s: AppState = { ...fresh(), startLevel: 'A2' };
    s = playLesson(s, 'u2l1', T0);
    s = playLesson(s, 'u2l2', T0);
    expect(isUnlocked(s, 'u2w')).toBe(true);
    expect(isUnlocked(s, 'u2l3')).toBe(true);
    s = { ...s, prefs: { ...s.prefs, workTheme: false } };
    expect(nextLesson(s)?.lesson.id).toBe('u2l3');
  });

  it('fases novas seguem a ordem e não bloqueiam quem já avançou', () => {
    let s = fresh();
    for (const id of ['u1l1', 'u1l2', 'u1l3']) s = playLesson(s, id, T0);
    expect(nextLesson(s)?.lesson.id).toBe('u1l4');
    expect(isUnlocked(s, 'u2l1')).toBe(false);
    // Progresso antigo: já tinha feito a u2l1 antes de a farmácia existir.
    const old: AppState = { ...s, completedLessons: { ...s.completedLessons, u2l1: { times: 1, lastAt: T0, perfect: true } } };
    expect(isUnlocked(old, 'u1l4')).toBe(true);
    expect(isUnlocked(old, 'u2l1')).toBe(true);
    expect(isUnlocked(old, 'u2l2')).toBe(true);
    // Continua de onde parou; a fase nova fica aberta no mapa.
    expect(nextLesson(old)?.lesson.id).toBe('u2l2');
    expect(lessonStatus(old, 'u1l4')).toBe('open');
  });

  it('trilha profissional abre por unidade, sem travar a trilha básica', () => {
    let s = fresh();
    expect(nextLesson(s)?.lesson.id).toBe('u1l1');
    for (const id of ['u4l1', 'u5l1', 'u6l1', 'u7l1']) expect(isUnlocked(s, id)).toBe(true);
    expect(isUnlocked(s, 'u7l2')).toBe(false);
    s = playLesson(s, 'u7l1', T0);
    expect(isUnlocked(s, 'u7l2')).toBe(true);
    expect(isUnlocked(s, 'u7l3')).toBe(false);
    expect(nextLesson(s)?.lesson.id).toBe('u1l1');
    // Prática rápida não puxa fases profissionais ainda não feitas.
    const q = startQuick(s, 10, T0 + 5000);
    for (const it of q.activeSession!.items) expect(['u4l', 'u5l', 'u6l', 'u7l2', 'u7l3'].some((p) => it.baseId.startsWith(p))).toBe(false);
    // Desligado, some da trilha.
    const off = { ...s, prefs: { ...s.prefs, workTheme: false } };
    expect(nextLesson(off)?.lesson.id).toBe('u1l1');
  });

  it('lição concluída pode ser repetida', () => {
    let s = playLesson(fresh(), 'u1l1', T0);
    s = startLesson(s, 'u1l1', T0 + 1000);
    expect(s.activeSession?.lessonId).toBe('u1l1');
  });
});

describe('sessão salva e retomada', () => {
  it('o estado após cada resposta sobrevive a JSON (recarregar a página)', () => {
    let s = startLesson(fresh(), 'u1l1', T0);
    s = respond(s, true, T0);
    s = respond(s, true, T0);
    const it = s.activeSession!.items[2];
    s = answer(s, { correct: true, given: correctAnswerText(getExercise(it.exId)!) }, T0);
    const reloaded: AppState = JSON.parse(JSON.stringify(s));
    expect(reloaded.activeSession?.index).toBe(2);
    expect(reloaded.activeSession?.pending?.correct).toBe(true);
    const after = advance(reloaded, T0);
    expect(after.activeSession?.index).toBe(3);
  });
});

describe('recompensa', () => {
  it('concede XP uma única vez por sessão', () => {
    const s = playLesson(fresh(), 'u1l1', T0);
    const xp = s.xp;
    expect(xp).toBeGreaterThan(0);
    expect(s.lastResult?.xpEarned).toBe(xp);
    // Simula recarregar na tela de conclusão e tentar concluir de novo a mesma sessão.
    const replay = finish({ ...s, activeSession: { ...startLesson(fresh(), 'u1l1', T0).activeSession!, id: s.lastResult!.sessionId } }, T0 + 5000);
    expect(replay.xp).toBe(xp);
    expect(replay.completedLessons.u1l1.times).toBe(1);
    const reloaded: AppState = JSON.parse(JSON.stringify(s));
    expect(reloaded.view.name).toBe('bonus');
    expect(reloaded.xp).toBe(xp);
  });

  it('respostas extras não são aceitas depois de responder', () => {
    let s = startLesson(fresh(), 'u1l1', T0);
    s = answer(s, { correct: true, given: 'a' }, T0);
    const again = answer(s, { correct: true, given: 'a' }, T0);
    expect(again).toBe(s);
  });

  it('sequência de dias, meta diária e nível', () => {
    let s = { ...fresh(), prefs: { ...fresh().prefs, dailyGoal: 10 } };
    s = playLesson(s, 'u1l1', T0);
    expect(s.streak.count).toBe(1);
    expect(s.achievements.daily_goal).toBeDefined();
    s = playLesson(s, 'u1l2', T0 + DAY);
    expect(s.streak.count).toBe(2);
    s = playLesson(s, 'u1l3', T0 + 4 * DAY);
    expect(s.streak.count).toBe(1);
    expect(s.streak.best).toBe(2);
    expect(levelInfo(0).level).toBe(1);
    expect(levelInfo(50).level).toBe(2);
    expect(levelInfo(124).level).toBe(2);
  });
});

describe('revisão espaçada', () => {
  it('um erro reaparece na revisão, com variante, e o intervalo cresce', () => {
    let s = playLesson(fresh(), 'u1l1', T0, [0]); // erra o 1º exercício
    expect(s.errors['u1l1-1']).toBeDefined();
    expect(s.lastResult?.toReview).toContain('u1l1-1');
    // Houve retry na própria sessão: total = primeiras tentativas (7 exercícios + 1 de fala)
    expect(s.lastResult?.total).toBe(8);
    expect(dueItems(s.errors, T0 + 1000).map((i) => i.baseId)).toContain('u1l1-1');

    s = startReview(s, T0 + 60_000);
    const item = s.activeSession!.items[0];
    expect(item.baseId).toBe('u1l1-1');
    expect(item.exId).toBe('u1l1-1-alt'); // outra frase
    s = respond(s, true, T0 + 60_000);
    expect(s.achievements.comeback).toBeDefined();
    expect(s.errors['u1l1-1'].box).toBe(1);
    expect(s.errors['u1l1-1'].due).toBe(T0 + 60_000 + DAY);
    expect(s.lastResult?.kind).toBe('review');
    // Ainda não vence: não aparece como pendente hoje.
    expect(dueItems(s.errors, T0 + 2 * 60_000)).toHaveLength(0);
    expect(dueItems(s.errors, T0 + 60_000 + DAY)).toHaveLength(1);
  });

  it('erros antigos entram em sessões futuras (lição e prática rápida)', () => {
    let s = playLesson(fresh(), 'u1l1', T0, [0, 1]);
    s = startLesson(s, 'u1l2', T0 + 1000);
    expect(s.activeSession!.items.filter((i) => i.source === 'review').length).toBe(2);
    s = startQuick({ ...s, activeSession: null }, 3, T0 + 2000);
    expect(s.activeSession!.items).toHaveLength(QUICK_SIZES[3]);
    expect(s.activeSession!.items.some((i) => i.source === 'review')).toBe(true);
  });

  it('prática rápida ajusta o tamanho ao tempo', () => {
    const s = playLesson(fresh(), 'u1l1', T0);
    for (const m of [3, 5, 10]) {
      expect(startQuick(s, m, T0 + 1).activeSession!.items).toHaveLength(QUICK_SIZES[m]);
    }
  });
});

describe('jogos', () => {
  const played = (ids: string[]) => {
    let s = zero();
    for (const id of ids) s = playLesson(s, id, T0);
    return s;
  };

  it('Certo ou errado: baralho equilibrado, com correção e explicação', () => {
    const { deck, source } = truefalseDeck(played(['u1l1', 'u1l2']), 'x');
    expect(deck.length).toBeGreaterThanOrEqual(60);
    expect(source.onlyDone).toBe(false); // poucas fases: completa com as próximas
    const right = deck.filter((i) => i.correct).length;
    expect(right / deck.length).toBeGreaterThan(0.3);
    expect(right / deck.length).toBeLessThan(0.7);
    for (const i of deck) {
      expect(i.fix && i.explain && i.line).toBeTruthy();
      if (i.correct) expect(i.text).toBe(i.fix);
      else expect(i.text).not.toBe(i.fix);
      expect(getExercise(i.baseId)?.type).toBe('dialogue');
    }
  });

  it('Pares: expressões limpas, sem repetição, e funciona para quem está começando', () => {
    for (const s of [fresh(), played(['u1l1', 'u1l2', 'u1l3'])]) {
      const { deck } = pairsDeck(s, 'y');
      expect(deck.length).toBeGreaterThanOrEqual(PAIRS_MIN);
      expect(new Set(deck.map((p) => p.key)).size).toBe(deck.length);
      for (const p of deck) {
        expect(p.pt.length).toBeGreaterThanOrEqual(2);
        expect(p.pt.length).toBeLessThanOrEqual(34);
        expect(p.pt).not.toMatch(/[“”(]/);
        expect(getExercise(p.baseId)).toBeTruthy();
      }
    }
    expect(cleanPair('Next door', 'na casa (ou apartamento) ao lado')).toEqual({ en: 'Next door', pt: 'na casa ao lado' });
    expect(cleanPair('How are you?', 'como vai? Responda com')).toEqual({ en: 'How are you?', pt: 'como vai?' });
    expect(cleanPair("I'll", 'I will')).toBeNull();
    expect(cleanPair('Mine', 'meu/minha, sem substantivo depois')?.pt).toBe('meu/minha');
    expect(cleanPair('Sure!', 'claro! Resposta curta e simpática')?.pt).toBe('claro!');
  });

  it('fim de jogo: XP uma vez, recorde, sequência e erros na revisão', () => {
    const s0 = played(['u1l1']);
    const o = { id: 'g1', game: 'truefalse' as const, score: 9, answered: 12, wrongBaseIds: ['u1l2-4', 'u1l2-4'] };
    const s1 = finishGame(s0, o, T0 + 1000);
    expect(s1.xp).toBe(s0.xp + gameXp(9, 12));
    expect(gameXp(9, 12)).toBe(7);
    expect(s1.games.best.truefalse).toBe(9);
    expect(s1.games.played).toBe(1);
    expect(s1.errors['u1l2-4'].wrongs).toBe(1);
    expect(s1.achievements.quick_mind).toBeTruthy();
    expect(finishGame(s1, o, T0 + 2000)).toBe(s1); // mesma partida não paga de novo
    const s2 = finishGame(s1, { ...o, id: 'g2', score: 4 }, T0 + 3000);
    expect(s2.games.best.truefalse).toBe(9);
    expect(finishGame(s0, { ...o, id: 'g3', answered: 0, score: 0, wrongBaseIds: [] }, T0).xp).toBe(s0.xp);
    // Chutar rápido não rende XP sem limite nem enche a revisão.
    expect(gameXp(200, 400)).toBe(15);
    const many = Array.from({ length: 30 }, (_, i) => `u1l1-${(i % 6) + 1}`).concat(['u1l2-1', 'u1l2-2', 'u1l2-3', 'u1l2-4', 'u1l2-5', 'u1l3-1']);
    const s4 = finishGame(fresh(), { ...o, id: 'g4', wrongBaseIds: many }, T0);
    expect(Object.keys(s4.errors).length).toBe(10);
    // Sobrevive a JSON (recarregar) e a estados antigos sem o campo de jogos.
    const old = JSON.parse(JSON.stringify(s2));
    delete old.games;
    expect(hydrate(old).games.best).toEqual({ truefalse: 0, pairs: 0, category: 0, opposites: 0 });
  });
});

describe('Caça-categoria e Opostos em dupla', () => {
  it('nenhuma palavra pertence a duas categorias', () => {
    const seen = new Map<string, string>();
    for (const c of CATEGORIES) {
      expect(c.words.length).toBeGreaterThanOrEqual(CATEGORY_ROUND + 1);
      for (const w of c.words) {
        expect(seen.get(w.toLowerCase()), `${w} em ${c.id} e ${seen.get(w.toLowerCase())}`).toBeUndefined();
        seen.set(w.toLowerCase(), c.id);
      }
    }
  });

  it('cada rodada tem alvos de sobra e distrações de outras categorias', () => {
    const rounds = categoryDeck('seed-x');
    expect(rounds.length).toBeGreaterThanOrEqual(CATEGORIES.length);
    for (const r of rounds) {
      const targets = r.drops.filter((d) => d.target);
      expect(targets.length).toBeGreaterThanOrEqual(CATEGORY_ROUND + 1);
      for (const d of r.drops) expect(r.cat.words.includes(d.word)).toBe(d.target);
    }
    expect(categoryDeck('seed-x')).toEqual(rounds);
  });

  it('opostos: pares únicos, sem palavra oposta a si mesma, e todo o baralho usado', () => {
    const keys = new Set(OPPOSITES.map(([a, b]) => `${a}|${b}`));
    expect(keys.size).toBe(OPPOSITES.length);
    for (const [a, b] of OPPOSITES) expect(a).not.toBe(b);
    const deck = oppositesDeck('s1');
    expect(deck.length).toBe(OPPOSITES.length);
    for (const p of deck) expect(OPPOSITES.some(([a, b]) => (a === p.en && b === p.pt) || (b === p.en && a === p.pt))).toBe(true);
  });

  it('jogos sem fase ligada não mandam nada para a revisão', () => {
    const s0 = defaultState();
    const before = Object.keys(s0.errors).length;
    const s1 = finishGame(s0, { id: 'g-cat', game: 'category', score: 8, answered: 10, wrongBaseIds: ['', ''] }, T0 + 1000);
    expect(Object.keys(s1.errors)).toHaveLength(before);
    expect(s1.games.best.category).toBe(8);
  });
});


describe('jogo bônus da fase', () => {
  const ids = ALL_UNITS.flatMap((u) => u.lessons.map((l) => l.id));
  it('toda fase tem um jogo, e os seis aparecem revezando', () => {
    const kinds: Record<string, number> = {};
    for (const id of ids) {
      const b = bonusFor(id);
      expect(b, id).not.toBeNull();
      kinds[b!.kind] = (kinds[b!.kind] ?? 0) + 1;
      // Sem palavra ou tradução repetida no mesmo jogo.
      expect(new Set(b!.words.map((w) => w.key)).size).toBe(b!.words.length);
      expect(new Set(b!.words.map((w) => w.pt.toLowerCase())).size).toBe(b!.words.length);
      if (b!.kind === 'wordsearch' || b!.kind === 'scramble' || b!.kind === 'hangman') for (const w of b!.words) expect(/^[A-Za-z]{3,8}$/.test(w.en), w.en).toBe(true);
      if (b!.kind === 'listen') expect(b!.extra.length + b!.words.length).toBeGreaterThanOrEqual(4);
    }
    for (const k of BONUS_ORDER) expect(kinds[k], k).toBeGreaterThan(10);
  });

  it('caça-palavras: toda palavra está na grade, em linha reta', () => {
    for (const id of ids) {
      const b = bonusFor(id)!;
      if (b.kind !== 'wordsearch') continue;
      const g = makeGrid(b.words, id);
      for (const p of g.placed) expect(p.cells.map(([y, x]) => g.letters[y][x]).join('')).toBe(p.word.en.toUpperCase());
    }
    expect(lineBetween([0, 0], [0, 3])).toHaveLength(4);
    expect(lineBetween([0, 0], [2, 3])).toBeNull();
  });

  it('XP do jogo: uma vez só, e pular não dá XP', () => {
    const s = playLesson(fresh(), 'u1l1', T0);
    expect(s.view.name).toBe('bonus');
    const skip = finishBonus(s, false, T0 + 1000);
    expect(skip.xp).toBe(s.xp);
    expect(skip.view.name).toBe('result');
    const play = finishBonus(s, true, T0 + 1000);
    expect(play.xp).toBe(s.xp + BONUS_XP);
    expect(play.lastResult?.bonusXp).toBe(BONUS_XP);
    expect(finishBonus(play, true, T0 + 2000).xp).toBe(play.xp);
  });
});
