import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

const navLinks = [
  { href: '#empathize', id: 'empathize', label: 'Empathize' },
  { href: '#define', id: 'define', label: 'Define' },
  { href: '#ideate', id: 'ideate', label: 'Ideate' },
  { href: '#prototype', id: 'prototype', label: 'Prototype' },
  { href: '#test', id: 'test', label: 'Test' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const scrollPos = window.scrollY + 180;
      let current = '';
      for (const item of navLinks) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Navigasi utama">
        <div className="navbar-shell">
          <div className="navbar-inner">
            <button
              type="button"
              className="navbar-brand"
              onClick={scrollToTop}
              aria-label="Kembali ke atas halaman Kopi Link"
            >
              <BrandLogo variant={scrolled ? 'dark' : 'light'} size="sm" />
            </button>

            <div className="navbar-links">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className={`nav-link ${activeId === link.id ? 'active' : ''}`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <a href="#prototype" className="nav-cta">
              Prototype
            </a>

            <button
              type="button"
              className="nav-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={activeId === link.id ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
