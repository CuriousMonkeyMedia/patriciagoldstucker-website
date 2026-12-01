// The painted vines from the middle of the Intertwined cover, cropped so no printed text shows.
export default function VineBand({ className = '' }: { className?: string }) {
  return (
    <div className={`vine-crop ${className}`} aria-hidden="true">
      <div className="vine-crop__frame">
        <img src="/images/intertwined-cover.webp" alt="" width={662} height={1056} decoding="async" />
      </div>
    </div>
  );
}
