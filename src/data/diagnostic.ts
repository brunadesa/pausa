import type { Level } from '../types';

/** Diagnóstico curto: 2 perguntas por nível. Edite livremente. */
export interface DiagnosticQuestion {
  id: string;
  level: Level;
  instruction: string;
  prompt: string;
  options: string[];
  answer: number;
}

export const DIAGNOSTIC: DiagnosticQuestion[] = [
  { id: 'd1', level: 'A1', instruction: 'O que significa?', prompt: 'Can I have a coffee, please?', options: ['Pode me ver um café, por favor?', 'Você gosta de café?', 'Onde fica o café?'], answer: 0 },
  { id: 'd2', level: 'A1', instruction: 'Complete a frase.', prompt: 'She ___ from Brazil.', options: ['is', 'are', 'am'], answer: 0 },
  { id: 'd3', level: 'A2', instruction: 'Complete a frase.', prompt: 'I ___ to the beach last weekend.', options: ['went', 'go', 'gone'], answer: 0 },
  { id: 'd4', level: 'A2', instruction: 'O que significa?', prompt: 'Turn left at the corner.', options: ['Vire à esquerda na esquina.', 'Vire à direita na esquina.', 'Siga reto até a esquina.'], answer: 0 },
  { id: 'd5', level: 'B1', instruction: 'Complete a frase.', prompt: "I've lived here ___ 2019.", options: ['since', 'for', 'during'], answer: 0 },
  { id: 'd6', level: 'B1', instruction: 'O que a pessoa quer?', prompt: 'Something came up. Can we push it to next week?', options: ['Adiar para a semana que vem', 'Antecipar o encontro', 'Confirmar o encontro'], answer: 0 },
];

/** Sugere o nível a partir dos acertos (por nível). */
export function suggestLevel(correctById: Record<string, boolean>): Level {
  const score = (lvl: Level) => DIAGNOSTIC.filter((q) => q.level === lvl && correctById[q.id]).length;
  const a1 = score('A1');
  const a2 = score('A2');
  const b1 = score('B1');
  if (a1 === 2 && a2 === 2 && b1 >= 1) return 'B1';
  if (a1 >= 1 && a2 >= 1 && a1 + a2 >= 3) return 'A2';
  return 'A1';
}
