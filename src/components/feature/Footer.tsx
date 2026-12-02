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
    <footer className="on-dark bg-gradient-to-br from-amber-100 via-[#E8DCC8] to-amber-200 text-brown">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-display text-[2rem] leading-tight text-brown">Patricia Goldstucker</p>
          <p className="mt-3 max-w-sm text-brown/80">
            Contemporary fiction author crafting stories of resilience, friendship,
            and transformation from Boston.
          </p>
        </div>

        <div>
          <h2 className="font-sans text-base font-semibold text-wine">Quick links</h2>
          <ul className="mt-4 space-y-2">
            {quickLinks.map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="text-brown/80 transition-colors hover:text-brown">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-base font-semibold text-wine">Connect</h2>
          <ul className="mt-4 space-y-2">
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brown/80 transition-colors hover:text-brown"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="">
        <div className="container-page pb-24 pt-6 text-sm text-brown/70">
          <p>© {new Date().getFullYear()} Patricia Goldstucker. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
