import { describe, expect, it } from 'vitest';
import { defaultState } from './engine';
import { buildStages } from './stages';
import { gradeCard, sessionCards, stageCards, stageMemory } from './cards';

const NOW = new Date(2026, 11, 19, 10).getTime();

describe('cartões das etapas', () => {
  const s0 = defaultState();
  const stages = buildStages(s0);
  const st = stages[0];
  const cards = stageCards(st);

  it('cada etapa tem cartões com português e inglês', () => {
    expect(cards.length).toBeGreaterThan(20);
    for (const c of cards) expect(c.pt && c.en).toBeTruthy();
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length);
  });

  it('só libera cartões de fases concluídas', () => {
    expect(sessionCards(s0, stages, NOW)).toHaveLength(0);
    const s1 = { ...s0, completedLessons: { [cards[0].lessonId]: { times: 1, lastAt: NOW, perfect: true } } };
    const sess = sessionCards(s1, stages, NOW);
    expect(sess.length).toBeGreaterThan(0);
    expect(sess.every((c) => c.lessonId === cards[0].lessonId)).toBe(true);
  });

  it('intervalos de 1, 3, 7, 15 e 30 dias; esquecer volta amanhã', () => {
    let s = defaultState();
    const id = cards[0].id;
    const dues: string[] = [];
    for (let i = 0; i < 6; i++) {
      s = gradeCard(s, id, true, NOW);
      dues.push(s.cards[id].due);
    }
    expect(dues).toEqual(['2026-12-20', '2026-12-22', '2026-12-26', '2027-01-03', '2027-01-18', '2027-01-18']);
    s = gradeCard(s, id, false, NOW);
    expect(s.cards[id]).toMatchObject({ box: 0, due: '2026-12-20' });
  });

  it('domínio e cartões para hoje', () => {
    const lessonId = cards[0].lessonId;
    let s = { ...defaultState(), completedLessons: { [lessonId]: { times: 1, lastAt: NOW, perfect: true } } };
    const mine = cards.filter((c) => c.lessonId === lessonId);
    for (const c of mine) for (let i = 0; i < 5; i++) s = gradeCard(s, c.id, true, NOW);
    expect(stageMemory(s, st, NOW).mastery).toBe(1);
    expect(stageMemory(s, st, NOW + 31 * 86400000).due).toBe(mine.length);
  });
});

describe('frases dos blocos', () => {
  it('repõe vírgulas comuns', async () => {
    const { tilesSentence } = await import('./cards');
    expect(tilesSentence(['Hi', "I'm", 'Ana'], '.')).toBe("Hi, I'm Ana.");
    expect(tilesSentence(['A', 'coffee', 'please'], '.')).toBe('A coffee, please.');
    expect(tilesSentence(['i', 'like', 'tea'], '.')).toBe('I like tea.');
  });
});
