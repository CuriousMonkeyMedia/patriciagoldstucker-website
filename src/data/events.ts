// Upcoming events shown on the Events page. Add an object to the list to publish an event.
// Only events with status 'upcoming' are shown, sorted by date.
export interface Event {
  id: string;
  title: string;
  description: string;
  date: string; // ISO date, e.g. '2027-03-14T19:00:00-05:00'
  location: string;
  image_url: string;
  ticket_price: number;
  total_tickets: number;
  available_tickets: number;
  status: 'upcoming' | 'past' | 'cancelled';
}

// Example:
// {
//   id: 'boston-reading-2027',
//   title: 'Intertwined Reading & Signing',
//   description: '...',
//   date: '2027-03-14T19:00:00-05:00',
//   location: 'Boston, MA',
//   image_url: '/images/intertwined-cover.webp',
//   ticket_price: 0,
//   total_tickets: 50,
//   available_tickets: 50,
//   status: 'upcoming',
// },
export const events: Event[] = [];
