import type { RouteObject } from 'react-router-dom';

import HomePage from '../pages/home/page';
import AboutPage from '../pages/about/page';
import BookPage from '../pages/book/page';
import EventsPage from '../pages/events/page';
import ContactPage from '../pages/contact/page';
import NotFoundPage from '../pages/NotFound';

import BooksPage from '../pages/books/page';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/book',
    element: <BookPage />,
  },
  {
    path: '/books',
    element: <BooksPage />,
  },
  {
    path: '/events',
    element: <EventsPage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export default routes;