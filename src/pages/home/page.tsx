import { useState, useEffect, useRef } from 'react';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import { usePageMeta } from '../../hooks/usePageMeta';
import BuyButtons from '../../components/feature/BuyButtons';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { submitNetlifyForm } from '../../lib/netlifyForm';

const Home = () => {
  usePageMeta('Patricia Goldstucker | Contemporary Fiction Author of Intertwined', 'Boston-based author Patricia Goldstucker writes contemporary fiction about resilience, sisterhood and friendship across cultures. Discover her novel Intertwined.', '/');
  const [showNewsletter, setShowNewsletter] = useState(false);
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
  const [readerRating, setReaderRating] = useState(4.9);
  const [copiesSold, setCopiesSold] = useState(25247);
  const [typewriterText, setTypewriterText] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  const typewriterPhrases = [
    'Contemporary fiction that explores...',
    'Stories of sisterhood and resilience...',
    'Transformative tales of friendship...',
    'Multicultural narratives of hope...'
  ];

  // Scroll progress bar
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const progress = (scrolled / documentHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll reveal animation
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -250px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);



  // Typewriter effect
  useEffect(() => {
    let currentPhraseIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;

    const typewriterInterval = setInterval(() => {
      const currentPhrase = typewriterPhrases[currentPhraseIndex];
      
      if (!isDeleting) {
        setTypewriterText(currentPhrase.substring(0, currentCharIndex + 1));
        currentCharIndex++;
        
        if (currentCharIndex === currentPhrase.length) {
          setTimeout(() => { isDeleting = true; }, 2000);
        }
      } else {
        setTypewriterText(currentPhrase.substring(0, currentCharIndex - 1));
        currentCharIndex--;
        
        if (currentCharIndex === 0) {
          isDeleting = false;
          currentPhraseIndex = (currentPhraseIndex + 1) % typewriterPhrases.length;
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearInterval(typewriterInterval);
  }, []);

  // Simulate dynamic updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.3) {
        setReaderRating(prev => {
          const newRating = prev + (Math.random() * 0.01);
          return Math.min(5.0, parseFloat(newRating.toFixed(2)));
        });
      }

      if (Math.random() < 0.4) {
        setCopiesSold(prev => prev + Math.floor(Math.random() * 3) + 1);
      }
    }, 8000 + Math.random() * 12000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen book-page relative overflow-hidden bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6] corner-vines side-vines">
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 z-50 transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      {/* Side Vine Elements */}
      <div className="vine-left-top"></div>
      <div className="vine-left-middle"></div>
      <div className="vine-left-bottom"></div>
      <div className="vine-right-top"></div>
      <div className="vine-right-middle"></div>
      <div className="vine-right-bottom"></div>

      {/* Artistic Side Pillar */}
      <div className="fixed left-0 top-0 h-full w-8 lg:w-16 artistic-pillar z-10"></div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes bookFlip {
          0% { transform: rotateY(0deg); }
          50% { transform: rotateY(-15deg); }
          100% { transform: rotateY(0deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes portraitGlow {
          0%, 100% { filter: brightness(1) contrast(1.05); }
          50% { filter: brightness(1.1) contrast(1.1); }
        }
        @keyframes subtleFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes colorShift {
          0% { 
            filter: brightness(1) contrast(1.05) saturate(1) sepia(0);
          }
          25% { 
            filter: brightness(0.95) contrast(1.1) saturate(0.3) sepia(0.8) hue-rotate(-10deg);
          }
          50% { 
            filter: brightness(1.15) contrast(1.05) saturate(1.3) sepia(0.5) hue-rotate(30deg);
          }
          75% { 
            filter: brightness(1.1) contrast(1) saturate(0.6) sepia(0.3) hue-rotate(10deg);
          }
          100% { 
            filter: brightness(1) contrast(1.05) saturate(1) sepia(0);
          }
        }
        .animate-book-flip {
          animation: bookFlip 3s ease-in-out infinite;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .shimmer-text {
          background: linear-gradient(90deg, #8B4513 25%, #CD853F 50%, #8B4513 75%);
          background-size: 200% 100%;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s ease-in-out infinite;
        }
        .typewriter::after {
          content: '|';
          animation: blink 1s infinite;
        }
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        .portrait-glow {
          animation: colorShift 10s ease-in-out infinite;
        }
        .portrait-float {
          animation: subtleFloat 6s ease-in-out infinite;
        }
      `}</style>

      <Navigation />
      
      {/* Hero Section with Book Theme */}
      <header 
        className="relative py-16 md:py-32 px-4 overflow-hidden min-h-screen flex items-center bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6]"
      >
        {/* Background with beige/cream gradient */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(139, 69, 19, 0.3) 1px, transparent 0)',
            backgroundSize: '48px 48px'
          }}></div>
          
          <div className="absolute top-20 left-10 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-amber-300/15 rounded-full blur-3xl"></div>
        </div>
        
        {/* Stretched Portrait Image with Effects */}
        <div className="flex absolute inset-0 items-center justify-end">
          <div className="relative w-3/5 h-full portrait-float">
            <img 
              src="/images/patricia-portrait.webp"
              alt="Patricia Goldstucker"
              className="absolute right-0 top-0 h-full w-auto object-cover object-left portrait-glow"
              style={{
                maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 40%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 40%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)'
              }}
            />
            <div className="absolute inset-0 bg-gradient-radial from-amber-600/20 via-transparent to-transparent opacity-40"></div>
          </div>
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5F1E8]/95 via-[#E8DCC8]/80 to-transparent"></div>
        
        <div className="relative max-w-6xl mx-auto w-full lg:ml-16">
          <div className="max-w-3xl">
            
            <h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-light text-[#2C1810] mb-6 md:mb-8 animate-fade-in-up leading-tight" 
              style={{ 
                fontFamily: '"Bodoni Moda", serif',
                letterSpacing: '0.02em',
                animationDelay: '0.2s'
              }}
            >
              PATRICIA<br/>
              <span className="bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 bg-clip-text text-transparent">
                GOLDSTUCKER
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-3xl text-amber-900 mb-6 md:mb-8 leading-relaxed animate-fade-in-up font-light min-h-[1.75em]" style={{ animationDelay: '0.5s', fontFamily: '"Lora", serif' }}>
              <span className="typewriter-cursor">{typewriterText}</span>
            </p>
            
            <p className="text-sm sm:text-base md:text-lg text-amber-800 mb-8 md:mb-12 leading-relaxed animate-fade-in-up font-light tracking-wide" style={{ animationDelay: '0.8s', fontFamily: '"Lora", serif' }}>
              Boston-based author crafting stories of resilience and friendship across cultures.
            </p>
            
            <div className="flex flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
              <Link 
                to="/book" 
                className="group relative bg-gradient-to-r from-amber-700 to-amber-600 text-white px-6 md:px-10 py-2.5 md:py-4 rounded-none font-medium hover:from-amber-600 hover:to-amber-500 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/50 whitespace-nowrap cursor-pointer text-center overflow-hidden text-xs sm:text-sm"
                style={{ fontFamily: '"Montserrat", sans-serif', letterSpacing: '0.1em' }}
              >
                <span className="relative z-10">READ INTERTWINED</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </Link>
              <Link 
                to="/about" 
                className="group relative border-2 border-amber-700 text-amber-900 px-6 md:px-10 py-2.5 md:py-4 rounded-none font-medium hover:bg-amber-700 hover:text-white transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/30 whitespace-nowrap cursor-pointer text-center overflow-hidden text-xs sm:text-sm"
                style={{ fontFamily: '"Montserrat", sans-serif', letterSpacing: '0.1em' }}
              >
                <span className="relative z-10">MEET PATRICIA</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Latest Novel Section */}
      <section className="py-16 md:py-32 bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 relative inline-block" style={{ fontFamily: '"Playfair Display", serif' }}>
              <span className="relative z-10 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 bg-clip-text text-transparent drop-shadow-lg">
                Latest Novel
              </span>
            </h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full mb-8"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-900 mb-4 md:mb-6" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                Intertwined
              </h3>
              <p className="text-base sm:text-lg md:text-xl text-amber-800 mb-6 md:mb-8 leading-relaxed" style={{ fontFamily: '"Lora", serif' }}>
                A powerful story of three women—Anais, Mia, and Harper—whose lives become beautifully connected through sisterhood, resilience, and transformation.
              </p>
              <p className="text-sm sm:text-base md:text-lg text-amber-800 mb-6 md:mb-8 leading-relaxed" style={{ fontFamily: '"Lora", serif' }}>
                Journey with them as they navigate past traumas, discover their true selves, and find unexpected love through the transformative power of friendship.
              </p>
              <Link 
                to="/book"
                className="inline-block bg-amber-700 hover:bg-amber-800 text-white px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer text-xs sm:text-sm md:text-base"
                style={{ fontFamily: '"Montserrat", sans-serif' }}
              >
                Discover the Story
              </Link>
              <BuyButtons className="mt-4" />
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative group perspective-container">
                <div className="book-cover-wrapper">
                  <img 
                    src="/images/intertwined-cover.webp"
                    alt="Intertwined - Latest novel by Patricia Goldstucker"
                    className="w-full max-w-md mx-auto rounded-2xl shadow-2xl book-float book-glow transition-transform duration-500"
                  />
                  {/* Animated light reflection */}
                  <div className="book-shimmer absolute inset-0 max-w-md mx-auto rounded-2xl pointer-events-none"></div>
                  {/* Floating pages effect */}
                  <div className="floating-pages">
                    <div className="page page-1"></div>
                    <div className="page page-2"></div>
                    <div className="page page-3"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Writing Philosophy */}
      <section className="py-16 md:py-32 bg-white/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 scroll-reveal relative inline-block" style={{ fontFamily: '"Playfair Display", serif' }}>
              <span className="relative z-10 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 bg-clip-text text-transparent drop-shadow-lg">
                My Writing Philosophy
              </span>
            </h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full mb-8 scroll-reveal-scale"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Box 1 - Authentic Characters */}
            <div className="scroll-reveal group relative overflow-hidden rounded-3xl p-6 sm:p-8 md:p-10 bg-gradient-to-br from-amber-50 via-white to-amber-100/50 shadow-xl hover:shadow-2xl transition-all duration-700 transform hover:scale-105" style={{ animationDelay: '0.2s' }}>
              {/* Decorative gradient orb top-left */}
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-br from-amber-400/30 to-amber-600/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              
              {/* Decorative gradient line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Border accent - left */}
              <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-gradient-to-b from-transparent via-amber-700 to-transparent group-hover:w-2 transition-all duration-500"></div>
              
              <div className="relative z-10">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-amber-900 mb-3 md:mb-4 transition-all duration-300 group-hover:text-amber-700 group-hover:transform group-hover:translate-x-2" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                  Authentic Characters
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-amber-800 leading-relaxed transition-all duration-300 group-hover:text-amber-900" style={{ fontFamily: '"Lora", serif' }}>
                  Creating deeply human, relatable characters who reflect the beautiful complexity of our multicultural world.
                </p>
              </div>
              
              {/* Decorative corner accent */}
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-amber-300/20 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>

            {/* Box 2 - Cultural Bridges */}
            <div className="scroll-reveal group relative overflow-hidden rounded-3xl p-6 sm:p-8 md:p-10 bg-gradient-to-tl from-amber-50 via-white to-amber-100/50 shadow-xl hover:shadow-2xl transition-all duration-700 transform hover:scale-105" style={{ animationDelay: '0.4s' }}>
              {/* Decorative gradient orb top-right */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-bl from-amber-500/30 to-amber-700/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              
              {/* Decorative gradient line - diagonal */}
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-amber-600/50 via-transparent to-amber-600/50 group-hover:w-2 transition-all duration-500"></div>
              
              {/* Top border accent */}
              <div className="absolute top-0 left-1/4 right-1/4 h-1 bg-gradient-to-r from-transparent via-amber-700 to-transparent group-hover:h-2 transition-all duration-500"></div>
              
              {/* Floating gradient dots */}
              <div className="absolute top-8 right-8 w-2 h-2 bg-amber-600 rounded-full opacity-50 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500"></div>
              <div className="absolute top-12 right-12 w-1 h-1 bg-amber-700 rounded-full opacity-30 group-hover:opacity-80 group-hover:scale-150 transition-all duration-700"></div>
              
              <div className="relative z-10">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-amber-900 mb-3 md:mb-4 transition-all duration-300 group-hover:text-amber-700 group-hover:transform group-hover:-translate-x-2" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                  Cultural Bridges
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-amber-800 leading-relaxed transition-all duration-300 group-hover:text-amber-900" style={{ fontFamily: '"Lora", serif' }}>
                  Weaving together diverse perspectives that celebrate our shared humanity across cultures and continents.
                </p>
              </div>
              
              {/* Decorative bottom gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-amber-200/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>

            {/* Box 3 - Emotional Resonance */}
            <div className="scroll-reveal group relative overflow-hidden rounded-3xl p-6 sm:p-8 md:p-10 bg-gradient-to-tr from-amber-50 via-white to-amber-100/50 shadow-xl hover:shadow-2xl transition-all duration-700 transform hover:scale-105" style={{ animationDelay: '0.6s' }}>
              {/* Decorative gradient orb bottom-right */}
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-tl from-amber-600/30 to-amber-800/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              
              {/* Decorative gradient orb bottom-left */}
              <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-gradient-to-tr from-amber-500/20 to-transparent rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
              
              {/* Bottom border accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent opacity-50 group-hover:opacity-100 group-hover:h-2 transition-all duration-500"></div>
              
              {/* Right border accent */}
              <div className="absolute right-0 top-1/4 bottom-1/4 w-1 bg-gradient-to-b from-transparent via-amber-700 to-transparent opacity-0 group-hover:opacity-100 group-hover:w-2 transition-all duration-500"></div>
              
              {/* Animated gradient line */}
              <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-400/0 to-transparent group-hover:via-amber-400/50 transition-all duration-700"></div>
              
              <div className="relative z-10">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-amber-900 mb-3 md:mb-4 transition-all duration-300 group-hover:text-amber-700 group-hover:transform group-hover:translate-y-1" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                  Emotional Resonance
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-amber-800 leading-relaxed transition-all duration-300 group-hover:text-amber-900" style={{ fontFamily: '"Lora", serif' }}>
                  Stories that touch the heart, inspire transformation, and remind us of the power of connection.
                </p>
              </div>
              
              {/* Decorative corner lines */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-amber-400/30 group-hover:border-amber-600/60 transition-colors duration-500 rounded-tl-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section id="newsletter" className="scroll-mt-24 py-16 md:py-32 bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 relative inline-block" style={{ fontFamily: '"Playfair Display", serif' }}>
            <span className="relative z-10 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 bg-clip-text text-transparent drop-shadow-lg">
              Join My Literary Journey
            </span>
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full mb-8"></div>
          <p className="text-base sm:text-lg md:text-xl text-amber-800 mb-8 md:mb-12 leading-relaxed" style={{ fontFamily: '"Lora", serif' }}>
            Subscribe to receive updates about new releases, exclusive content, and upcoming events
          </p>
          <form id="newsletter-form" name="newsletter" onSubmit={handleNewsletterSubmit} className="flex flex-row gap-4 max-w-2xl mx-auto">
            <p hidden><label>Leave this empty: <input name="bot-field" /></label></p>
            <input 
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="flex-1 px-4 sm:px-5 md:px-6 py-2.5 sm:py-3 md:py-4 rounded-lg border-2 border-amber-300 focus:outline-none focus:border-amber-600 bg-white text-amber-900 text-xs sm:text-sm md:text-base"
              style={{ fontFamily: '"Lora", serif' }}
            />
            <button 
              type="submit"
              className="bg-amber-700 hover:bg-amber-800 text-white px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer text-xs sm:text-sm md:text-base"
              style={{ fontFamily: '"Montserrat", sans-serif' }}
            >
              {newsletterStatus === 'sending' ? 'Sending...' : 'Subscribe'}
            </button>
          </form>
          {newsletterStatus === 'success' && (
            <p className="mt-4 text-amber-800" style={{ fontFamily: '"Lora", serif' }}>Thank you for subscribing!</p>
          )}
          {newsletterStatus === 'error' && (
            <p className="mt-4 text-red-700" style={{ fontFamily: '"Lora", serif' }}>Something went wrong. Please try again.</p>
          )}
        </div>
      </section>

      {/* Newsletter Modal */}
      {showNewsletter && (
        <div className="fixed inset-0 bg-amber-900/50 flex items-center justify-center p-4 z-50 animate-fade-in-up">
          <div className="bg-amber-50 rounded-2xl max-w-md w-full p-6 sm:p-8 transform scale-95 animate-fade-in-up corner-fold">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-amber-900">Stay Connected</h3>
              <button 
                onClick={() => setShowNewsletter(false)}
                className="text-amber-700 hover:text-amber-900 text-2xl w-8 h-8 flex items-center justify-center transform hover:scale-110 transition-transform duration-200"
              >
                <i className="ri-close-line w-6 h-6 flex items-center justify-center"></i>
              </button>
            </div>
            <p className="text-amber-800 mb-6 text-xs sm:text-sm md:text-base">
              Be the first to know about new releases, exclusive content, and upcoming events.
            </p>
            <button 
              onClick={() => setShowNewsletter(false)}
              className="w-full bg-amber-800 text-white py-3 rounded-lg font-semibold hover:bg-amber-900 transition-all duration-300 transform hover:scale-105 cursor-pointer text-xs sm:text-sm md:text-base"
            >
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      )}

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
