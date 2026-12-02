import { Suspense, useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { AppRoutes } from './router';
import Motion from './components/feature/Motion';
import CmmFloat from './components/feature/CmmFloat';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';

// Start each new page at the top (hash links like /#newsletter handle their own scrolling).
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter basename={__BASE_PATH__}>
        <ScrollToTop />
        <Motion />
        <Suspense fallback={null}>
          <AppRoutes />
        </Suspense>
        <CmmFloat />
      </BrowserRouter>
    </I18nextProvider>
  );
}

export default App;
