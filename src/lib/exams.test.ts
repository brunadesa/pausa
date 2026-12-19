import { describe, expect, it } from 'vitest';
import { defaultState } from './engine';
import { buildStages } from './stages';
import { buildMonthlyExam, buildStageExam, finishExam, monthlyStatus, MONTHLY_QUESTIONS, STAGE_QUESTIONS } from './exams';
import { ALL_UNITS, isPro } from './content';

const NOW = new Date(2026, 11, 19, 10).getTime();
const D = 86400000;

describe('provas', () => {
  const stages = buildStages(defaultState());

  it('prova de etapa: 20 questões sem repetir, de várias unidades e com escrita', () => {
    const qs = buildStageExam(stages[0], 1);
    expect(qs).toHaveLength(STAGE_QUESTIONS);
    expect(new Set(qs.map((q) => q.baseId)).size).toBe(STAGE_QUESTIONS);
    expect(new Set(qs.map((q) => q.unit.id)).size).toBeGreaterThanOrEqual(6);
    expect(qs.filter((q) => q.skill === 'writing').length).toBeGreaterThanOrEqual(6);
    expect(qs.every((q) => q.unit && stages[0].units.some((u) => u.unit.id === q.unit.id))).toBe(true);
  });

  it('prova do mês: só fases concluídas e libera a cada 30 dias', () => {
    const core = ALL_UNITS.filter((u) => !isPro(u)).flatMap((u) => u.lessons.filter((l) => l.kind === 'core'));
    let s = defaultState();
    expect(monthlyStatus(s, NOW).available).toBe(false);
    const done = Object.fromEntries(core.slice(0, 30).map((l, i) => [l.id, { times: 1, lastAt: NOW - i * D, perfect: true }]));
    s = { ...s, completedLessons: done };
    expect(monthlyStatus(s, NOW).available).toBe(true);
    const qs = buildMonthlyExam(s, NOW);
    expect(qs).toHaveLength(MONTHLY_QUESTIONS);
    const ids = new Set(core.slice(0, 30).flatMap((l) => l.exercises.map((e) => e.id)));
    expect(qs.every((q) => ids.has(q.baseId))).toBe(true);
    const answers = qs.map((q, i) => ({ q, correct: i % 2 === 0, given: 'x' }));
    s = finishExam(s, 'monthly', 'Prova do mês', answers, NOW);
    expect(s.exams.history).toHaveLength(1);
    expect(Object.keys(s.errors)).toHaveLength(MONTHLY_QUESTIONS / 2);
    expect(monthlyStatus(s, NOW + 29 * D).available).toBe(false);
    expect(monthlyStatus(s, NOW + 30 * D).available).toBe(true);
  });

  it('guarda a melhor nota da etapa', () => {
    const qs = buildStageExam(stages[0], 2);
    let s = defaultState();
    s = finishExam(s, 'stage', 'Etapa 1', qs.map((q, i) => ({ q, correct: i < 15, given: '' })), NOW, stages[0].key);
    s = finishExam(s, 'stage', 'Etapa 1', qs.map((q, i) => ({ q, correct: i < 10, given: '' })), NOW, stages[0].key);
    expect(s.exams.stages[stages[0].key]).toMatchObject({ best: 75, tries: 2 });
  });
});
