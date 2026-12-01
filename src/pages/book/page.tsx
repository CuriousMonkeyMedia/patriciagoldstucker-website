import { Link } from 'react-router-dom';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import FloatingBook from '../../components/feature/FloatingBook';
import BuyButtons from '../../components/feature/BuyButtons';
import { usePageMeta } from '../../hooks/usePageMeta';
import { intertwined } from '../../data/books';

const themes = ['Sisterhood & Friendship', 'Healing & Resilience', 'Self-Discovery', 'Finding True Love'];

const characters = [
  {
    name: 'Mia',
    role: 'The Resilient Survivor',
    text: 'A woman who has endured profound loss and hardship. Her journey is one of survival, strength, and the search for peace after trauma.',
    image: '/images/book-photo-1.webp',
    alt: 'Mia - The Resilient Survivor',
  },
  {
    name: 'Anaïs',
    role: 'The Compassionate Healer',
    text: 'A nurturing soul who finds purpose in helping others. Her empathy and wisdom become the glue that binds these three women together.',
    image: '/images/book-photo-2.webp',
    alt: 'Anaïs - The Compassionate Healer',
  },
  {
    name: 'Harper',
    role: 'The Wandering Spirit',
    text: 'A free spirit searching for belonging. Her journey across continents mirrors her internal quest to find where she truly fits in the world.',
    image: '/images/book-photo-3.webp',
    alt: 'Harper - The Wandering Spirit',
  },
];

const explore = [
  { to: '/about', title: 'About Patricia', text: "Learn about the author's multicultural background and writing journey." },
  { to: '/events', title: 'Upcoming events', text: 'Join Patricia at book readings, signings, and literary events.' },
  { to: '/contact', title: 'Get in touch', text: 'Connect with Patricia for book clubs, interviews, and inquiries.' },
];

