import { test } from 'vitest';
import { writeFileSync } from 'node:fs';
import { bonusAudioTexts } from './bonus';
import { tableAudioTexts } from '../data/tables';
import { cardAudioTexts } from './cards';
import { ALL_UNITS } from './content';
test('dump audio texts', () => {
  const out = new Set<string>(['Hello! This is your English voice.', ...bonusAudioTexts(), ...tableAudioTexts(), ...cardAudioTexts()]);
  const add = (t?: string) => { if (t && t.trim()) out.add(t); };
  for (const u of ALL_UNITS) for (const l of u.lessons) for (const e0 of l.exercises as any[]) for (const e of [e0, e0.alt].filter(Boolean)) {
    if (e.type === 'listen') add(e.audio);
    else if (e.type === 'speak') add(e.text);
    else if (e.type === 'choice') { add(e.context); add(e.prompt); }
    else if (e.type === 'dialogue') for (const x of e.lines) if (x.who !== 'Você') add(x.text);
    const en = e.example?.en;
    if (en && en.split(/\s+/).length <= 3 && !/[.!?]$/.test(en.trim())) add(en);
  }
  writeFileSync(process.env.OUT!, JSON.stringify([...out]));
});
