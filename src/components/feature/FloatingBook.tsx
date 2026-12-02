import { useRef } from 'react';

// The book cover drifts gently and tilts a little toward the mouse or finger.
export default function FloatingBook({ className = '', ...img }: React.ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5; // -0.5 .. 0.5
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--tilt-x', `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${(x * 10).toFixed(2)}deg`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty('--tilt-x', '0deg');
    ref.current?.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div ref={ref} className="book-tilt" onPointerDown={onMove} onPointerMove={onMove} onPointerUp={(e) => e.pointerType !== 'mouse' && onLeave()} onPointerCancel={onLeave} onPointerLeave={onLeave} data-no-reveal>
      <div className="book-float">
        <img {...img} className={`book-shadow ${className}`} />
      </div>
    </div>
  );
}
