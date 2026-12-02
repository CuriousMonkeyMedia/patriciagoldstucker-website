import { Link } from 'react-router-dom';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import FloatingBook from '../../components/feature/FloatingBook';
import BuyButtons from '../../components/feature/BuyButtons';
import { usePageMeta } from '../../hooks/usePageMeta';
import { intertwined } from '../../data/books';

const themes = ['Sisterhood & Friendship', 'Healing & Resilience', 'Self-Discovery', 'Finding True Love'];

const acclaim = [
  {
    title: "Reader's Choice",
    description: 'Highly rated by readers worldwide for its authentic portrayal of female friendship and resilience.',
  },
  {
    title: 'Contemporary Fiction',
    description: 'Recognized for its compelling narrative and deep exploration of human relationships.',
  },
  {
    title: 'Emotional Impact',
    description: 'Praised for its ability to connect with readers on a profound emotional level.',
  },
];

const BooksPage = () => {
  usePageMeta('Books by Patricia Goldstucker | Intertwined', 'Explore the novels of Patricia Goldstucker, including Intertwined, a contemporary fiction story of three women, sisterhood and resilience.', '/books');

  return (
    <div className="min-h-screen bg-mist">
      <Navigation />

      <main>
        {/* Page header */}
        <section className="pb-12 pt-16 md:pb-16 md:pt-24">
          <div className="container-page">
            <h1 className="text-[clamp(3rem,7vw,4.5rem)] leading-[0.95]">Literary collection</h1>
            <p className="mt-6 max-w-measure text-lg">
              Discover Patricia Goldstucker's compelling contemporary fiction that explores the depths of human connection,
              resilience, and the transformative power of authentic relationships.
            </p>
          </div>
        </section>

        {/* Featured book */}
        <section className="border-t border-brown/10 py-16 md:py-24">
          <div className="container-page">
            <h2 className="font-sans text-base font-medium text-brown/70">Latest release</h2>
            <div className="mt-8 grid items-start gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
              <div className="flex justify-center lg:justify-start">
                <FloatingBook
                src="/images/intertwined-cover.webp"
                  alt="Intertwined book cover by Patricia Goldstucker"
                  width={662}
                  height={1056}
                  className="w-full max-w-[340px] sm:max-w-[400px]"
              />
              </div>

              <div>
                <h3 className="text-[3rem] sm:text-[3.5rem]">Intertwined</h3>
                <p className="mt-2 text-xl text-brown/70">by Patricia Goldstucker</p>

                <dl className="mt-8 grid max-w-xl grid-cols-2 overflow-hidden rounded-[4px] bg-paper sm:w-fit sm:grid-cols-[auto_auto]">
                  {[
                    ['Genre', intertwined.genre],
                    ['Pages', intertwined.pages],
                  ].map(([label, value]) => (
                    <div key={label} className="flex flex-col-reverse justify-end border-l-2 border-amber-700 px-5 py-5 first:col-span-2 sm:first:col-span-1">
                      <dt className="mt-1 text-sm text-brown/80">{label}</dt>
                      <dd className="whitespace-nowrap font-display text-2xl leading-tight text-brown">{value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-8 max-w-measure text-lg">
                  Three women. Three journeys. One unbreakable bond. A gripping novel that showcases the interconnected lives of
                  Anais, Mia, and Harper, three single women facing unique struggles who discover the transformative power of
                  sisterhood and unwavering support.
                </p>

                <h4 className="mt-10 font-display text-2xl">About the story</h4>
                <p className="mt-3 max-w-measure">
                  Through shared experiences, they navigate the trials of life, facing abuse, tragedies, and tears, while also
                  celebrating joys and triumphs together. Their collective strength allows them to confront their pasts,
                  heal their wounds, and prioritize what truly matters in their lives.
                </p>

                <h4 className="mt-10 font-display text-2xl">Central themes</h4>
                <ul className="mt-4 grid max-w-xl gap-x-8 sm:grid-cols-2">
                  {themes.map((theme) => (
                    <li key={theme} className="border-t border-brown/10 py-3">
                      {theme}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap gap-3">
                  <Link to="/book" className="btn-gilt">
                    Read full details
                  </Link>
                  <BuyButtons />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Critical acclaim */}
        <section className="bg-paper py-20 md:py-28">
          <div className="container-page">
            <h2 className="text-[2.5rem]">Critical acclaim</h2>
            <div className="mt-12 grid divide-y divide-transparent md:grid-cols-3 md:divide-x md:divide-y-0">
              {acclaim.map((item, i) => (
                <div data-reveal="left" style={{ ['--reveal-delay' as string]: `${i * 220}ms` }} key={item.title} className="py-8 first:pt-0 last:pb-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0">
                  <h3 className="text-2xl">{item.title}</h3>
                  <p className="mt-3 text-ink/85">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Patricia Goldstucker's Literary Collection",
        "description": "Discover Patricia Goldstucker's compelling contemporary fiction that explores the depths of human connection, resilience, and transformation.",
        "url": `${import.meta.env.VITE_SITE_URL || "https://patriciagoldstucker.com"}/books`,
        "image": "https://patriciagoldstucker.com/images/intertwined-cover-social.jpg",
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
              "image": "https://patriciagoldstucker.com/images/intertwined-cover-social.jpg"
            }
          }]
        }
      })}</script>

      <Footer />
    </div>
  );
};

export default BooksPage;
