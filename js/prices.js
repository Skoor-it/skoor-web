// The prices page: the free months and the places of a free group come from the dashboard (Plans &
// switches) through the site's numbers (skoor-app, functions/site.js), so changing them there
// needs no new website. Without an answer the page keeps the numbers it was built with.
import { NUMBERS_URL } from './config.js';
import { t } from './text.js';

async function offer() {
  try {
    const r = await fetch(NUMBERS_URL, { headers: { accept: 'application/json' } });
    if (!r.ok) return;
    const o = (await r.json()).offer;
    if (!o) return;
    const set = (kind, n, key) => {
      if (!Number.isInteger(n)) return;
      document.querySelectorAll(`[data-offer="${kind}"]`).forEach((el) => { el.textContent = t(key, { n }); });
    };
    set('months', o.freeMonths, 'js.offer.months');
    set('places', o.freePlaces, 'js.offer.places');
  } catch {
    // No answer: the numbers the page was built with stay.
  }
}

offer();
