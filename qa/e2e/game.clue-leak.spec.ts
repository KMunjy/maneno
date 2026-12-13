import { test, expect } from '@playwright/test';
import { startGame } from './helpers';

// Regression: a displayed clue must never contain its own answer word.
// 219 data clues (Shona 97, Swahili 121, Zulu 1) used to, e.g. MOMBE -> "Mombe inodya uswa".
// Those are rewritten in words.js as a draft pending native sign-off; this still guards the UI.
test('no clue shown in the clue lists contains its own answer', async ({ page }) => {
  await startGame(page);
  for (const L of ['Shona', 'Swahili', 'Zulu']) {
    await page.selectOption('#lang', L);
    const leaks = await page.evaluate(() => {
      const out: string[] = [];
      // @ts-ignore
      for (const p of puzzle.placements) {
        const el = document.querySelector(`.ci[data-n="${p.num}"][data-d="${p.dir}"]`);
        const text = (el?.firstElementChild?.nextElementSibling?.childNodes[0]?.textContent || '').toLowerCase();
        if (text.split(/[^a-z']+/).includes(p.e[0].toLowerCase())) out.push(p.e[0] + ': ' + text);
      }
      return out;
    });
    expect(leaks, L).toEqual([]);
  }
});
