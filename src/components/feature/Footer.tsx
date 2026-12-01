import { Link } from 'react-router-dom';
import { socialLinks } from '../../data/site';

const quickLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/books', label: 'Books' },
  { path: '/events', label: 'Events' },
  { path: '/contact', label: 'Contact' },
];

const Footer = () => {
  return (
    <footer className="on-dark border-t border-white/10 bg-moss text-mist">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-display text-[2rem] leading-tight">Patricia Goldstucker</p>
          <p className="mt-3 max-w-sm text-storm">
            Contemporary fiction author crafting stories of resilience, friendship,
            and transformation from Boston.
          </p>
        </div>

        <div>
          <h2 className="font-sans text-base font-semibold text-mist">Quick links</h2>
          <ul className="mt-4 space-y-2">
            {quickLinks.map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="text-storm transition-colors hover:text-gilt">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-base font-semibold text-mist">Connect</h2>
          <ul className="mt-4 space-y-2">
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-storm transition-colors hover:text-gilt"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="container-page py-6 text-sm text-storm">
          © {new Date().getFullYear()} Patricia Goldstucker. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
