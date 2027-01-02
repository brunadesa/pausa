import { test } from 'vitest';
import { writeFileSync } from 'node:fs';
import { ALL_UNITS } from './content';
test('dump', () => {
  const ex: Record<string, unknown> = {}; const lessons: unknown[] = [];
  for (const u of ALL_UNITS) for (const l of u.lessons) {
    lessons.push({ id: l.id, title: l.title, unit: u.id, track: u.track, kind: l.kind });
    for (const e of l.exercises as any[]) { ex[e.id] = e; if (e.alt) ex[e.alt.id] = e.alt; }
  }
  writeFileSync(process.env.OUT + '/ex.json', JSON.stringify(ex)); writeFileSync(process.env.OUT + '/lessons.json', JSON.stringify(lessons));
});
