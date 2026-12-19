import type { AppState } from '../types';
import { defaultState } from './engine';

export const STORAGE_KEY = 'pausa-english:v1';
const SAVED_AT_KEY = 'pausa-english:savedAt';

/** Completa campos ausentes e corrige telas sem dados. */
export function hydrate(saved: Partial<AppState> | null): AppState {
  const base = defaultState();
  if (!saved) return base;
  const merged: AppState = {
    ...base,
    ...saved,
    prefs: { ...base.prefs, ...saved.prefs },
    streak: { ...base.streak, ...saved.streak },
    stats: { ...base.stats, ...saved.stats },
    cards: { ...saved.cards },
    exams: { stages: { ...saved.exams?.stages }, history: [...(saved.exams?.history ?? [])] },
    games: { ...base.games, ...saved.games, best: { ...base.games.best, ...saved.games?.best } },
  };
  if (merged.view.name === 'session' && !merged.activeSession) merged.view = { name: 'home' };
  if ((merged.view.name === 'result' || merged.view.name === 'bonus') && !merged.lastResult) merged.view = { name: 'home' };
  return merged;
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return hydrate(raw ? (JSON.parse(raw) as Partial<AppState>) : null);
  } catch {
    return defaultState();
  }
}

export function localSavedAt(): number {
  try {
    return Number(localStorage.getItem(SAVED_AT_KEY)) || 0;
  } catch {
    return 0;
  }
}

export function saveState(state: AppState, savedAt = Date.now()) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(SAVED_AT_KEY, String(savedAt));
  } catch {
    /* armazenamento cheio ou bloqueado: segue sem salvar localmente */
  }
}
