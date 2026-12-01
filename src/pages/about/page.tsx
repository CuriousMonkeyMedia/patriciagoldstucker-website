import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import { usePageMeta } from '../../hooks/usePageMeta';

// Fix default marker icons for Leaflet in Vite
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom amber pin icon
const createAmberIcon = (isActive: boolean) =>
  L.divIcon({
    className: '',
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;animation:pin-bounce 1.4s ease-in-out infinite;">
        <div style="
          width:22px;height:22px;
          background:${isActive ? '#92400e' : '#b45309'};
          border:3px solid white;
          border-radius:50% 50% 50% 0;
          transform:rotate(-45deg);
          box-shadow:0 3px 10px rgba(0,0,0,0.35);
          display:flex;align-items:center;justify-content:center;
        ">
          <div style="width:7px;height:7px;background:${isActive ? '#fcd34d' : '#fef3c7'};border-radius:50%;transform:rotate(45deg);"></div>
        </div>
      </div>
    `,
    iconSize: [22, 30],
    iconAnchor: [11, 30],
    popupAnchor: [0, -32],
  });

// Fly-to helper component
const FlyToLocation = ({ coords }: { coords: [number, number] | null }) => {
  const map = useMap();
  useEffect(() => {
    if (coords) {
      map.flyTo(coords, 6, { duration: 1.4 });
    }
  }, [coords, map]);
  return null;
};

const AboutPage = () => {
  usePageMeta('About Patricia Goldstucker | Author of Intertwined', 'Meet Patricia Goldstucker, a Boston-based contemporary fiction author whose life across South America, Miami, Washington DC and New York shapes her stories.', '/about');
  const [isVisible, setIsVisible] = useState(false);
  const [activeLocation, setActiveLocation] = useState<number | null>(null);
  const [flyTarget, setFlyTarget] = useState<[number, number] | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const locations = [
    {
      city: 'Montreal',
      country: 'Canada',
      description: 'Where the love of novels began',
      coords: [45.5017, -73.5673] as [number, number],
    },
    {
      city: 'Boston',
      country: 'USA',
      description: 'Home and inspiration',
      coords: [42.3601, -71.0589] as [number, number],
    },
    {
      city: 'New York',
      country: 'USA',
      description: 'The pulse of creativity',
      coords: [40.7128, -74.006] as [number, number],
    },
    {
      city: 'Washington DC',
      country: 'USA',
      description: 'Building connections and business',
      coords: [38.9072, -77.0369] as [number, number],
    },
    {
      city: 'Miami',
      country: 'USA',
      description: 'Vibrant multicultural experiences',
      coords: [25.7617, -80.1918] as [number, number],
    },
    {
      city: 'South America',
      country: 'Multiple Countries',
      description: 'Cultural richness and discovery',
      coords: [-8.7832, -55.4915] as [number, number],
    },
  ];

  const handleLocationClick = (index: number) => {
    const next = activeLocation === index ? null : index;
    setActiveLocation(next);
    if (next !== null) setFlyTarget(locations[next].coords);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6] corner-vines side-vines">
      <div className="scroll-progress" id="scroll-progress"></div>
      <div className="vine-left-top"></div>
      <div className="vine-left-middle"></div>
      <div className="vine-left-bottom"></div>
      <div className="vine-right-top"></div>
      <div className="vine-right-middle"></div>
      <div className="vine-right-bottom"></div>

      <Navigation />

      <div className="fixed left-0 top-0 h-full w-8 lg:w-16 artistic-pillar z-10">
        <div className="pillar-ornament" style={{ top: '10%' }}></div>
        <div className="pillar-ornament" style={{ top: '30%', animationDelay: '1s' }}></div>
        <div className="pillar-ornament" style={{ top: '50%', animationDelay: '2s' }}></div>
        <div className="pillar-ornament" style={{ top: '70%', animationDelay: '1.5s' }}></div>
        <div className="pillar-ornament" style={{ top: '90%', animationDelay: '0.5s' }}></div>
      </div>

      <main className="relative z-20 ml-8 lg:ml-16">
        {/* Hero Section */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <div className="relative">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative w-[700px] sm:w-[800px] md:w-[900px] lg:w-[1000px] h-[600px] sm:h-[700px] md:h-[800px] lg:h-[900px] mt-20">
                  <img
                    src="/images/patricia-about.webp"
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover object-top opacity-8 blur-[1px]"
                    style={{
                      maskImage: 'radial-gradient(ellipse at center top, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.3) 15%, rgba(0,0,0,0.2) 30%, rgba(0,0,0,0.12) 50%, rgba(0,0,0,0.05) 70%, rgba(0,0,0,0) 100%)',
                      WebkitMaskImage: 'radial-gradient(ellipse at center top, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.3) 15%, rgba(0,0,0,0.2) 30%, rgba(0,0,0,0.12) 50%, rgba(0,0,0,0.05) 70%, rgba(0,0,0,0) 100%)',
                      filter: 'sepia(0.5) saturate(0.5) brightness(1.1) contrast(0.9)',
                      objectPosition: 'center 15%'
                    }}
                  />
                </div>
              </div>
              <div className={`${isVisible ? 'animate-ink-flow' : 'opacity-0'} relative z-10`}>
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8">
                  <div className="flex-1 text-center">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-amber-900 leading-tight relative" style={{ fontFamily: '"Playfair Display", serif' }}>
                      <span className="relative z-20">Patricia<br /></span>
                      <span className="shimmer-text relative z-20">Goldstucker</span>
                    </h1>
                  </div>
                </div>
                <div className="max-w-3xl mx-auto relative z-20">
                  <p className="text-base sm:text-lg md:text-xl text-amber-800 leading-relaxed font-light mb-4 sm:mb-6 text-center">
                    Born in Montreal, shaped by the world. A lifelong reader who became a writer.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Author Bio Section */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white/40">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-12 md:mb-16 scroll-reveal">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 relative inline-block" style={{ fontFamily: '"Playfair Display", serif' }}>
                <span className="relative z-10 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 bg-clip-text text-transparent drop-shadow-lg">
                  A Life Across Continents
                </span>
              </h2>
              <div className="w-20 sm:w-24 md:w-32 h-1 sm:h-1.5 bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto rounded-full shadow-lg"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto mb-8 sm:mb-10 md:mb-12">
              <div className="scroll-reveal-left bg-white/80 backdrop-blur-sm p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 relative overflow-hidden group cursor-pointer border-l-4 border-amber-600">
                <div className="absolute top-0 right-0 w-32 sm:w-40 h-32 sm:h-40 bg-gradient-to-br from-amber-400/10 to-amber-600/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                <div className="relative z-10">
                  <div className="flex items-start gap-4 sm:gap-6 mb-4 sm:mb-6">
                    <div className="text-4xl sm:text-5xl md:text-6xl text-amber-600/20 font-serif">01</div>
                    <div className="flex-1">
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-amber-900 mb-3 sm:mb-4 group-hover:text-amber-700 transition-colors duration-300" style={{ fontFamily: '"Playfair Display", serif' }}>
                        From Montreal to the World
                      </h3>
                      <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-amber-600 to-transparent mb-3 sm:mb-4"></div>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg text-amber-800 leading-relaxed mb-3 sm:mb-4">
                    Born in <strong className="text-amber-900">Montreal</strong>, where her love of novels began at an early age. Her life unfolded across <strong className="text-amber-900">South America, Miami, Washington DC, New York, and now Boston</strong> — each place leaving its imprint on the way she sees the world.
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-amber-800 leading-relaxed">
                    A true world traveler, fluent in <strong className="text-amber-900">five languages</strong>, fascinated by different cultures and the richness they bring to life.
                  </p>
                </div>
              </div>

              <div className="scroll-reveal-right bg-white/80 backdrop-blur-sm p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 relative overflow-hidden group cursor-pointer border-l-4 border-amber-700">
                <div className="absolute top-0 right-0 w-32 sm:w-40 h-32 sm:h-40 bg-gradient-to-br from-amber-500/10 to-amber-700/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                <div className="relative z-10">
                  <div className="flex items-start gap-4 sm:gap-6 mb-4 sm:mb-6">
                    <div className="text-4xl sm:text-5xl md:text-6xl text-amber-700/20 font-serif">02</div>
                    <div className="flex-1">
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-amber-900 mb-3 sm:mb-4 group-hover:text-amber-700 transition-colors duration-300" style={{ fontFamily: '"Playfair Display", serif' }}>
                        Journey to Passion
                      </h3>
                      <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-amber-700 to-transparent mb-3 sm:mb-4"></div>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg text-amber-800 leading-relaxed mb-3 sm:mb-4">
                    Built a company that <strong className="text-amber-900">imported fresh-cut flowers from around the globe</strong>, gathering experiences that continue to shape her outlook and writing.
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-amber-800 leading-relaxed">
                    After raising her family, she turned her <strong className="text-amber-900">lifelong passion for reading into writing</strong>, capturing resilience, friendship, and the quiet joys of everyday life.
                  </p>
                </div>
              </div>
            </div>

            <div className="scroll-reveal-scale bg-gradient-to-br from-amber-50 via-white to-amber-50 backdrop-blur-sm p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl shadow-2xl relative overflow-hidden border border-amber-200/50">
              <div className="absolute -top-10 -right-10 w-48 sm:w-56 md:w-64 h-48 sm:h-56 md:h-64 bg-gradient-to-br from-amber-300/20 to-amber-500/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-48 sm:w-56 md:w-64 h-48 sm:h-56 md:h-64 bg-gradient-to-br from-orange-300/20 to-amber-600/10 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <h3 className="text-2xl sm:text-3xl font-bold text-amber-900 mb-6 sm:mb-8 text-center" style={{ fontFamily: '"Playfair Display", serif' }}>
                  Sources of Inspiration
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                  {[
                    { title: 'Rose Garden', subtitle: 'Beauty in bloom' },
                    { title: 'Painting', subtitle: 'Visual expression' },
                    { title: 'Cooking', subtitle: 'Culinary creativity' },
                    { title: 'New England Coast', subtitle: 'Quiet renewal' }
                  ].map((item, index) => (
                    <div key={index} className="text-center group cursor-pointer">
                      <div className="mb-3 transform group-hover:scale-110 transition-transform duration-300">
                        <div className="w-2 h-2 bg-amber-600 rounded-full mx-auto mb-2"></div>
                        <div className="w-1 h-6 sm:h-8 bg-gradient-to-b from-amber-600 to-transparent mx-auto"></div>
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-amber-900 mb-1" style={{ fontFamily: '"Playfair Display", serif' }}>
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-amber-700 italic">{item.subtitle}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Journey Map */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-12 md:mb-16 scroll-reveal">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 relative inline-block" style={{ fontFamily: '"Playfair Display", serif' }}>
                <span className="relative z-10 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 bg-clip-text text-transparent drop-shadow-lg">
                  A Journey Across the Americas
                </span>
              </h2>
              <div className="w-20 sm:w-24 md:w-32 h-1 sm:h-1.5 bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto rounded-full shadow-lg"></div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 overflow-hidden scroll-reveal-scale">

              {/* Leaflet Map */}
              <style>{`
                @keyframes pin-bounce {
                  0%, 100% { transform: translateY(0); }
                  50% { transform: translateY(-8px); }
                }
                .leaflet-popup-content-wrapper {
                  background: #fffbf0;
                  border: 1px solid #d97706;
                  border-radius: 12px;
                  box-shadow: 0 8px 24px rgba(180,83,9,0.18);
                }
                .leaflet-popup-tip {
                  background: #d97706;
                }
                .leaflet-popup-content {
                  margin: 12px 16px;
                  font-family: 'Lora', serif;
                }
                .leaflet-container {
                  font-family: 'Lora', serif;
                }
                .leaflet-control-zoom a {
                  color: #92400e !important;
                  border-color: #d97706 !important;
                }
                .leaflet-control-zoom a:hover {
                  background: #fef3c7 !important;
                }
              `}</style>

              <div className="w-full h-[460px] sm:h-[540px] md:h-[600px] rounded-xl sm:rounded-2xl overflow-hidden shadow-inner border border-amber-200">
                <MapContainer
                  center={[20, -80]}
                  zoom={3}
                  scrollWheelZoom={false}
                  style={{ width: '100%', height: '100%' }}
                  zoomControl={true}
                >
                  {/* Modern clean tile layer — CartoDB Positron */}
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                  />

                  <FlyToLocation coords={flyTarget} />

                  {locations.map((loc, index) => (
                    <Marker
                      key={index}
                      position={loc.coords}
                      icon={createAmberIcon(activeLocation === index)}
                      eventHandlers={{
                        click: () => handleLocationClick(index),
                      }}
                    >
                      <Popup>
                        <div className="text-center min-w-[140px]">
                          <p className="font-bold text-amber-900 text-base mb-0.5" style={{ fontFamily: '"Playfair Display", serif' }}>
                            {loc.city}
                          </p>
                          <p className="text-amber-700 text-xs mb-1">{loc.country}</p>
                          <p className="text-amber-800 text-xs italic">{loc.description}</p>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>

              {/* Location Cards */}
              <div className="mt-6 sm:mt-8">
                <div className="text-center mb-4 sm:mb-6">
                  <p className="text-amber-800 font-medium text-sm sm:text-base flex items-center justify-center gap-2">
                    <span className="w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center">
                      <i className="ri-map-pin-line text-amber-600"></i>
                    </span>
                    Click a location to fly to it on the map
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
                  {locations.map((location, index) => (
                    <button
                      key={index}
                      onClick={() => handleLocationClick(index)}
                      className={`group relative overflow-hidden px-3 sm:px-4 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-sm font-semibold transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-lg hover:shadow-2xl border-2 whitespace-nowrap ${
                        activeLocation === index
                          ? 'bg-gradient-to-br from-amber-800 to-amber-900 text-white shadow-2xl scale-105 border-amber-600'
                          : 'bg-gradient-to-br from-white to-amber-50 text-amber-900 hover:from-amber-100 hover:to-amber-100 border-amber-200/50'
                      }`}
                    >
                      <div className="relative z-10">
                        <div className="flex items-center justify-center gap-1.5 mb-1.5">
                          <span className="w-4 h-4 flex items-center justify-center">
                            <i
                              className={`ri-map-pin-fill text-base ${activeLocation === index ? 'text-amber-300' : 'text-amber-700'}`}
                            ></i>
                          </span>
                        </div>
                        <div className={`font-bold text-sm mb-0.5 ${activeLocation === index ? 'text-white' : 'text-amber-900'}`}>
                          {location.city}
                        </div>
                        <div className={`text-xs ${activeLocation === index ? 'text-amber-200' : 'text-amber-700'}`}>
                          {location.country}
                        </div>
                        {activeLocation === index && (
                          <div className="mt-2 pt-2 border-t border-amber-300/30">
                            <div className="text-xs font-normal text-amber-100 leading-relaxed whitespace-normal">
                              {location.description}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-amber-400/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": "About Patricia Goldstucker",
        "description": "Learn about Patricia Goldstucker, contemporary fiction author from Boston, born in Montreal.",
        "url": `${import.meta.env.VITE_SITE_URL || "https://patriciagoldstucker.com"}/about`,
        "mainEntity": {
          "@type": "Person",
          "name": "Patricia Goldstucker",
          "jobTitle": "Contemporary Fiction Author",
          "birthPlace": "Montreal, Canada"
        }
      })}</script>

      <Footer />
    </div>
  );
};

export default AboutPage;
