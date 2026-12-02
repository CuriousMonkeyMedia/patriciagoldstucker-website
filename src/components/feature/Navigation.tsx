import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/books', label: 'Books' },
  { path: '/events', label: 'Events' },
  { path: '/contact', label: 'Contact' },
];

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu after navigating, and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (path: string) => (path === '/books' ? pathname === '/books' || pathname === '/book' : pathname === path);

  return (
    <header className={`on-dark sticky top-0 z-50 backdrop-blur-xl transition-[background-color,box-shadow] duration-500 ${scrolled || open ? 'bg-[#E8DCC8]/95 shadow-lg shadow-amber-900/10' : 'bg-[#F5F1E8]/95'}`}>
      <nav className="container-page flex h-[72px] items-center justify-between" aria-label="Main">
        <Link to="/" className="bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900 bg-clip-text font-display text-lg uppercase leading-none tracking-[0.1em] text-transparent transition-colors hover:from-amber-800 hover:via-amber-700 hover:to-amber-800 sm:text-2xl sm:tracking-[0.15em] md:text-xl lg:text-[1.7rem]">
          Patricia Goldstucker
        </Link>

        <ul className="hidden items-center md:flex">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                aria-current={pathname === item.path ? 'page' : undefined}
                className={`group relative block rounded-lg px-3 py-3 text-sm font-medium tracking-widest transition-colors duration-300 lg:px-5 ${
                  isActive(item.path) ? 'bg-amber-100/50 text-amber-900' : 'text-amber-800 hover:bg-amber-200/30 hover:text-amber-900'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={isActive(item.path)
                    ? 'absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-amber-700'
                    : 'absolute bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-gradient-to-r from-transparent via-amber-700 to-transparent transition-all duration-500 group-hover:w-3/4'}
                />
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="relative block h-3.5 w-6" aria-hidden="true">
            <span className={`absolute left-0 h-px w-6 bg-amber-800 transition-transform ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-1.5 h-px w-6 bg-amber-800 ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 h-px w-6 bg-amber-800 transition-transform ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-amber-300 md:hidden">
        <ul className="container-page py-3">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                aria-current={pathname === item.path ? 'page' : undefined}
                className={`block rounded-lg border-l-2 px-5 py-3 text-sm font-medium tracking-widest transition-colors ${
                  isActive(item.path) ? 'border-amber-800 bg-amber-100/60 text-amber-900' : 'border-transparent text-amber-800 hover:border-amber-600 hover:bg-amber-100/40 hover:text-amber-900'
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navigation;
