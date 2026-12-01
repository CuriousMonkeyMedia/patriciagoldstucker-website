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
    <footer className="on-dark bg-[#E2D4BC] text-brown">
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
        <div className="container-page flex flex-col gap-4 py-6 text-sm text-brown/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Patricia Goldstucker. All rights reserved.</p>
          <a
            href="https://curious-monkeymedia.ca"
            target="_blank"
            rel="noopener"
            className="cmm-credit group inline-flex items-center gap-3 text-base font-medium text-brown transition-colors hover:text-wine"
          >
            <img src="/images/cmm-logo.webp" alt="" width={44} height={44} className="cmm-credit__monkey h-11 w-11 rounded-md" />
            <span>Powered by Curious Monkey Media</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
