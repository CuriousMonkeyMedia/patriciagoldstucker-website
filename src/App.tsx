
import { Suspense } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './router';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import BookPageTransition from './components/feature/BookPageTransition';

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter basename={__BASE_PATH__}>
        <Suspense fallback={
          <div className="min-h-screen bg-gradient-to-br from-amber-50 to-white flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
              <p className="text-amber-800 font-medium">Loading page...</p>
            </div>
          </div>
        }>
          <BookPageTransition>
            <AppRoutes />
          </BookPageTransition>
        </Suspense>
      </BrowserRouter>
    </I18nextProvider>
  );
}

export default App;
