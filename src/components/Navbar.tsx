import { useState, useEffect } from 'react';
import { navCtas, navLinks } from '../content';

/**
 * Nawigacja wg makiety Figma: pływająca "pigułka" (promień 48 px, tło #000018 @75%,
 * obramowanie #f6ecff @50%, rozmycie tła 12 px) z logo 2027 po lewej,
 * linkami sekcji rozłożonymi na pełnej szerokości, KONTAKT + REGULAMIN (outline)
 * i ZAPISY (solid) po prawej.
 */
export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Po przewinięciu nawigacja podjeżdża bliżej górnej krawędzi ekranu
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 1280) setIsMenuOpen(false);
    };
    window.addEventListener('resize', closeOnResize);
    return () => window.removeEventListener('resize', closeOnResize);
  }, []);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  const sectionLinks = navLinks.slice(0, -1);
  const kontakt = navLinks[navLinks.length - 1];

  const outlineCtaClass =
    'inline-flex h-[30px] items-center rounded-[30px] border border-[#837694] px-3 font-display text-sm tracking-widest text-kiss-accent transition-colors hover:border-kiss-accent';
  const solidCtaClass =
    'inline-flex h-[30px] items-center rounded-[30px] bg-kiss-accent px-3 font-display text-sm tracking-widest text-kiss-bg transition-colors hover:bg-kiss-accent/90';

  return (
    <nav
      className={`fixed left-4 right-4 z-50 transition-[top] duration-300 md:left-[60px] md:right-[60px] ${isScrolled ? 'top-2 md:top-3' : 'top-4 md:top-[47px]'
        }`}
    >
      <div
        className={`border border-kiss-ice/50 bg-kiss-bg/75 backdrop-blur-md transition-[border-radius] duration-300 ${isMenuOpen ? 'rounded-[32px] xl:rounded-[48px]' : 'rounded-[48px]'
          }`}
      >
        <div className="flex h-[80px] w-full items-center gap-4 px-6 md:px-8">
          <button
            type="button"
            className="flex shrink-0 items-center"
            onClick={() => window.scrollTo(0, 0)}
            aria-label="KISS IT PWr 2027 – na górę strony"
          >
            <img src="/logo_2027_color.svg" alt="KISS IT PWr 2027" className="h-14 w-auto" />
          </button>

          <div className="hidden min-w-0 flex-1 items-center justify-evenly xl:flex">
            {sectionLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative whitespace-nowrap font-display text-sm tracking-widest text-[#d1d5db] transition-colors hover:text-kiss-accent"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-kiss-accent transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="hidden shrink-0 items-center gap-3 xl:flex">
            <a href={kontakt.href} className={outlineCtaClass}>
              {kontakt.label}
            </a>
            {navCtas.map((cta) => (
              <a
                key={cta.label}
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cta.variant === 'solid' ? solidCtaClass : outlineCtaClass}
              >
                {cta.label}
              </a>
            ))}
          </div>

          {/* Mobile hamburger button */}
          <button
            className="ml-auto flex flex-col items-end justify-center gap-1.5 p-2 xl:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <div className={`h-0.5 w-8 bg-kiss-accent transition-all duration-300 ${isMenuOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <div className={`h-0.5 w-6 bg-kiss-accent transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
            <div className={`h-0.5 w-8 bg-kiss-accent transition-all duration-300 ${isMenuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>

        {/* Mobile menu dropdown */}
        <div
          className={`overflow-hidden transition-all duration-300 xl:hidden ${isMenuOpen ? 'max-h-[36rem] opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="flex flex-col gap-1 px-6 pb-4">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={handleLinkClick}
                className="border-b border-kiss-ice/10 py-2 font-display text-sm tracking-widest text-[#d1d5db] transition-colors last:border-b-0 hover:text-kiss-accent"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 pt-2">
              {navCtas.map((cta) => (
                <a
                  key={cta.label}
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLinkClick}
                  className={
                    cta.variant === 'solid'
                      ? 'inline-flex h-10 items-center justify-center rounded-[30px] bg-kiss-accent font-display text-sm tracking-widest text-kiss-bg'
                      : 'inline-flex h-10 items-center justify-center rounded-[30px] border border-[#837694] font-display text-sm tracking-widest text-kiss-accent'
                  }
                >
                  {cta.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
