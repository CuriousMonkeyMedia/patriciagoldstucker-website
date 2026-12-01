import { useState } from 'react';
import { Link } from 'react-router-dom';
import { excerptPages, excerptTitle } from '../../data/excerpt';

type Face = React.ReactNode;

function Paper({ children, side }: { children: Face; side: 'left' | 'right' }) {
  return <div className={`book3d__paper book3d__paper--${side}`}>{children}</div>;
}

// A book you can open and leaf through. Each "leaf" has a front (right-hand page)
// and a back (left-hand page once turned). Leaf 0 is the cover.
export default function OpenBook({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) {
  const leaves: { front: Face; back: Face }[] = [
    {
      front: <img src="/images/intertwined-cover.webp" alt="Intertwined by Patricia Goldstucker — click to open" className="book3d__cover-img" width={662} height={1056} />,
      back: (
        <Paper side="left">
          <div className="book3d__titlepage">
            <p className="book3d__title">Intertwined</p>
            <p className="book3d__sub">A Novel</p>
            <p className="book3d__author">Patricia Goldstucker</p>
          </div>
        </Paper>
      ),
    },
  ];
  // Pair excerpt pages: front = right page, back = next left page
  for (let i = 0; i < excerptPages.length; i += 2) {
    const front = excerptPages[i];
    const back = excerptPages[i + 1];
    leaves.push({
      front: (
        <Paper side="right">
          {i === 0 && <p className="book3d__chapter">{excerptTitle}</p>}
          {front.map((t) => <p key={t}>{t}</p>)}
          <span className="book3d__folio">{i + 1}</span>
        </Paper>
      ),
      back: back ? (
        <Paper side="left">
          {back.map((t) => <p key={t}>{t}</p>)}
          <span className="book3d__folio">{i + 2}</span>
        </Paper>
      ) : (
        <Paper side="left"><span /></Paper>
      ),
    });
  }

  const [turned, setTurned] = useState(0); // how many leaves are turned to the left
  const open = turned > 0;
  const atEnd = turned === leaves.length;

  const go = (n: number) => {
    const next = Math.max(0, Math.min(leaves.length, n));
    setTurned(next);
    onOpenChange?.(next > 0);
  };

  return (
    <div className="book3d-wrap" data-no-reveal>
      <div className={`book3d ${open ? 'is-open' : ''}`}>
        <div className="book3d__stack" aria-live="polite">
          {/* Last right-hand page: the end of the excerpt */}
          <div className="book3d__base">
            <Paper side="right">
              <div className="book3d__end">
                <p>To be continued in the novel.</p>
                <Link to="/book" className="btn-gilt mt-4">Discover the story</Link>
              </div>
            </Paper>
          </div>
          {leaves.map((leaf, i) => {
            const isTurned = i < turned;
            const z = isTurned ? i + 1 : leaves.length - i + 1;
            return (
              <div
                key={i}
                className={`book3d__leaf ${isTurned ? 'is-turned' : ''} ${i === 0 ? 'book3d__leaf--cover' : ''}`}
                style={{ zIndex: z }}
                onClick={() => go(isTurned ? i : i + 1)}
                aria-hidden={!(i === turned || i === turned - 1)}
              >
                <div className="book3d__face book3d__face--front">{leaf.front}</div>
                <div className="book3d__face book3d__face--back">{leaf.back}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {!open ? (
          <button type="button" className="btn-outline-dark" onClick={() => go(1)}>Open the book</button>
        ) : (
          <>
            <button type="button" className="btn-outline-dark" onClick={() => go(turned - 1)}>Previous page</button>
            {!atEnd && <button type="button" className="btn-outline-dark" onClick={() => go(turned + 1)}>Next page</button>}
            <button type="button" className="btn-outline-dark" onClick={() => go(0)}>Close the book</button>
          </>
        )}
      </div>
    </div>
  );
}
