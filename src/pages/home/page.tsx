import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import BuyButtons from '../../components/feature/BuyButtons';
import VineBand from '../../components/feature/VineBand';
import { usePageMeta } from '../../hooks/usePageMeta';
import { submitNetlifyForm } from '../../lib/netlifyForm';

const philosophy = [
  {
    title: 'Authentic Characters',
    text: 'Creating deeply human, relatable characters who reflect the beautiful complexity of our multicultural world.',
  },
  {
    title: 'Cultural Bridges',
    text: 'Weaving together diverse perspectives that celebrate our shared humanity across cultures and continents.',
  },
  {
    title: 'Emotional Resonance',
    text: 'Stories that touch the heart, inspire transformation, and remind us of the power of connection.',
  },
];

const Home = () => {
  usePageMeta('Patricia Goldstucker | Contemporary Fiction Author of Intertwined', 'Boston-based author Patricia Goldstucker writes contemporary fiction about resilience, sisterhood and friendship across cultures. Discover her novel Intertwined.', '/');

  useEffect(() => {
    if (window.location.hash === '#newsletter') {
      setTimeout(() => document.getElementById('newsletter')?.scrollIntoView({ behavior: 'smooth' }), 400);
    }
  }, []);

  const [newsletterStatus, setNewsletterStatus] = useState<'' | 'sending' | 'success' | 'error'>('');

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const botField = (form.elements.namedItem('bot-field') as HTMLInputElement | null)?.value || '';
    setNewsletterStatus('sending');
    try {
      await submitNetlifyForm('newsletter', { email, 'bot-field': botField });
      setNewsletterStatus('success');
      form.reset();
    } catch {
      setNewsletterStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-mist">
      <Navigation />

      <main>
        {/* Hero */}
        <section className="on-dark relative overflow-hidden bg-moss text-mist">
          <div className="grid lg:min-h-[calc(90vh_-_72px)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="relative flex h-[26rem] items-center justify-center sm:h-[30rem] lg:order-2 lg:h-auto">
              <VineBand className="absolute inset-0" />
              {/* Fade the painting into the page: down on mobile, left on desktop */}
              <div className="absolute -inset-px bg-gradient-to-t from-moss via-moss/20 to-transparent lg:bg-gradient-to-r lg:from-moss lg:via-moss/30 lg:to-transparent lg:via-30%" aria-hidden="true" />
              {/* Portrait, framed in gold in front of the painting */}
              <figure className="hero-in relative z-10 w-[min(62%,16rem)] sm:w-[min(55%,18rem)] lg:w-[min(70%,22rem)]" style={{ animationDelay: '200ms' }}>
                <div className="border border-gilt p-2 bg-moss/40">
                  <img
                    src="/images/patricia-portrait.webp"
                    alt="Portrait of author Patricia Goldstucker"
                    width={735}
                    height={1200}
                    className="block aspect-[4/5] w-full object-cover object-top shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
                    fetchPriority="high"
                  />
                </div>
              </figure>
            </div>

            <div className="flex flex-col justify-center px-5 pb-16 pt-6 sm:px-8 lg:order-1 lg:py-24 lg:pl-[max(2rem,calc((100vw_-_72rem)/2_+_2rem))] lg:pr-12">
              <h1 className="hero-in text-[clamp(3.5rem,9vw,8rem)] leading-[0.95]">
                Patricia
                <br />
                Goldstucker
              </h1>
              <p className="hero-in mt-8 text-xl text-mist sm:text-2xl" style={{ animationDelay: '150ms' }}>
                Contemporary fiction that explores...
              </p>
              <p className="hero-in mt-3 max-w-md text-storm" style={{ animationDelay: '150ms' }}>
                Boston-based author crafting stories of resilience and friendship across cultures.
              </p>
              <div className="hero-in mt-10 flex flex-wrap gap-3" style={{ animationDelay: '300ms' }}>
                <Link to="/book" className="btn-gilt">
                  Read Intertwined
                </Link>
                <Link to="/about" className="btn-outline-light">
                  Meet Patricia
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Intertwined */}
        <section className="py-20 md:py-28">
          <div className="container-page grid items-center gap-14 lg:grid-cols-[5fr_6fr] lg:gap-20">
            <div className="flex justify-center lg:justify-start">
              <img
                src="/images/intertwined-cover.webp"
                alt="Intertwined - Latest novel by Patricia Goldstucker"
                width={662}
                height={1056}
                className="book-shadow w-full max-w-[340px] sm:max-w-[380px]"
              />
            </div>

            <div>
              <h2 className="text-[3rem] sm:text-[3.5rem]">Intertwined</h2>
              <div className="mt-6 max-w-measure space-y-5">
                <p className="text-lg">
                  A powerful story of three women—Anais, Mia, and Harper—whose lives become beautifully connected through sisterhood, resilience, and transformation.
                </p>
                <p>
                  Journey with them as they navigate past traumas, discover their true selves, and find unexpected love through the transformative power of friendship.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/book" className="btn-gilt">
                  Discover the story
                </Link>
                <BuyButtons />
              </div>
            </div>
          </div>
        </section>

        {/* Writing philosophy */}
        <section className="bg-paper py-20 md:py-28">
          <div className="container-page">
            <h2 className="text-[2.5rem]">My writing philosophy</h2>
            <div className="mt-12 grid divide-y divide-gilt/50 md:grid-cols-3 md:divide-x md:divide-y-0">
              {philosophy.map((item) => (
                <div key={item.title} className="py-8 first:pt-0 last:pb-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0">
                  <h3 className="text-2xl">{item.title}</h3>
                  <p className="mt-3 text-ink/85">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section id="newsletter" className="on-dark scroll-mt-24 bg-moss py-20 text-mist md:py-24">
          <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-[2.5rem]">Join my literary journey</h2>
              <p className="mt-4 max-w-md text-storm">
                Subscribe to receive updates about new releases, exclusive content, and upcoming events
              </p>
            </div>

            <div>
              <form id="newsletter-form" name="newsletter" onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3 sm:flex-row">
                <p hidden>
                  <label>
                    Leave this empty: <input name="bot-field" />
                  </label>
                </p>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                  className="field min-w-0 flex-1 border-transparent"
                />
                <button type="submit" disabled={newsletterStatus === 'sending'} className="btn-gilt disabled:opacity-70">
                  {newsletterStatus === 'sending' ? 'Sending...' : 'Subscribe'}
                </button>
              </form>
              <div aria-live="polite">
                {newsletterStatus === 'success' && <p className="mt-4 text-mist">Thank you for subscribing!</p>}
                {newsletterStatus === 'error' && <p className="mt-4 text-[#F2B8A9]">Something went wrong. Please try again.</p>}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">{JSON.stringify([{
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Patricia Goldstucker - Author",
        "url": import.meta.env.VITE_SITE_URL || "https://patriciagoldstucker.com",
        "description": "Contemporary fiction author specializing in multicultural storytelling, sisterhood, and resilience narratives",
        "founder": {
          "@type": "Person",
          "name": "Patricia Goldstucker",
          "jobTitle": "Contemporary Fiction Author"
        },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Boston",
          "addressRegion": "MA",
          "addressCountry": "US"
        },
        "sameAs": [
          "https://www.instagram.com/authorpatriciagoldstucker"
        ]
      },{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "Patricia Goldstucker - Author",
        "url": import.meta.env.VITE_SITE_URL || "https://patriciagoldstucker.com",
        "description": "Contemporary fiction author specializing in multicultural storytelling, sisterhood, and resilience narratives",
        "image": "https://patriciagoldstucker.com/images/intertwined-cover-social.jpg",
        "author": {
          "@type": "Person",
          "name": "Patricia Goldstucker",
          "jobTitle": "Contemporary Fiction Author"
        },
        "mainEntity": {
          "@type": "Book",
          "name": "Intertwined",
          "author": { "@type": "Person", "name": "Patricia Goldstucker" },
          "genre": "Contemporary Fiction",
          "description": "A powerful story of three women connected through sisterhood, resilience, and transformation",
          "image": "https://patriciagoldstucker.com/images/intertwined-cover-social.jpg"
        }
      }])}</script>

      <Footer />
    </div>
  );
};

export default Home;
