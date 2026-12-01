import { buyLinks } from '../../data/site';

// Renders "Buy on ..." buttons. Shows nothing until a store link is added in src/data/site.ts.
export default function BuyButtons({ className = '', onDark = false }: { className?: string; onDark?: boolean }) {
  if (buyLinks.length === 0) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {buyLinks.map((b) => (
        <a
          key={b.store}
          href={b.url}
          target="_blank"
          rel="noopener noreferrer"
          className={onDark ? 'btn-outline-light' : 'btn-outline-dark'}
        >
          Buy on {b.store}
        </a>
      ))}
    </div>
  );
}
