import { buyLinks } from '../../data/site';

// Renders "Buy Intertwined" buttons. Shows nothing until a store link is added in src/data/site.ts.
export default function BuyButtons({ className = '' }: { className?: string }) {
  if (buyLinks.length === 0) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {buyLinks.map((b) => (
        <a
          key={b.store}
          href={b.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-amber-700 hover:bg-amber-800 text-white px-5 py-3 rounded-lg font-semibold shadow-md transition-all duration-300 hover:scale-105 text-sm"
          style={{ fontFamily: '"Montserrat", sans-serif' }}
        >
          <i className="ri-shopping-bag-3-line"></i>
          Buy on {b.store}
        </a>
      ))}
    </div>
  );
}
