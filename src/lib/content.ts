import { UNITS } from '../data/units';
import { PRO_UNITS } from '../data/proUnits';
import type { Exercise, Lesson, SpeakExercise, Unit, WriteExercise } from '../types';

export interface LessonRef {
  lesson: Lesson;
  unit: Unit;
  unitIndex: number;
  lessonIndex: number;
}

const SPEAK_EXPLAIN =
  'Ouça o modelo, repita no mesmo ritmo e tente de novo. As palavras marcadas em coral são as que eu não reconheci na sua fala.';

function speakFrom(id: string, w: WriteExercise | undefined, read: boolean): SpeakExercise | undefined {
  if (!w?.example) return undefined;
  const { en, pt } = w.example;
  return {
    id,
    type: 'speak',
    instruction: read ? 'Leia a frase em voz alta.' : 'Diga em inglês, em voz alta.',
    text: en,
    source: pt,
    explain: SPEAK_EXPLAIN,
  };
}

/**
 * Cada fase ganha um exercício de fala no fim. Se a fase não tiver um
 * exercício `speak` escrito à mão, ele é montado a partir do exemplo do
 * exercício de escrita (frase nova, mesmo ponto de ensino).
 */
function withSpeaking(unit: Unit): Unit {
  return {
    ...unit,
    lessons: unit.lessons.map((lesson): Lesson => {
      if (lesson.exercises.some((e) => e.type === 'speak')) return lesson;
      const w = lesson.exercises.find((e): e is WriteExercise => e.type === 'write');
      const read = unit.englishLevel === 0;
      const sp = speakFrom(`${lesson.id}-fala`, w, read);
      if (!sp) return lesson;
      const alt = speakFrom(`${lesson.id}-fala-alt`, w?.alt as WriteExercise | undefined, read);
      return { ...lesson, exercises: [...lesson.exercises, alt ? { ...sp, alt } : sp] };
    }),
  };
}

/** Todas as unidades: trilha básica + inglês profissional. */
export const ALL_UNITS: Unit[] = [...UNITS, ...PRO_UNITS].map(withSpeaking);
export const isPro = (u: Unit) => u.track === 'pro';

const exerciseMap = new Map<string, Exercise>();
const exerciseLesson = new Map<string, LessonRef>();
const lessonMap = new Map<string, LessonRef>();

ALL_UNITS.forEach((unit, unitIndex) => {
  unit.lessons.forEach((lesson, lessonIndex) => {
    const ref = { lesson, unit, unitIndex, lessonIndex };
    lessonMap.set(lesson.id, ref);
    for (const ex of lesson.exercises) {
      exerciseMap.set(ex.id, ex);
      exerciseLesson.set(ex.id, ref);
      if (ex.alt) {
        exerciseMap.set(ex.alt.id, ex.alt);
        exerciseLesson.set(ex.alt.id, ref);
      }
    }
  });
});

export const getExercise = (id: string) => exerciseMap.get(id);
export const getLesson = (id: string) => lessonMap.get(id);
export const lessonOfExercise = (id: string) => exerciseLesson.get(id);
export const allExerciseIds = () => [...exerciseMap.keys()];

/** Lições na ordem da trilha. Sem o tema de trabalho, ficam de fora os bônus e a trilha profissional. */
export function pathLessons(includeWork: boolean): LessonRef[] {
  const out: LessonRef[] = [];
  for (const ref of lessonMap.values()) {
    if ((ref.lesson.kind === 'work' || isPro(ref.unit)) && !includeWork) continue;
    out.push(ref);
  }
  return out;
}

/** Texto da resposta correta, para exibir na correção. */
export function correctAnswerText(ex: Exercise): string {
  switch (ex.type) {
    case 'choice':
    case 'dialogue':
    case 'listen':
      return ex.options[ex.answer];
    case 'fill':
      return ex.sentence.replace('___', ex.options[ex.answer]);
    case 'build':
      return ex.tiles.join(' ') + (ex.end ?? '');
    case 'write':
      return ex.model;
    case 'speak':
      return ex.text;
  }
}

/** Rótulo curto do exercício (lista de revisão / resumo). */
export function exerciseLabel(ex: Exercise): string {
  switch (ex.type) {
    case 'choice':
      return ex.prompt ?? ex.context ?? ex.instruction;
    case 'fill':
      return ex.sentence;
    case 'build':
    case 'write':
      return ex.source;
    case 'dialogue':
      return ex.lines[ex.lines.length - 1].text;
    case 'listen':
      return ex.audio;
    case 'speak':
      return ex.source ?? ex.text;
  }
}

export const TYPE_LABEL: Record<Exercise['type'], { pt: string; en: string }> = {
  choice: { pt: 'Compreensão', en: 'Choose the right answer' },
  fill: { pt: 'Vocabulário em contexto', en: 'Complete the sentence' },
  build: { pt: 'Montar frase', en: 'Build the sentence' },
  write: { pt: 'Escrita curta', en: 'Write it in English' },
  dialogue: { pt: 'Diálogo', en: 'Choose your reply' },
  listen: { pt: 'Escuta', en: 'Listen and answer' },
  speak: { pt: 'Fala', en: 'Say it out loud' },
};
