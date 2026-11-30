
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Handle scroll to toggle background/shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/books', label: 'Books' },
    { path: '/events', label: 'Events' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#E8DCC8]/95 shadow-lg shadow-amber-900/10'
          : 'bg-[#F5F1E8]/95'
      } backdrop-blur-xl`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-24">
          {/* Logo/Brand */}
          <Link to="/" className="flex items-center group relative">
            <div className="relative">
              {/* Decorative accent line */}
              <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-1 h-12 bg-gradient-to-b from-transparent via-amber-700 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <span
                className="text-2xl lg:text-3xl font-light tracking-[0.15em] relative uppercase"
                style={{ fontFamily: '"Bodoni Moda", serif' }}
              >
                <span className="bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900 bg-clip-text text-transparent group-hover:from-amber-800 group-hover:via-amber-700 group-hover:to-amber-800 transition-all duration-500">
                  PATRICIA GOLDSTUCKER
                </span>
              </span>

              {/* Decorative underline */}
              <div className="absolute -bottom-2 left-0 w-0 h-px bg-gradient-to-r from-amber-700 to-transparent group-hover:w-full transition-all duration-700"></div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item, index) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative px-6 py-3 group cursor-pointer"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Background hover effect */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r from-amber-200/0 via-amber-200/30 to-amber-200/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg ${
                      isActive
                        ? 'opacity-100 from-amber-100/40 via-amber-100/50 to-amber-100/40'
                        : ''
                    }`}
                  ></div>

                  {/* Text */}
                  <span
                    className={`relative text-sm tracking-widest font-medium transition-all duration-300 ${
                      isActive ? 'text-amber-900' : 'text-amber-800 group-hover:text-amber-900'
                    }`}
                    style={{ fontFamily: '"Montserrat", sans-serif' }}
                  >
                    {item.label}
                  </span>

                  {/* Active indicator */}
                  {isActive && (
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-amber-700 rounded-full">
                      <div className="absolute inset-0 bg-amber-700 rounded-full animate-ping"></div>
                    </div>
                  )}

                  {/* Hover underline */}
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-px bg-gradient-to-r from-transparent via-amber-700 to-transparent group-hover:w-3/4 transition-all duration-500"></div>
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center group"
            aria-label="Toggle navigation menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-amber-800 group-hover:bg-amber-900 transition-all duration-300 ${
                  mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-amber-800 group-hover:bg-amber-900 transition-all duration-300 ${
                  mobileMenuOpen ? 'opacity-0' : ''
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-amber-800 group-hover:bg-amber-900 transition-all duration-300 ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              ></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          mobileMenuOpen ? 'max-h-96 border-t border-amber-300' : 'max-h-0'
        }`}
      >
        <div className="bg-[#E8DCC8]/98 backdrop-blur-xl px-6 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-6 py-4 rounded-lg transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-amber-100/60 text-amber-900 border-l-2 border-amber-800'
                    : 'text-amber-800 hover:bg-amber-100/40 hover:text-amber-900 hover:border-l-2 hover:border-amber-600'
                }`}
              >
                <span
                  className="text-sm tracking-widest font-medium"
                  style={{ fontFamily: '"Montserrat", sans-serif' }}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
