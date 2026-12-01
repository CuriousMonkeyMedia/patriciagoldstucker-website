// Book info shown on the site. Edit here (Claude can do it) — no database needed.
export interface Book {
  id: number;
  title: string;
  author: string;
  description: string | null;
  cover_image_url: string | null;
  genre: string | null;
  pages: number | null;
  published_year: number | null;
  reader_rating: number;
  total_reviews: number;
  copies_sold: number;
  language: string;
  isbn: string | null;
  status: string;
  updated_at: string;
}

// Exported from the Readdy database on 2026-11-30.
export const books: Book[] = [
  {
    id: 1,
    title: 'Intertwined',
    author: 'Patricia Goldstucker',
    description:
      'A powerful story of three women whose lives become beautifully connected through sisterhood, resilience, and transformation.',
    cover_image_url: '/images/intertwined-cover.webp',
    genre: 'Contemporary Fiction',
    pages: 368,
    published_year: 2024,
    reader_rating: 4.9,
    total_reviews: 2847,
    copies_sold: 25247,
    language: 'English',
    isbn: '978-1-234567-89-0',
    status: 'published',
    updated_at: '2026-05-25T19:39:54.597945+00:00',
  },
];

export const intertwined = books.find((b) => b.title === 'Intertwined')!;
