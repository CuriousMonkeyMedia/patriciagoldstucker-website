import { useEffect, useRef, useState } from 'react';

// Floating "Powered by Curious Monkey Media" badge. It stays on screen through the
// whole site, footer included, and the monkey hops while the visitor scrolls.
export default function CmmFloat() {
  const [hop, setHop] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => {
      if (timer.current) return;
      setHop(true);
      timer.current = window.setTimeout(() => {
        setHop(false);
        timer.current = undefined;
      }, 1400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer.current);
    };
  }, []);

  return (
    <a
      href="https://curious-monkeymedia.ca"
      target="_blank"
      rel="noopener"
      aria-label="Powered by Curious Monkey Media"
      className={`cmm-float ${hop ? 'is-hopping' : ''}`}
    >
      <img src="/images/cmm-logo.webp" alt="" width={40} height={40} />
      <span>Powered by Curious Monkey Media</span>
    </a>
  );
}
