/** Conquistas — ligadas ao aprendizado. A lógica de desbloqueio fica em lib/engine.ts. */
export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: 'step' | 'chat' | 'turn' | 'ear' | 'cup' | 'goal' | 'flame' | 'star' | 'flag' | 'brain' | 'mic' | 'bolt';
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first_lesson', title: 'Primeiro passo', description: 'Concluir a primeira fase.', icon: 'step' },
  { id: 'first_dialogue', title: 'Boa conversa', description: 'Acertar seu primeiro diálogo.', icon: 'chat' },
  { id: 'comeback', title: 'Virada', description: 'Acertar na revisão algo que você tinha errado.', icon: 'turn' },
  { id: 'good_voice', title: 'Em voz alta', description: 'Acertar um exercício de fala pelo microfone.', icon: 'mic' },
  { id: 'good_ear', title: 'Bom ouvido', description: 'Acertar um exercício de escuta com áudio.', icon: 'ear' },
  { id: 'coffee_break', title: 'Pausa produtiva', description: 'Concluir uma prática rápida.', icon: 'cup' },
  { id: 'daily_goal', title: 'Meta do dia', description: 'Bater a meta diária de XP.', icon: 'goal' },
  { id: 'streak_3', title: 'Três dias seguidos', description: 'Praticar três dias em sequência.', icon: 'flame' },
  { id: 'perfect', title: 'Sem tropeços', description: 'Concluir uma fase sem errar nada.', icon: 'star' },
  { id: 'unit_done', title: 'Unidade completa', description: 'Concluir todas as fases principais de uma unidade.', icon: 'flag' },
  { id: 'quick_mind', title: 'Raciocínio rápido', description: 'Concluir um jogo de 60 segundos.', icon: 'bolt' },
  { id: 'review_done', title: 'Memória em dia', description: 'Concluir uma sessão de revisão.', icon: 'brain' },
];

export const ACHIEVEMENT_BY_ID = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.id, a]));
