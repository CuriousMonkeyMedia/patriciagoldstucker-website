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
  const { pathname } = useLocation();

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
    <header className="on-dark sticky top-0 z-50 bg-honey text-brown">
      <nav className="container-page flex h-[72px] items-center justify-between" aria-label="Main">
        <Link to="/" className="font-display text-[1.6rem] leading-none text-brown transition-colors hover:text-wine">
          Patricia Goldstucker
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                aria-current={pathname === item.path ? 'page' : undefined}
                className={`text-[0.975rem] transition-colors ${
                  isActive(item.path)
                    ? 'text-brown underline decoration-wine decoration-2 underline-offset-[10px]'
                    : 'text-brown/80 hover:text-wine'
                }`}
              >
                {item.label}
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
            <span className={`absolute left-0 h-px w-6 bg-brown transition-transform ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-1.5 h-px w-6 bg-brown ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 h-px w-6 bg-brown transition-transform ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </nav>

      <div id="mobile-menu" hidden={!open} className=" md:hidden">
        <ul className="container-page py-3">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                aria-current={pathname === item.path ? 'page' : undefined}
                className={`block py-3 text-lg ${
                  isActive(item.path) ? 'text-wine' : 'text-brown/85 hover:text-wine'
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
