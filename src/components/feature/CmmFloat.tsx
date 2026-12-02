// Floating "Powered by Curious Monkey Media" badge. It stays on screen through the
// whole site, footer included. No animation, on purpose.
export default function CmmFloat() {
  return (
    <a
      href="https://curious-monkeymedia.ca"
      target="_blank"
      rel="noopener"
      aria-label="Powered by Curious Monkey Media"
      className="cmm-float"
    >
      <img src="/images/cmm-logo.webp" alt="" width={30} height={30} />
      <span>Powered by Curious Monkey Media</span>
    </a>
  );
}