const BookPage = () => {
  usePageMeta('Intertwined: A Novel by Patricia Goldstucker', 'Three women. Three continents. One unbreakable bond. Intertwined follows Anais, Mia and Harper through sisterhood, resilience and transformation.', '/book');

  return (
    <div className="min-h-screen bg-mist">
      <Navigation />

      <main>
        {/* Hero */}
        <section className="on-dark bg-honey py-16 text-brown md:py-24">
          <div className="container-page grid items-center gap-14 lg:grid-cols-[7fr_5fr] lg:gap-20">
            <div>
              <h1 className="text-[clamp(3.5rem,9vw,7rem)] leading-[0.95]">Intertwined</h1>
              <p className="mt-6 font-display text-2xl italic text-brown sm:text-3xl">
                A story of sisterhood, resilience, and transformation
              </p>
              <p className="mt-6 max-w-measure text-lg text-brown/75">
                Three women. Three continents. One unbreakable bond. Discover how their
                lives intertwine across cultures, challenges, and the power of chosen
                family.
              </p>
              <BuyButtons className="mt-8" onDark />
            </div>
            <div className="flex justify-center lg:justify-end">
              <FloatingBook
                src="/images/intertwined-cover.webp"
                alt="Intertwined book cover by Patricia Goldstucker"
                width={662}
                height={1056}
                className="w-full max-w-[300px] sm:max-w-[360px]"
              />
            </div>
          </div>
        </section>

        {/* About the novel */}
        <section className="py-20 md:py-28">
          <div className="container-page grid gap-14 lg:grid-cols-[7fr_5fr] lg:gap-20">
            <div>
              <h2 className="text-[2.5rem]">About the novel</h2>
              <p className="mt-6 max-w-measure text-xl leading-relaxed">
                Three women—Anais, Mia, and Harper—discover their lives are powerfully
                connected as they navigate struggles and find strength in sisterhood.
              </p>

              <h3 className="mt-12 text-2xl">Central themes</h3>
              <ul className="mt-4 grid max-w-xl gap-x-8 sm:grid-cols-2">
                {themes.map((theme) => (
                  <li key={theme} className="border-t border-brown/10 py-3">
                    {theme}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl">Publication details</h3>
              <dl className="mt-4">
                {[
                  ['Status', 'Latest Release'],
                  ['Genre', intertwined.genre],
                  ['Pages', intertwined.pages],
                  ['Language', intertwined.language],
                  ['Reader rating', `${intertwined.reader_rating.toFixed(1)}/5`],
                ].map(([label, value]) => (
                  <div key={label as string} className="flex justify-between gap-6 border-t border-brown/10 py-3 last:border-b">
                    <dt className="text-brown/70">{label}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Synopsis */}
        <section id="synopsis" className="bg-paper py-20 md:py-28">
          <div className="container-page">
            <h2 className="text-[2.5rem]">Synopsis</h2>
            <div className="mt-8 max-w-measure space-y-6 text-lg">
              <p>
                &quot;Intertwined&quot; by Patricia Goldstucker is a gripping novel that showcases the
                interconnected lives of three single women - Anais, Mia, and Harper - each facing their
                unique struggles and aspirations at the forefront of the story. Anais, recently divorced,
                emerges from a tumultuous marriage that left her deeply scarred by her husband. Mia,
                fiercely career-oriented, has never married and steers the challenges of balancing
                personal and professional fulfillment. Harper, a jet setter with a glamorous lifestyle,
                finds herself trapped in an unhappy relationship, seeking solace and adventure through
                her travels around the world.
              </p>
              <p>
                As the story unfolds, the lives of Anais, Mia, and Harper become intricately intertwined,
                leading to a deep and lasting friendship that transcends their individual struggles. Through
                shared experiences, they navigate the trials of life, facing abuse, tragedies, and tears,
                while also celebrating joys and triumphs together. Their collective strength allows them to
                confront their pasts, heal their wounds, and prioritize what truly matters in their lives.
              </p>
              <p>
                Goldstucker&apos;s exploration of human connection and the impact of past decisions on
                present circumstances adds depth to the narrative, highlighting the enduring power of
                friendship and resilience. As the women&apos;s lives converge, they are forced to address
                their pasts and make choices that will shape their futures, find unexpected true love, and
                ultimately discover the transformative power of sisterhood and unwavering support.
              </p>
            </div>
          </div>
        </section>

        {/* Characters */}
        <section className="py-20 md:py-28">
          <div className="container-page">
            <h2 className="text-[2.5rem]">Meet the characters</h2>
            <div className="mt-12 grid gap-14 md:grid-cols-3 md:gap-10">
              {characters.map((c) => (
                <article key={c.name}>
                  <img
                    src={c.image}
                    alt={c.alt}
                    width={1402}
                    height={1122}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <h3 className="mt-6 text-[2.25rem] leading-none">{c.name}</h3>
                  <p className="mt-2 font-medium text-wine">{c.role}</p>
                  <p className="mt-3 text-ink/85">{c.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Explore more */}
        <section className="border-t border-brown/10 py-20 md:py-24">
          <div className="container-page">
            <h2 className="text-[2.5rem]">Explore more</h2>
            <p className="mt-3 text-brown/70">Continue your journey with Patricia Goldstucker</p>
            <ul className="mt-10 grid divide-y divide-transparent md:grid-cols-3 md:divide-x md:divide-y-0">
              {explore.map((item, i) => (
                <li data-reveal="left" style={{ ['--reveal-delay' as string]: `${i * 220}ms` }} key={item.to} className="py-6 first:pt-0 last:pb-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0">
                  <Link to={item.to} className="group block">
                    <h3 className="text-2xl underline decoration-wine decoration-1 underline-offset-[6px] transition-colors group-hover:text-wine-deep">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-ink/85">{item.text}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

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
        "image": "https://patriciagoldstucker.com/images/intertwined-cover-social.jpg",
        "url": `${import.meta.env.VITE_SITE_URL || "https://patriciagoldstucker.com"}/book`,
        "publisher": { "@type": "Organization", "name": "Independent Publisher" }
      })}</script>

      <Footer />
    </div>
  );
};

export default BookPage;
