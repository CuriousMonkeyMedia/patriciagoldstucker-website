// Site-wide links. Add a URL to turn a link on — empty ones are hidden automatically.

export interface SocialLink {
  name: string;
  icon: string; // Remix Icon class
  url: string;
}

export const socialLinks: SocialLink[] = [
  { name: 'Instagram', icon: 'ri-instagram-line', url: 'https://www.instagram.com/authorpatriciagoldstucker/' },
  { name: 'Facebook', icon: 'ri-facebook-fill', url: '' },
  { name: 'LinkedIn', icon: 'ri-linkedin-fill', url: '' },
  { name: 'Goodreads', icon: 'ri-book-open-line', url: '' },
].filter((s) => s.url);

// Where to buy Intertwined. When at least one URL is filled in, "Buy the book" buttons appear on the site.
export interface BuyLink {
  store: string;
  url: string;
}

export const buyLinks: BuyLink[] = [
  { store: 'Amazon', url: '' },
  { store: 'Barnes & Noble', url: '' },
  { store: 'Bookshop.org', url: '' },
].filter((b) => b.url);
