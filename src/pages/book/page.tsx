import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';

const BookPage = () => {
  const [showExcerpt, setShowExcerpt] = useState(false);
  const [readerRating, setReaderRating] = useState<number | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [showBadge, setShowBadge] = useState(false);

  const [displayRating, setDisplayRating] = useState<number | null>(null);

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

  // Animate number changes
  const animateNumber = (
    start: number,
    end: number,
    setter: (val: number) => void,
    duration: number = 1000,
    decimals: number = 0
  ) => {
    const startTime = Date.now();
    const difference = end - start;

    const step = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = start + difference * easeOutQuart;

      setter(
        decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.round(current)
      );

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  useEffect(() => {
    if (isRecentlyUpdated(lastUpdated)) {
      const timer = setTimeout(() => setShowBadge(true), 300);
      return () => clearTimeout(timer);
    } else {
      setShowBadge(false);
    }
  }, [lastUpdated]);

  useEffect(() => {
    fetchLiveStats();

    const channel = supabase
      .channel('books-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'books',
          filter: 'title=eq.Intertwined',
        },
        (payload) => {
          console.log('📊 Live update received:', payload);
          if (payload.new && typeof payload.new === 'object') {
            const newData = payload
              .new as {
              reader_rating?: number | null;
              updated_at?: string;
            };
            if (newData.reader_rating !== undefined) {
              if (newData.reader_rating !== null && displayRating !== null) {
                animateNumber(
                  displayRating,
                  newData.reader_rating,
                  setDisplayRating,
                  1500,
                  1
                );
              } else {
                setDisplayRating(newData.reader_rating);
              }
              setReaderRating(newData.reader_rating);
            }
            if (newData.updated_at) {
              setLastUpdated(newData.updated_at);
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [displayRating]);

  const fetchLiveStats = async () => {
    try {
      const { data, error } = await supabase
        .from('books')
        .select('reader_rating, updated_at')
        .eq('title', 'Intertwined')
        .maybeSingle();

      if (!error && data) {
        setReaderRating(data.reader_rating);
        setDisplayRating(data.reader_rating);
        if (data.updated_at) {
          setLastUpdated(data.updated_at);
        }
      }
    } catch (error) {
      console.error('Error fetching live stats:', error);
    }
  };



  return (
    <div className="min-h-screen book-page relative overflow-hidden bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6] corner-vines side-vines">
      {/* Side Vine Elements */}
      <div className="vine-left-top"></div>
      <div className="vine-left-middle"></div>
      <div className="vine-left-bottom"></div>
      <div className="vine-right-top"></div>
      <div className="vine-right-middle"></div>
      <div className="vine-right-bottom"></div>

      {/* Artistic Side Pillar */}
      <div className="fixed left-0 top-0 h-full w-16 artistic-pillar z-10">
        <div className="pillar-ornament" style={{ top: '10%' }}></div>
        <div
          className="pillar-ornament"
          style={{ top: '30%', animationDelay: '1s' }}
        ></div>
        <div
          className="pillar-ornament"
          style={{ top: '50%', animationDelay: '2s' }}
        ></div>
        <div
          className="pillar-ornament"
          style={{ top: '70%', animationDelay: '1.5s' }}
        ></div>
        <div
          className="pillar-ornament"
          style={{ top: '90%', animationDelay: '0.5s' }}
        ></div>
      </div>

      <Navigation />

      {/* Hero Section */}
      <div className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6]">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 2px 2px, rgba(139, 69, 19, 0.15) 1px, transparent 0)',
              backgroundSize: '32px 32px',
            }}
          ></div>
          <div className="absolute top-20 left-10 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-300/15 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1
            className="text-6xl md:text-7xl font-bold leading-tight mb-8 relative inline-block"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            <span className="relative z-10 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 bg-clip-text text-transparent drop-shadow-lg">
              Intertwined
            </span>
          </h1>
          <p
            className="text-2xl md:text-3xl mb-8 text-amber-900"
            style={{ fontFamily: '"Lora", serif' }}
          >
            A Story of Sisterhood, Resilience, and Transformation
          </p>
          <p
            className="text-lg md:text-xl text-amber-800 max-w-3xl mx-auto leading-relaxed font-medium"
            style={{ fontFamily: '"Lora", serif' }}
          >
            Three women. Three continents. One unbreakable bond. Discover how their
            lives intertwine across cultures, challenges, and the power of chosen
            family.
          </p>
        </div>
      </div>

      {/* Book Overview with Interactive Elements */}
      <section className="py-32 bg-white/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div className="text-center">
              <div className="relative inline-block">
                <img
                  src="https://static.readdy.ai/image/0672a59a189238baa099ac5ddecca9c0/0f225dd02cd5c3fb705ef991d49c4cd7.png"
                  alt="Intertwined book cover by Patricia Goldstucker"
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500 cursor-pointer"
                />
                <div className="absolute -top-4 -right-4 bg-amber-800 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Latest Release
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white text-amber-900 px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                  Contemporary Fiction
                </div>
              </div>

              {/* Dynamic Book Stats - LIVE from Supabase */}
              <div className="mt-12">
                {/* Recently Updated Badge */}
                {showBadge && lastUpdated && (
                  <div
                    className="flex items-center justify-center mb-4"
                    style={{
                      animation: 'fadeSlideIn 0.5s ease-out forwards',
                    }}
                  >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-full shadow-sm">
                      <div className="relative flex items-center justify-center w-5 h-5">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-30 animate-ping"></span>
                        <i className="ri-refresh-line text-emerald-600 text-sm w-4 h-4 flex items-center justify-center"></i>
                      </div>
                      <span className="text-xs font-semibold text-emerald-700 whitespace-nowrap">
                        Recently Updated
                      </span>
                      <span className="text-xs text-emerald-500 font-medium whitespace-nowrap">
                        {getTimeAgo(lastUpdated)}
                      </span>
                    </div>
                  </div>
                )}
                <div className="flex justify-center">
                  <div className="relative group text-center p-6 bg-gradient-to-br from-white via-amber-50/30 to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-emerald-500 backdrop-blur-sm overflow-hidden max-w-xs w-full">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                      <div
                        className="text-3xl font-bold text-amber-900 mb-2 transition-all duration-1000"
                        style={{ fontFamily: '"Bodoni Moda", serif' }}
                      >
                        {displayRating !== null ? `${displayRating.toFixed(1)}/5` : 'N/A'}
                      </div>
                      <div className="text-sm text-amber-700 font-medium" style={{ fontFamily: '"Lora", serif' }}>
                        Reader Rating
                      </div>
                      {displayRating !== null ? (
                        <div className="flex justify-center mt-3">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50"></div>
                        </div>
                      ) : (
                        <div className="flex justify-center mt-2">
                          <span className="text-xs text-amber-600">Not Available Yet</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-amber-900" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                About the Novel
              </h2>

              <p className="text-xl text-amber-800 leading-relaxed" style={{ fontFamily: '"Lora", serif' }}>
                Three women—Anais, Mia, and Harper—discover their lives are powerfully
                connected as they navigate struggles and find strength in sisterhood.
              </p>

              {/* Central Themes */}
              <div className="relative group bg-gradient-to-br from-amber-50 via-white to-amber-50/50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 backdrop-blur-sm overflow-hidden border-2 border-amber-200/50">
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-amber-300/20 to-transparent rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-amber-400/20 to-transparent rounded-full blur-2xl"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-amber-900 mb-6" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                    Central Themes
                  </h3>
                  <div className="w-20 h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-transparent mb-6 rounded-full"></div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/60 hover:bg-white/90 transition-all duration-300 border-l-4 border-amber-600 shadow-sm hover:shadow-md">
                      <div className="w-2 h-2 bg-amber-600 rounded-full flex-shrink-0"></div>
                      <span className="text-amber-800 font-medium" style={{ fontFamily: '"Lora", serif' }}>
                        Sisterhood &amp; Friendship
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/60 hover:bg-white/90 transition-all duration-300 border-l-4 border-amber-700 shadow-sm hover:shadow-md">
                      <div className="w-2 h-2 bg-amber-700 rounded-full flex-shrink-0"></div>
                      <span className="text-amber-800 font-medium" style={{ fontFamily: '"Lora", serif' }}>
                        Healing &amp; Resilience
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/60 hover:bg-white/90 transition-all duration-300 border-l-4 border-amber-800 shadow-sm hover:shadow-md">
                      <div className="w-2 h-2 bg-amber-800 rounded-full flex-shrink-0"></div>
                      <span className="text-amber-800 font-medium" style={{ fontFamily: '"Lora", serif' }}>
                        Self-Discovery
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/60 hover:bg-white/90 transition-all duration-300 border-l-4 border-amber-900 shadow-sm hover:shadow-md">
                      <div className="w-2 h-2 bg-amber-900 rounded-full flex-shrink-0"></div>
                      <span className="text-amber-800 font-medium" style={{ fontFamily: '"Lora", serif' }}>
                        Finding True Love
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Publication Details */}
              <div className="relative group bg-gradient-to-tl from-amber-50 via-white to-amber-50/50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 backdrop-blur-sm overflow-hidden border-2 border-amber-300/50">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-400/20 to-transparent rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-amber-300/20 to-transparent rounded-full blur-2xl"></div>
                <div className="absolute inset-0 bg-gradient-to-tl from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-amber-900 mb-6" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                    Publication Details
                  </h3>
                  <div className="w-20 h-1 bg-gradient-to-r from-amber-700 via-amber-500 to-transparent mb-6 rounded-full"></div>
                  <div className="space-y-4" style={{ fontFamily: '"Lora", serif' }}>
                    <div className="flex justify-between items-center p-4 rounded-xl bg-white/60 hover:bg-white/90 transition-all duration-300 border-r-4 border-amber-600 shadow-sm hover:shadow-md">
                      <span className="font-semibold text-amber-900">Genre</span>
                      <span className="text-amber-800">Contemporary Fiction</span>
                    </div>
                    <div className="flex justify-between items-center p-4 rounded-xl bg-white/60 hover:bg-white/90 transition-all duration-300 border-r-4 border-amber-700 shadow-sm hover:shadow-md">
                      <span className="font-semibold text-amber-900">Pages</span>
                      <span className="text-amber-800">368</span>
                    </div>
                    <div className="flex justify-between items-center p-4 rounded-xl bg-white/60 hover:bg-white/90 transition-all duration-300 border-r-4 border-amber-800 shadow-sm hover:shadow-md">
                      <span className="font-semibold text-amber-900">Language</span>
                      <span className="text-amber-800">English</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Plot Synopsis */}
      <section id="synopsis" className="py-32 bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-amber-900 mb-6" style={{ fontFamily: '"Bodoni Moda", serif' }}>
              Synopsis
            </h2>
            <div className="max-w-4xl mx-auto space-y-6 text-left">
              <p className="text-xl text-amber-800 leading-relaxed" style={{ fontFamily: '"Lora", serif' }}>
                &quot;Intertwined&quot; by Patricia Goldstucker is a gripping novel that showcases the
                interconnected lives of three single women - Anais, Mia, and Harper - each facing their
                unique struggles and aspirations at the forefront of the story. Anais, recently divorced,
                emerges from a tumultuous marriage that left her deeply scarred by her husband. Mia,
                fiercely career-oriented, has never married and steers the challenges of balancing
                personal and professional fulfillment. Harper, a jet setter with a glamorous lifestyle,
                finds herself trapped in an unhappy relationship, seeking solace and adventure through
                her travels around the world.
              </p>
              <p className="text-xl text-amber-800 leading-relaxed" style={{ fontFamily: '"Lora", serif' }}>
                As the story unfolds, the lives of Anais, Mia, and Harper become intricately intertwined,
                leading to a deep and lasting friendship that transcends their individual struggles. Through
                shared experiences, they navigate the trials of life, facing abuse, tragedies, and tears,
                while also celebrating joys and triumphs together. Their collective strength allows them to
                confront their pasts, heal their wounds, and prioritize what truly matters in their lives.
              </p>
              <p className="text-xl text-amber-800 leading-relaxed" style={{ fontFamily: '"Lora", serif' }}>
                Goldstucker&apos;s exploration of human connection and the impact of past decisions on
                present circumstances adds depth to the narrative, highlighting the enduring power of
                friendship and resilience. As the women&apos;s lives converge, they are forced to address
                their pasts and make choices that will shape their futures, find unexpected true love, and
                ultimately discover the transformative power of sisterhood and unwavering support.
              </p>
            </div>
          </div>

          <div className="text-center mb-20 mt-20">
            <h3 className="text-4xl font-bold text-amber-900 mb-6" style={{ fontFamily: '"Bodoni Moda", serif' }}>
              Meet the Characters
            </h3>
          </div>

          {/* Character Profiles */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
            {/* Mia */}
            <article className="relative group bg-gradient-to-br from-white to-amber-50/30 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-amber-100/50 backdrop-blur-sm overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-amber-900 mb-2">Mia</h3>
                  <p className="text-amber-700 font-semibold">The Resilient Survivor</p>
                </div>
                <p className="text-amber-800 leading-relaxed mb-6" style={{ fontFamily: '"Lora", serif' }}>
                  A woman who has endured profound loss and hardship. Her journey is one of survival,
                  strength, and the search for peace after trauma.
                </p>
                <div className="aspect-[5/6] overflow-hidden rounded-xl shadow-md">
                  <img
                    src="https://storage.helloreaddy.io/project_files/5c55e8bb-6acd-40a8-a0f8-f3118c389867/47986cc8-a755-4b4c-abdc-3780d4194252_compressed_cd3d8af5-271c-4f19-b5a7-8b2ffdef2044.webp"
                    alt="Mia - The Resilient Survivor"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </article>

            {/* Anaïs */}
            <article className="relative group bg-gradient-to-br from-white to-amber-50/30 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-amber-100/50 backdrop-blur-sm overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-amber-900 mb-2">Anaïs</h3>
                  <p className="text-amber-700 font-semibold">The Compassionate Healer</p>
                </div>
                <p className="text-amber-800 leading-relaxed mb-6" style={{ fontFamily: '"Lora", serif' }}>
                  A nurturing soul who finds purpose in helping others. Her empathy and wisdom become the
                  glue that binds these three women together.
                </p>
                <div className="aspect-[5/6] overflow-hidden rounded-xl shadow-md">
                  <img
                    src="https://storage.helloreaddy.io/project_files/5c55e8bb-6acd-40a8-a0f8-f3118c389867/94f257dc-dd7f-46a4-bc68-cb211591dc7b_compressed_ac24ce47-0eef-48fa-af23-e5f90517f105.webp"
                    alt="Anaïs - The Compassionate Healer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </article>

            {/* Harper */}
            <article className="relative group bg-gradient-to-br from-white to-amber-50/30 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-amber-100/50 backdrop-blur-sm overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-amber-900 mb-2">Harper</h3>
                  <p className="text-amber-700 font-semibold">The Wandering Spirit</p>
                </div>
                <p className="text-amber-800 leading-relaxed mb-6" style={{ fontFamily: '"Lora", serif' }}>
                  A free spirit searching for belonging. Her journey across continents mirrors her
                  internal quest to find where she truly fits in the world.
                </p>
                <div className="aspect-[5/6] overflow-hidden rounded-xl shadow-md">
                  <img
                    src="https://storage.helloreaddy.io/project_files/5c55e8bb-6acd-40a8-a0f8-f3118c389867/b7314c0f-6a02-4e1d-8abc-32627ad26524_compressed_c034f61c-154b-4204-9185-5c177e60975c.webp"
                    alt="Harper - The Wandering Spirit"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Book Excerpt Modal */}
      {showExcerpt && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl max-h-[80vh] overflow-y-auto p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-black">Chapter One Excerpt</h3>
              <button
                onClick={() => setShowExcerpt(false)}
                className="text-gray-500 hover:text-black text-2xl w-8 h-8 flex items-center justify-center cursor-pointer"
              >
                <i className="ri-close-line w-6 h-6 flex items-center justify-center"></i>
              </button>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                Anais stared at the divorce papers spread across her kitchen table, the morning light casting
                long shadows through the window. Three years of marriage reduced to legal terminology and asset
                division. She traced her finger along the signature line, remembering the woman who had signed
                her marriage certificate with such hope and certainty.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                That woman felt like a stranger now. The bruises had healed, but the scars ran deeper than
                skin. She folded the papers carefully, placed them in the manila envelope, and for the first
                time in months, allowed herself to imagine what freedom might feel like.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Across town, Mia was already at her desk by 6 AM, reviewing quarterly reports and preparing for
                another day of proving herself in a world that still questioned whether a woman could lead with
                both strength and compassion. At thirty-five, she had built an empire, but lately, the corner
                office felt more like a beautiful prison.
              </p>
              <p className="text-gray-700 leading-relaxed italic">
                None of them knew that their lives were about to intersect in ways that would change everything
                they thought they knew about love, friendship, and the courage it takes to start over...
              </p>
            </div>
            <div className="mt-8 text-center">
              <button
                onClick={() => setShowExcerpt(false)}
                className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                Continue Reading
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Related Content */}
      <section className="py-32 bg-gradient-to-br from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-black mb-6" style={{ fontFamily: '"Playfair Display", serif' }}>
              Explore More
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Continue your journey with Patricia Goldstucker
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link to="/about" className="group">
              <div className="relative bg-gradient-to-br from-white via-amber-50/20 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 backdrop-blur-sm overflow-hidden group-hover:transform group-hover:scale-105 border-2 border-amber-200/50">
                <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-amber-300/10 to-transparent rounded-full blur-xl"></div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-amber-400/10 to-transparent rounded-full blur-xl"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-700 to-amber-800 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md">
                    <i className="ri-user-heart-line text-white text-2xl w-8 h-8 flex items-center justify-center"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-amber-900 mb-4 text-center" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                    About Patricia
                  </h3>
                  <p className="text-amber-800 text-center leading-relaxed" style={{ fontFamily: '"Lora", serif' }}>
                    Learn about the author&apos;s multicultural background and writing journey.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events" className="group">
              <div className="relative bg-gradient-to-tl from-white via-amber-50/20 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 backdrop-blur-sm overflow-hidden group-hover:transform group-hover:scale-105 border-2 border-amber-200/50">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-400/10 to-transparent rounded-full blur-xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-amber-300/10 to-transparent rounded-full blur-xl"></div>
                <div className="absolute inset-0 bg-gradient-to-tl from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-700 to-amber-800 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md">
                    <i className="ri-calendar-event-line text-white text-2xl w-8 h-8 flex items-center justify-center"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-amber-900 mb-4 text-center" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                    Upcoming Events
                  </h3>
                  <p className="text-amber-800 text-center leading-relaxed" style={{ fontFamily: '"Lora", serif' }}>
                    Join Patricia at book readings, signings, and literary events.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/contact" className="group">
              <div className="relative bg-gradient-to-tr from-white via-amber-50/20 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 backdrop-blur-sm overflow-hidden group-hover:transform group-hover:scale-105 border-2 border-amber-200/50">
                <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-amber-300/10 to-transparent rounded-full blur-xl"></div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-amber-400/10 to-transparent rounded-full blur-xl"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-700 to-amber-800 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md">
                    <i className="ri-mail-line text-white text-2xl w-8 h-8 flex items-center justify-center"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-amber-900 mb-4 text-center" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                    Get in Touch
                  </h3>
                  <p className="text-amber-800 text-center leading-relaxed" style={{ fontFamily: '"Lora", serif' }}>
                    Connect with Patricia for book clubs, interviews, and inquiries.
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Book",
        "name": "Intertwined",
        "author": { "@type": "Person", "name": "Patricia Goldstucker" },
        "description": "A powerful story of three women whose lives become beautifully connected through sisterhood, resilience, and transformation.",
        "genre": "Contemporary Fiction",
        "numberOfPages": 368,
        "inLanguage": "en",
        "image": "https://static.readdy.ai/image/0672a59a189238baa099ac5ddecca9c0/0f225dd02cd5c3fb705ef991d49c4cd7.png",
        "url": `${import.meta.env.VITE_SITE_URL || "https://patriciagoldstucker.com"}/book`,
        "publisher": { "@type": "Organization", "name": "Independent Publisher" }
      })}</script>

      <Footer />
    </div>
  );
};

export default BookPage;
