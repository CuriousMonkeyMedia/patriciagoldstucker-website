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

// Simple gilt circle marker; the selected place is larger with a deep gilt ring
const createGiltIcon = (isActive: boolean) => {
  const size = isActive ? 22 : 14;
  return L.divIcon({
    className: '',
    html: `<span style="display:block;width:${size}px;height:${size}px;border-radius:50%;background:#B98B3C;border:${isActive ? 4 : 2}px solid ${isActive ? '#1F261A' : '#EFE7D8'};box-shadow:0 1px 4px rgba(31,38,26,0.35);box-sizing:border-box;"></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 2],
  });
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Fits every place on load, and only lets the wheel zoom the map after the reader clicks or focuses it,
// so scrolling the page never gets trapped.
const MapBehaviour = ({ coords }: { coords: [number, number] | null }) => {
  const map = useMap();

  useEffect(() => {
    map.fitBounds(L.latLngBounds(locations.map((l) => l.coords)), { padding: [40, 40] });
    const enable = () => map.scrollWheelZoom.enable();
    const disable = () => map.scrollWheelZoom.disable();
    const el = map.getContainer();
    map.on('click', enable);
    map.on('mouseout', disable);
    el.addEventListener('focus', enable);
    el.addEventListener('blur', disable);
    return () => {
      map.off('click', enable);
      map.off('mouseout', disable);
      el.removeEventListener('focus', enable);
      el.removeEventListener('blur', disable);
    };
  }, [map]);

  useEffect(() => {
    if (!coords) return;
    if (prefersReducedMotion()) map.setView(coords, 5);
    else map.flyTo(coords, 5, { duration: 1.2 });
  }, [coords, map]);

  return null;
};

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

const inspirations = [
  { title: 'Rose Garden', subtitle: 'Beauty in bloom' },
  { title: 'Painting', subtitle: 'Visual expression' },
  { title: 'Cooking', subtitle: 'Culinary creativity' },
  { title: 'New England Coast', subtitle: 'Quiet renewal' },
];

const AboutPage = () => {
  usePageMeta('About Patricia Goldstucker | Author of Intertwined', 'Meet Patricia Goldstucker, a Boston-based contemporary fiction author whose life across South America, Miami, Washington DC and New York shapes her stories.', '/about');
  const [activeLocation, setActiveLocation] = useState<number | null>(null);
  const [flyTarget, setFlyTarget] = useState<[number, number] | null>(null);

  const handleLocationClick = (index: number) => {
    const next = activeLocation === index ? null : index;
    setActiveLocation(next);
    if (next !== null) setFlyTarget(locations[next].coords);
  };

  return (
    <div className="min-h-screen bg-mist">
      <Navigation />

      <main>
        {/* Portrait + intro */}
        <section className="py-16 md:py-24">
          <div className="container-page grid items-center gap-12 md:grid-cols-[5fr_7fr] lg:gap-20">
            {/* Slight crop hides a grey strip along the photo's left edge */}
            <div className="mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden md:max-w-none">
              <img
                src="/images/patricia-about.webp"
                alt="Portrait of Patricia Goldstucker"
                width={692}
                height={1200}
                className="h-full w-full origin-top-right scale-[1.04] object-cover object-top"
              />
            </div>
            <div>
              <h1 className="text-[clamp(3rem,7vw,4.5rem)] leading-[0.95]">
                Patricia
                <br />
                Goldstucker
              </h1>
              <p className="mt-8 max-w-measure text-xl leading-relaxed sm:text-2xl">
                Born in Montreal, shaped by the world. A lifelong reader who became a writer.
              </p>
            </div>
          </div>
        </section>

        {/* Life chapters */}
        <section className="bg-paper py-20 md:py-28">
          <div className="container-page">
            <h2 className="text-[2.5rem]">A life across continents</h2>

            <ol className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
              <li className="border-t border-gilt pt-6">
                <span className="font-display text-[2.5rem] leading-none text-gilt-deep" aria-hidden="true">1</span>
                <h3 className="mt-4 text-[1.75rem]">From Montreal to the world</h3>
                <div className="mt-4 max-w-measure space-y-4 text-ink/90">
                  <p>
                    Born in <strong className="font-semibold text-ink">Montreal</strong>, where her love of novels began at an early age. Her life unfolded across <strong className="font-semibold text-ink">South America, Miami, Washington DC, New York, and now Boston</strong> — each place leaving its imprint on the way she sees the world.
                  </p>
                  <p>
                    A true world traveler, fluent in <strong className="font-semibold text-ink">five languages</strong>, fascinated by different cultures and the richness they bring to life.
                  </p>
                </div>
              </li>
              <li className="border-t border-gilt pt-6">
                <span className="font-display text-[2.5rem] leading-none text-gilt-deep" aria-hidden="true">2</span>
                <h3 className="mt-4 text-[1.75rem]">Journey to passion</h3>
                <div className="mt-4 max-w-measure space-y-4 text-ink/90">
                  <p>
                    Built a company that <strong className="font-semibold text-ink">imported fresh-cut flowers from around the globe</strong>, gathering experiences that continue to shape her outlook and writing.
                  </p>
                  <p>
                    After raising her family, she turned her <strong className="font-semibold text-ink">lifelong passion for reading into writing</strong>, capturing resilience, friendship, and the quiet joys of everyday life.
                  </p>
                </div>
              </li>
            </ol>

            <div className="mt-20">
              <h3 className="text-[1.75rem]">Sources of inspiration</h3>
              <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                {inspirations.map((item) => (
                  <li key={item.title} className="border-t border-olive/25 pt-4">
                    <p className="font-display text-xl">{item.title}</p>
                    <p className="mt-1 text-olive">{item.subtitle}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Journey map */}
        <section className="py-20 md:py-28">
          <div className="container-page">
            <h2 className="text-[2.5rem]">A journey across the Americas</h2>
            <p className="mt-4 text-olive">Click a location to fly to it on the map</p>

            <div className="journey-map relative isolate z-0 mt-8 h-[320px] w-full overflow-hidden border border-olive/25 md:h-[460px]">
              <MapContainer
                center={[20, -70]}
                zoom={2}
                scrollWheelZoom={false}
                style={{ width: '100%', height: '100%' }}
                zoomControl={true}
              >
                {/* Keyless muted basemap (the previous CARTO tiles now require an API key) */}
                <TileLayer
                  attribution='Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
                  url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"
                  maxZoom={16}
                />

                <MapBehaviour coords={flyTarget} />

                {locations.map((loc, index) => (
                  <Marker
                    key={index}
                    position={loc.coords}
                    icon={createGiltIcon(activeLocation === index)}
                    eventHandlers={{
                      click: () => handleLocationClick(index),
                    }}
                  >
                    <Popup>
                      <div className="min-w-[140px] text-center">
                        <p className="font-display text-lg leading-tight text-ink" style={{ margin: 0 }}>{loc.city}</p>
                        <p className="text-xs text-olive" style={{ margin: '2px 0 4px' }}>{loc.country}</p>
                        <p className="text-xs text-ink" style={{ margin: 0 }}>{loc.description}</p>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-3 lg:grid-cols-6">
              {locations.map((location, index) => {
                const active = activeLocation === index;
                return (
                  <li key={location.city}>
                    <button
                      type="button"
                      onClick={() => handleLocationClick(index)}
                      aria-pressed={active}
                      className={`w-full border-t-2 py-3 text-left transition-colors ${
                        active ? 'border-gilt' : 'border-olive/20 hover:border-olive'
                      }`}
                    >
                      <span className="block font-display text-xl leading-tight">{location.city}</span>
                      <span className="block text-sm text-olive">{location.country}</span>
                      {active && <span className="mt-2 block text-sm leading-snug text-ink/85">{location.description}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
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
