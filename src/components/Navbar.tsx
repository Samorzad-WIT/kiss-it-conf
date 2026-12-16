import { useState, useEffect } from 'react';
import { navLinks } from '../content';

/**
 * Nawigacja: logo, linki sekcji na pełnej szerokości, jeden wyróżniony CTA (KONTAKT).
 */
export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
            data-track="logo-kiss-it"
          >
            <img src="/logo_2027_color.svg" alt="KISS IT PWr 2027" className="h-14 w-auto" />
          </button>

          <div className="hidden min-w-0 flex-1 items-center justify-evenly xl:flex">
            {sectionLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                data-track={`nav-${item.label}`}
                className="group relative whitespace-nowrap font-display text-xl tracking-widest text-[#d1d5db] transition-colors hover:text-kiss-accent"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-kiss-accent transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          <a
            href={kontakt.href}
            data-track="nav-kontakt"
            className="hidden shrink-0 xl:inline-flex h-10 items-center rounded-[30px] border border-[#837694] px-4 font-display text-xl tracking-widest text-kiss-accent transition-colors hover:border-kiss-accent"
          >
            {kontakt.label}
          </a>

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

        <div
          className={`overflow-hidden transition-all duration-300 xl:hidden ${isMenuOpen ? 'max-h-[36rem] opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="flex flex-col gap-1 px-6 pb-4">
            {sectionLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                data-track={`nav-${item.label}`}
                onClick={handleLinkClick}
                className="border-b border-kiss-ice/10 py-2 font-display text-xl tracking-widest text-[#d1d5db] transition-colors hover:text-kiss-accent"
              >
                {item.label}
              </a>
            ))}
            <a
              href={kontakt.href}
              data-track="nav-kontakt"
              onClick={handleLinkClick}
              className="mt-2 inline-flex h-12 items-center justify-center rounded-[30px] border border-[#837694] font-display text-xl tracking-widest text-kiss-accent"
            >
              {kontakt.label}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
