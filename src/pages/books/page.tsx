import { useState, useEffect } from 'react';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';

const BooksPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [readerRating, setReaderRating] = useState<number | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [showBadge, setShowBadge] = useState(false);

  const isRecentlyUpdated = (updatedAt: string | null): boolean => {
    if (!updatedAt) return false;
    const updated = new Date(updatedAt).getTime();
    const now = Date.now();
    const twentyFourHours = 24 * 60 * 60 * 1000;
    return now - updated < twentyFourHours;
  };

  const getTimeAgo = (updatedAt: string | null): string => {
    if (!updatedAt) return '';
    const updated = new Date(updatedAt).getTime();
    const now = Date.now();
    const diffMs = now - updated;
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return '';
  };

  useEffect(() => {
    setIsVisible(true);
    fetchLiveStats();
  }, []);

  useEffect(() => {
    if (isRecentlyUpdated(lastUpdated)) {
      const timer = setTimeout(() => setShowBadge(true), 300);
      return () => clearTimeout(timer);
    } else {
      setShowBadge(false);
    }
  }, [lastUpdated]);

  const fetchLiveStats = async () => {
    try {
      const { data, error } = await supabase
        .from('books')
        .select('reader_rating, updated_at')
        .eq('title', 'Intertwined')
        .maybeSingle();

      if (!error && data) {
        setReaderRating(data.reader_rating || null);
        setLastUpdated(data.updated_at || null);
      }
    } catch (error) {
      console.error('Error fetching live stats:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6] corner-vines side-vines">
      {/* Side Vine Elements */}
      <div className="vine-left-top"></div>
      <div className="vine-left-middle"></div>
      <div className="vine-left-bottom"></div>
      <div className="vine-right-top"></div>
      <div className="vine-right-middle"></div>
      <div className="vine-right-bottom"></div>

      <Navigation />

      {/* Artistic Side Pillar */}
      <div className="fixed left-0 top-0 h-full w-8 lg:w-16 artistic-pillar z-10">
        <div className="pillar-ornament" style={{ top: '10%' }}></div>
        <div className="pillar-ornament" style={{ top: '30%', animationDelay: '1s' }}></div>
        <div className="pillar-ornament" style={{ top: '50%', animationDelay: '2s' }}></div>
        <div className="pillar-ornament" style={{ top: '70%', animationDelay: '1.5s' }}></div>
        <div className="pillar-ornament" style={{ top: '90%', animationDelay: '0.5s' }}></div>
      </div>

      {/* Book spine decoration */}
      <div className="fixed left-0 top-0 bottom-0 w-8 lg:w-12 book-spine z-10"></div>

      <main className="relative z-20 ml-8 lg:ml-12">
        {/* Hero Section */}
        <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto text-center">
            <div className="space-y-6 sm:space-y-8 scroll-reveal">
              <h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 sm:mb-8 relative inline-block"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                <span className="relative z-10 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 bg-clip-text text-transparent drop-shadow-lg">
                  Literary Collection
                </span>
              </h1>
              <div className="w-20 sm:w-24 md:w-32 h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600 mx-auto rounded-full mb-6 sm:mb-8 md:mb-10"></div>
              <p className="text-base sm:text-lg md:text-xl text-amber-800 leading-relaxed max-w-4xl mx-auto font-light">
                Discover Patricia Goldstucker's compelling contemporary fiction that explores the depths of human connection,
                resilience, and the transformative power of authentic relationships.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Book: Intertwined */}
        <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white/40">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 md:gap-20 items-center">
              {/* Book Cover */}
              <div className="text-center scroll-reveal-left">
                <div className="relative inline-block">
                  <img
                    src="https://static.readdy.ai/image/0672a59a189238baa099ac5ddecca9c0/0f225dd02cd5c3fb705ef991d49c4cd7.png"
                    alt="Intertwined book cover by Patricia Goldstucker"
                    className="w-full max-w-sm sm:max-w-md md:max-w-lg mx-auto rounded-xl sm:rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-500 cursor-pointer"
                  />
                  <div className="absolute -top-3 sm:-top-4 -right-3 sm:-right-4 bg-amber-800 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold">
                    Latest Release
                  </div>
                  <div className="absolute -bottom-3 sm:-bottom-4 -left-3 sm:-left-4 bg-white text-amber-800 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg">
                    Contemporary Fiction
                  </div>
                </div>

                {/* Dynamic Book Stats - LIVE from Supabase */}
                <div className="mt-8 sm:mt-10 md:mt-12">
                  {/* Recently Updated Badge */}
                  {showBadge && lastUpdated && (
                    <div
                      className="flex items-center justify-center mb-4 animate-fade-in"
                      style={{
                        animation: 'fadeSlideIn 0.5s ease-out forwards',
                      }}
                    >
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-full shadow-sm">
                        <div className="relative flex items-center justify-center w-5 h-5">
                          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-30 animate-ping"></span>
                          <i className="ri-refresh-line text-emerald-600 text-sm w-4 h-4 flex items-center justify-center"></i>
                        </div>
                        <span className="text-xs font-semibold text-emerald-700 whitespace-nowrap">Recently Updated</span>
                        <span className="text-xs text-emerald-500 font-medium whitespace-nowrap">{getTimeAgo(lastUpdated)}</span>
                      </div>
                    </div>
                  )}
                  <div className="flex justify-center">
                    <div className="relative group text-center p-4 sm:p-5 md:p-6 bg-gradient-to-br from-white/80 to-amber-50/50 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-amber-700 backdrop-blur-sm overflow-hidden max-w-xs w-full">
                      <div className="absolute top-0 right-0 text-6xl sm:text-7xl md:text-8xl font-bold text-amber-900/5" style={{ fontFamily: '"Playfair Display", serif' }}>
                        ★
                      </div>
                      <div className="relative z-10">
                        <div className="text-2xl sm:text-3xl font-bold text-amber-900 mb-1.5 sm:mb-2 transition-all duration-1000">
                          {readerRating !== null ? `${readerRating.toFixed(1)}/5` : 'N/A'}
                        </div>
                        <div className="text-xs sm:text-sm text-amber-700 font-medium">Reader Rating</div>
                        <div className="flex justify-center mt-2 sm:mt-3">
                          {readerRating !== null ? (
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50"></div>
                          ) : (
                            <div className="text-[10px] text-amber-600/70 font-medium">Not Available Yet</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Book Details */}
              <div className="space-y-6 sm:space-y-8 scroll-reveal-right">
                <div className="space-y-3 sm:space-y-4">
                  <h2
                    className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-900"
                    style={{ fontFamily: '"Playfair Display", serif' }}
                  >
                    Intertwined
                  </h2>
                  <p className="text-xl sm:text-2xl text-amber-700 font-light">by Patricia Goldstucker</p>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4">
                    <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-amber-100 text-amber-800 text-xs sm:text-sm font-semibold rounded-full">
                      Contemporary Fiction
                    </span>
                    <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-amber-100 text-amber-800 text-xs sm:text-sm font-semibold rounded-full">
                      368 Pages
                    </span>
                  </div>
                </div>

                <p className="text-base sm:text-lg md:text-xl text-amber-900 leading-relaxed">
                  Three women. Three journeys. One unbreakable bond. A gripping novel that showcases the interconnected lives of
                  Anais, Mia, and Harper—three single women facing unique struggles who discover the transformative power of
                  sisterhood and unwavering support.
                </p>

                <div className="relative group bg-gradient-to-br from-white/80 to-amber-50/50 p-6 sm:p-7 md:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-amber-700 backdrop-blur-sm overflow-hidden">
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 text-7xl sm:text-8xl md:text-9xl font-bold text-amber-900/5" style={{ fontFamily: '"Playfair Display", serif' }}>
                    01
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-lg sm:text-xl font-bold text-amber-900 mb-3 sm:mb-4">About the Story</h3>
                    <p className="text-sm sm:text-base text-amber-800 leading-relaxed">
                      Through shared experiences, they navigate the trials of life, facing abuse, tragedies, and tears, while also
                      celebrating joys and triumphs together. Their collective strength allows them to confront their pasts,
                      heal their wounds, and prioritize what truly matters in their lives.
                    </p>
                  </div>
                </div>

                {/* Central Themes */}
                <div className="relative group bg-gradient-to-br from-white/80 to-amber-50/50 p-6 sm:p-7 md:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-amber-700 backdrop-blur-sm overflow-hidden">
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 text-7xl sm:text-8xl md:text-9xl font-bold text-amber-900/5" style={{ fontFamily: '"Playfair Display", serif' }}>
                    02
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-lg sm:text-xl font-bold text-amber-900 mb-4 sm:mb-5 md:mb-6">Central Themes</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                      {['Sisterhood & Friendship', 'Healing & Resilience', 'Self-Discovery', 'Finding True Love'].map(
                        (theme, idx) => (
                          <div
                            key={idx}
                            className="flex items-center space-x-2 sm:space-x-3 p-2.5 sm:p-3 rounded-xl bg-white/50 hover:bg-white/80 transition-colors duration-200 border-l-2 border-amber-600"
                          >
                            <span className="text-xs sm:text-sm md:text-base text-amber-800 font-medium">{theme}</span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link
                    to="/book"
                    className="bg-amber-800 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-amber-900 transition-all duration-300 transform hover:scale-105 hover:shadow-lg whitespace-nowrap cursor-pointer text-center text-sm sm:text-base"
                  >
                    Read Full Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Awards and Recognition */}
        <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 md:mb-20 scroll-reveal">
              <h2
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 relative inline-block"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                <span className="relative z-10 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 bg-clip-text text-transparent drop-shadow-lg">
                  Critical Acclaim
                </span>
              </h2>
              <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-400 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
              {[
                {
                  number: '01',
                  title: "Reader's Choice",
                  description:
                    'Highly rated by readers worldwide for its authentic portrayal of female friendship and resilience.',
                  delay: '0.1s',
                },
                {
                  number: '02',
                  title: 'Contemporary Fiction',
                  description:
                    'Recognized for its compelling narrative and deep exploration of human relationships.',
                  delay: '0.3s',
                },
                {
                  number: '03',
                  title: 'Emotional Impact',
                  description: 'Praised for its ability to connect with readers on a profound emotional level.',
                  delay: '0.5s',
                },
              ].map((award, index) => (
                <div
                  key={index}
                  className="relative group text-left bg-gradient-to-br from-white/80 to-amber-50/50 p-6 sm:p-7 md:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-amber-700 backdrop-blur-sm overflow-hidden scroll-reveal-scale hover:transform hover:scale-105"
                  style={{ animationDelay: award.delay }}
                >
                  <div className="absolute top-3 sm:top-4 right-3 sm:right-4 text-7xl sm:text-8xl md:text-9xl font-bold text-amber-900/5" style={{ fontFamily: '"Playfair Display", serif' }}>
                    {award.number}
                  </div>
                  <div className="relative z-10">
                    <h3
                      className="text-2xl sm:text-3xl font-bold text-amber-900 mb-4 sm:mb-5 md:mb-6"
                      style={{ fontFamily: '"Playfair Display", serif' }}
                    >
                      {award.title}
                    </h3>
                    <div className="w-12 sm:w-14 md:w-16 h-1 bg-gradient-to-r from-amber-600 to-amber-400 mb-4 sm:mb-5 md:mb-6 rounded-full"></div>
                    <p className="text-sm sm:text-base md:text-lg text-amber-800 leading-relaxed">
                      {award.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Page number */}
      <div className="fixed bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8 bg-white/80 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-lg z-30">
        <span className="text-amber-800 font-medium text-sm sm:text-base">Page 3</span>
      </div>

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Patricia Goldstucker's Literary Collection",
        "description": "Discover Patricia Goldstucker's compelling contemporary fiction that explores the depths of human connection, resilience, and transformation.",
        "url": `${import.meta.env.VITE_SITE_URL || "https://patriciagoldstucker.com"}/books`,
        "image": "https://static.readdy.ai/image/0672a59a189238baa099ac5ddecca9c0/0f225dd02cd5c3fb705ef991d49c4cd7.png",
        "mainEntity": {
          "@type": "ItemList",
          "itemListElement": [{
            "@type": "ListItem",
            "position": 1,
            "item": {
              "@type": "Book",
              "name": "Intertwined",
              "author": { "@type": "Person", "name": "Patricia Goldstucker" },
              "genre": "Contemporary Fiction",
              "numberOfPages": 368,
              "inLanguage": "en",
              "image": "https://static.readdy.ai/image/0672a59a189238baa099ac5ddecca9c0/0f225dd02cd5c3fb705ef991d49c4cd7.png"
            }
          }]
        }
      })}</script>

      <Footer />
    </div>
  );
};

export default BooksPage;
