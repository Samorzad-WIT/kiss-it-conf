/**
 * Śledzenie kliknięć w Umami (skrypt analytics.solvro.pl w index.html).
 *
 * Każde kliknięcie to osobne zdarzenie o czytelnej nazwie (np. klik-linkedin-amelia-sroczynska,
 * klik-instagram-team-w4n, klik-zapisy, klik-regulamin) — nie ogólne "klik-footer".
 *
 * Priorytet nazwy: data-track → aria-label → tekst linku → alt obrazka.
 */

type UmamiData = Record<string, string | number>;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: UmamiData) => void };
  }
}

const slug = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

const clean = (text: string | null | undefined) =>
  (text ?? '').replace(/\s+/g, ' ').trim().slice(0, 100);

const labelOf = (el: HTMLElement) =>
  clean(el.dataset.track) ||
  clean(el.getAttribute('aria-label')) ||
  clean(el.textContent) ||
  clean(el.querySelector('img')?.getAttribute('alt')) ||
  'bez-nazwy';

const areaOf = (el: HTMLElement) => {
  const area = el.closest<HTMLElement>('nav, footer, section[id]');
  if (!area) return 'strona';
  return area.id || area.tagName.toLowerCase();
};

export const trackEvent = (event: string, data?: UmamiData) => {
  try {
    window.umami?.track(event, data);
  } catch {
    // brak/zablokowany skrypt analityki nie może psuć strony
  }
};

export const initClickTracking = () => {
  document.addEventListener(
    'click',
    (e) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('a[href], [data-track]');
      if (!el) return;
      const label = labelOf(el);
      const name = slug(label) || 'bez-nazwy';
      trackEvent(`klik-${name}`, {
        label,
        href: el.getAttribute('href') ?? '',
        miejsce: areaOf(el),
      });
    },
    { capture: true },
  );
};
