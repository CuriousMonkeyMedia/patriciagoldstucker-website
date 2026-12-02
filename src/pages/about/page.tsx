import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import JourneyMap from '../../components/feature/JourneyMap';
import { usePageMeta } from '../../hooks/usePageMeta';

const inspirations = [
  { title: 'Rose Garden', subtitle: 'Beauty in bloom' },
  { title: 'Painting', subtitle: 'Visual expression' },
  { title: 'Cooking', subtitle: 'Culinary creativity' },
  { title: 'New England Coast', subtitle: 'Quiet renewal' },
];

const AboutPage = () => {
  usePageMeta('About Patricia Goldstucker | Author of Intertwined', 'Meet Patricia Goldstucker, a Boston-based contemporary fiction author whose life across South America, Miami, Washington DC and New York shapes her stories.', '/about');

  return (
    <div className="min-h-screen bg-mist">
      <Navigation />

      <main>
        {/* Portrait + intro */}
        <section className="relative overflow-hidden">
          <div className="grid md:min-h-[max(38rem,calc(90vh_-_72px))] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="relative order-2 -mt-12 flex flex-col justify-center px-5 pb-16 sm:px-8 md:order-1 md:mt-0 md:py-20 md:pl-[max(2rem,calc((100vw_-_72rem)/2_+_2rem))] md:pr-10">
              <h1 className="text-[clamp(3rem,7vw,4.5rem)] leading-[0.95]">
                Patricia
                <br />
                Goldstucker
              </h1>
              <p className="mt-8 max-w-measure text-xl leading-relaxed sm:text-2xl">
                Born in Montreal, shaped by the world. A lifelong reader who became a writer.
              </p>
            </div>
            {/* Portrait runs off the top and right of the screen and melts into the page on the other sides */}
            <div className="relative order-1 md:order-2" data-no-reveal>
              <div className="portrait-blend aspect-[4/5] w-full overflow-hidden md:absolute md:inset-y-0 md:right-0 md:h-full md:w-auto md:max-w-full">
              <img
                src="/images/patricia-portrait.webp"
                alt="Portrait of Patricia Goldstucker"
                width={735}
                height={1200}
                className="h-full w-full origin-top scale-[1.06] object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Life chapters */}
        <section className="bg-paper py-20 md:py-28">
          <div className="container-page">
            <h2 className="text-[2.5rem]">A life across continents</h2>

            <ol className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
              <li className="border-t border-brown/15 pt-6">
                <span className="font-display text-[2.5rem] leading-none text-wine" aria-hidden="true">1</span>
                <h3 className="mt-4 text-[1.75rem]">From Montreal to the world</h3>
                <div className="mt-4 max-w-measure space-y-4 text-ink/90">
                  <p>
                    Born in <strong className="font-semibold text-ink">Montreal</strong>, where her love of novels began at an early age. Her life unfolded across <strong className="font-semibold text-ink">South America, Miami, Washington DC, New York, and now Boston</strong>, each place leaving its imprint on the way she sees the world.
                  </p>
                  <p>
                    A true world traveler, fluent in <strong className="font-semibold text-ink">five languages</strong>, fascinated by different cultures and the richness they bring to life.
                  </p>
                </div>
              </li>
              <li className="border-t border-brown/15 pt-6">
                <span className="font-display text-[2.5rem] leading-none text-wine" aria-hidden="true">2</span>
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
              <h3 className="text-[1.75rem]">Sources of Inspiration</h3>
              {/* Connect-the-dots: a line draws through each inspiration as it scrolls into view */}
              <ul data-reveal="dots" className="dots mt-10 grid gap-y-10 lg:grid-cols-4 lg:gap-x-10">
                {inspirations.map((item, i) => (
                  <li key={item.title} className="dots__item" style={{ ['--i' as string]: i }}>
                    <span className="dots__dot" aria-hidden="true" />
                    <p className="font-display text-xl">{item.title}</p>
                    <p className="mt-1 italic text-amber-700">{item.subtitle}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Places that shaped her, as colour zones */}
        <section className="py-20 md:py-28">
          <div className="container-page">
            <h2 className="text-[2.5rem]">A Journey Across the Americas</h2>
            <div className="mt-12">
              <JourneyMap />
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
