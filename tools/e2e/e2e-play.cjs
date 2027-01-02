// Joga as fases das unidades pedidas (argv[3] = "u8,u9"), em ordem, com respostas certas.
const { chromium, devices } = require('playwright');
const OUT = process.argv[2];
const EX = require(OUT + '/ex.json');
const LESSONS = require(OUT + '/lessons.json');
const units = process.argv[3].split(',');
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ ...devices['iPhone 13'] }); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  const core = LESSONS.filter((l) => l.track === 'core' && l.kind === 'core');
  const targets = LESSONS.filter((l) => units.includes(l.unit) && l.kind === 'core');
  const firstIdx = core.findIndex((l) => l.id === targets[0].id);
  const done = core.slice(0, Math.max(0, firstIdx)).map((l) => l.id);
  await page.goto('http://localhost:4173');
  await page.evaluate((done) => localStorage.setItem('pausa-english:v1', JSON.stringify({ onboarded: true, startLevel: 'A1', completedLessons: Object.fromEntries(done.map((d) => [d, { times: 1, lastAt: 1, perfect: true }])), view: { name: 'map' } })), done);
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('pausa-english:v1')));
  for (const L of targets) {
    await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('pausa-english:v1')); s.view = { name: 'map' }; localStorage.setItem('pausa-english:v1', JSON.stringify(s)); });
    await page.goto('http://localhost:4173');
    await page.getByRole('button', { name: new RegExp('^' + esc(L.title) + ' — ') }).click();
    await page.getByRole('button', { name: /^(Começar|Repetir fase)$/ }).click();
    await page.waitForSelector('.session');
    while ((await state()).activeSession) {
      const s = await state(); const ex = EX[s.activeSession.items[s.activeSession.index].exId];
      if ('options' in ex) await page.locator('button.option').filter({ has: page.locator('.option-text', { hasText: new RegExp('^' + esc(ex.options[ex.answer]) + '$') }) }).first().click();
      else if (ex.type === 'build') for (const w of ex.tiles) await page.locator('.bank .tile:not(.used)', { hasText: new RegExp('^' + esc(w) + '$') }).first().click();
      else if (ex.type === 'speak') { await page.getByRole('button', { name: /Não posso falar agora|Prefiro digitar/ }).click(); await page.fill('textarea', ex.text); }
      else await page.fill('textarea', ex.model);
      await page.getByRole('button', { name: 'Verificar' }).click();
      if (!(await page.locator('.session-foot.is-correct').isVisible())) throw new Error('resposta certa marcada como errada: ' + ex.id);
      await page.locator('.session-foot').getByRole('button', { name: 'Continuar' }).click();
    }
    const r = (await state()).lastResult;
    console.log('OK', L.id, L.title, `${r.correct}/${r.total}`);
  }
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('pausa-english:v1')); s.view = { name: 'map' }; localStorage.setItem('pausa-english:v1', JSON.stringify(s)); });
  await page.goto('http://localhost:4173');
  const ow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log('rolagem horizontal:', ow, errs.length ? 'ERROS: ' + errs.join(' | ') : 'sem erros no console');
  await b.close();
})();
