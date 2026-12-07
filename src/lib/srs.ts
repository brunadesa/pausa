import type { ReviewItem } from '../types';
import { DAY } from './dates';

/** Intervalo (em dias) depois de cada acerto na revisão: caixa 1→1d, 2→3d, 3→7d, 4→16d, 5 = dominado. */
export const INTERVALS = [0, 1, 3, 7, 16];
export const MASTERED_BOX = 5;

export function recordWrong(item: ReviewItem | undefined, baseId: string, now: number): ReviewItem {
  return {
    baseId,
    box: 0,
    due: now,
    wrongs: (item?.wrongs ?? 0) + 1,
    reviews: item?.reviews ?? 0,
    lastWrongAt: now,
    mastered: false,
  };
}

/** Acerto em revisão. Só avança a caixa se o item já estava vencido. */
export function recordReviewCorrect(item: ReviewItem, now: number): ReviewItem {
  if (item.due > now) return { ...item, reviews: item.reviews + 1 };
  const box = item.box + 1;
  if (box >= MASTERED_BOX) return { ...item, box: MASTERED_BOX, reviews: item.reviews + 1, mastered: true, due: Number.MAX_SAFE_INTEGER };
  return { ...item, box, reviews: item.reviews + 1, due: now + INTERVALS[box] * DAY };
}

export function dueItems(errors: Record<string, ReviewItem>, now: number): ReviewItem[] {
  return Object.values(errors)
    .filter((i) => !i.mastered && i.due <= now)
    .sort((a, b) => a.due - b.due);
}

export function pendingItems(errors: Record<string, ReviewItem>): ReviewItem[] {
  return Object.values(errors).filter((i) => !i.mastered);
}
