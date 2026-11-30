import { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';

interface BookPageTransitionProps {
  children: React.ReactNode;
}

const BookPageTransition = ({ children }: BookPageTransitionProps) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayChildren, setDisplayChildren] = useState(children);
  const location = useLocation();
  const previousPathRef = useRef(location.pathname);

  useEffect(() => {
    // Only trigger transition if path actually changed
    if (previousPathRef.current === location.pathname) {
      return;
    }

    previousPathRef.current = location.pathname;
    setIsTransitioning(true);
    
    // Change content when animation is halfway
    const timer = setTimeout(() => {
      setDisplayChildren(children);
    }, 250);

    // End transition
    const endTimer = setTimeout(() => {
      setIsTransitioning(false);
    }, 500);

    return () => {
      clearTimeout(timer);
      clearTimeout(endTimer);
    };
  }, [location.pathname, children]);

  return (
    <div className="page-transition-wrapper relative min-h-screen">
      {/* Current Page */}
      <div 
        className={`transition-all duration-500 ease-in-out ${
          isTransitioning 
            ? 'opacity-0 scale-95 blur-sm' 
            : 'opacity-100 scale-100 blur-0'
        }`}
      >
        {children}
      </div>

      {/* Page Number - Bottom Right */}
      <div className="fixed bottom-6 md:bottom-8 right-6 md:right-8 bg-white/80 backdrop-blur-sm px-4 md:px-5 py-2 md:py-2.5 rounded-full shadow-lg z-30">
        <span className="text-amber-800 font-medium text-sm md:text-base" style={{ fontFamily: '"Lora", serif' }}>
          Page {getPageNumber(location.pathname)}
        </span>
      </div>
    </div>
  );
};

const getPageNumber = (pathname: string): number => {
  const pageMap: { [key: string]: number } = {
    '/': 1,
    '/about': 2,
    '/books': 3,
    '/book': 4,
    '/events': 5,
    '/contact': 6
  };
  return pageMap[pathname] || 1;
};

export default BookPageTransition;
