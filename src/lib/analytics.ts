/**
 * Śledzenie kliknięć w Umami (skrypt analytics.solvro.pl w index.html).
 *
 * Jeden nasłuchiwacz na całym dokumencie łapie kliknięcia w linki (<a href>)
 * i elementy z atrybutem data-track. Każde kliknięcie trafia do Umami jako
 * zdarzenie "klik-<sekcja>" (np. klik-partners, klik-nav, klik-footer)
 * z danymi { label, href }, więc w panelu widać liczbę kliknięć per sekcja i per element.
 *
 * Nazwę elementu można nadpisać atrybutem data-track="…".
 */

type UmamiData = Record<string, string | number>;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: UmamiData) => void };
  }
}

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
      trackEvent(`klik-${areaOf(el)}`, {
        label: labelOf(el),
        href: el.getAttribute('href') ?? '',
      });
    },
    { capture: true },
  );
};
