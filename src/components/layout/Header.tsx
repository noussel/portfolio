
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids = ['hero', 'about', 'skills', 'projects', 'contact'];

    const handleActiveSection = () => {
      // Always show Home when the page is at the very top
      if (window.scrollY < 100) {
        setActiveSection('hero');
        return;
      }

      const activationPoint = window.innerHeight * 0.35;

      let currentSection = 'hero';

      ids.forEach((id) => {
        const element = document.getElementById(id);
        if (!element) return;

        const rect = element.getBoundingClientRect();

        if (rect.top <= activationPoint) {
          currentSection = id;
        }
      });

      setActiveSection(currentSection);
    };

    handleActiveSection();

    window.addEventListener('scroll', handleActiveSection, {
      passive: true,
    });

    window.addEventListener('resize', handleActiveSection);

    return () => {
      window.removeEventListener('scroll', handleActiveSection);
      window.removeEventListener('resize', handleActiveSection);
    };
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 sm:px-6 transition-all duration-500 ${
        isScrolled ? 'pt-3' : 'pt-5 sm:pt-7'
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 sm:px-5 transition-all duration-500 ${
          isScrolled
            ? 'border border-[#cca353]/20 bg-[#100609]/85 py-2.5 shadow-2xl shadow-black/40 backdrop-blur-xl'
            : 'py-2'
        }`}
      >
        <a
          href="#hero"
          onClick={closeMenu}
          aria-label="Go to homepage"
        >
          <img
            src="/assets/photos/logo-small.png"
            alt="Noussaiba logo"
            className="h-9 w-auto object-contain sm:h-11"
          />
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const active =
              activeSection === item.href.slice(1);

            return (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[.16em] transition-all duration-300 ${
                  active
                    ? 'border border-[#cca353]/25 bg-[#cca353]/10 text-[#f1d9a0]'
                    : 'text-[#e8d9bf]/70 hover:bg-white/[.04] hover:text-[#f8f3ed]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a
          href="#contact"
          className="hidden rounded-full border border-[#cca353]/45 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[.18em] text-[#f1d9a0] transition-all hover:bg-[#cca353] hover:text-[#160b08] sm:inline-flex"
        >
          Contact
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#f1e4cc] md:hidden"
          aria-label={
            mobileOpen
              ? 'Close navigation menu'
              : 'Open navigation menu'
          }
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-2xl border border-[#cca353]/20 bg-[#100609]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
        >
          {[...navItems, { label: 'Contact', href: '#contact' }].map(
            (item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`rounded-xl px-4 py-3 text-xs uppercase tracking-[.16em] transition-colors ${
                  activeSection === item.href.slice(1)
                    ? 'bg-[#cca353]/10 text-[#f1d9a0]'
                    : 'text-[#e8d9bf]/75 hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            )
          )}
        </nav>
      )}
    </header>
  );
}
