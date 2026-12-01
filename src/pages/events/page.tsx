import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import { usePageMeta } from '../../hooks/usePageMeta';
import { events as allEvents, type Event } from '../../data/events';

const formatLongDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

const formatTime = (iso: string) => new Date(iso).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

const registerHref = (event: Event) => `/contact?subject=${encodeURIComponent('Event registration: ' + event.title)}`;

function EventDialog({ event, onClose }: { event: Event; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-brown/70 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-dialog-title"
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[4px] bg-mist"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-brown/10 p-6">
          <div>
            <h2 id="event-dialog-title" className="text-[2rem]">{event.title}</h2>
            <p className="mt-2 text-brown/70">
              {formatLongDate(event.date)}, {formatTime(event.date)}
            </p>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} className="btn-outline-dark px-4 py-2">
            Close
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          {event.image_url && <img src={event.image_url} alt={event.title} className="max-h-64 w-full object-cover" />}
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-brown/70">Location</dt>
              <dd className="font-medium">{event.location}</dd>
            </div>
            <div>
              <dt className="text-brown/70">Ticket price</dt>
              <dd className="font-medium">${event.ticket_price}</dd>
            </div>
          </dl>
          <div>
            <h3 className="text-xl">About this event</h3>
            <p className="mt-2">{event.description}</p>
          </div>
          <div className="border-t border-brown/10 pt-4">
            <h3 className="text-xl">Availability</h3>
            <p className="mt-2">{event.available_tickets} spots available</p>
            <p className="text-sm text-brown/70">Register early to secure your spot!</p>
          </div>
        </div>

        <div className="border-t border-brown/10 p-6">
          <Link to={registerHref(event)} className="btn-gilt w-full">
            Register for this event
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function EventsPage() {
  usePageMeta('Events | Patricia Goldstucker', 'Upcoming readings, signings and events with author Patricia Goldstucker.', '/events');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const closeDialog = useCallback(() => setSelectedEvent(null), []);

  const events = useMemo(
    () => allEvents.filter((e) => e.status === 'upcoming').sort((a, b) => a.date.localeCompare(b.date)),
    []
  );

  return (
    <div className="min-h-screen bg-mist">
      <Navigation />

      <main>
        <section className="pb-12 pt-16 md:pb-16 md:pt-24">
          <div className="container-page">
            <h1 className="text-[clamp(3rem,7vw,4.5rem)] leading-[0.95]">Upcoming events</h1>
            <p className="mt-6 max-w-measure text-lg">
              Join us for inspiring gatherings, workshops, and celebrations that bring book lovers together
            </p>
          </div>
        </section>

        <section className="pb-24">
          <div className="container-page">
            {events.length === 0 ? (
              <div className="border-t border-brown/10 pt-12">
                <h2 className="text-[2.25rem]">No upcoming events</h2>
                <p className="mt-3 text-lg">Check back soon for new events!</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link to={`/contact?subject=${encodeURIComponent('Invitation: book club or event')}`} className="btn-gilt">
                    Invite Patricia to your book club or event
                  </Link>
                  <Link to="/#newsletter" className="btn-outline-dark">
                    Get event updates
                  </Link>
                </div>
              </div>
            ) : (
              <ol className="border-b border-brown/10">
                {events.map((event) => {
                  const d = new Date(event.date);
                  return (
                    <li key={event.id} className="grid gap-x-8 gap-y-4 border-t border-brown/10 py-8 sm:grid-cols-[6rem_1fr] lg:grid-cols-[6rem_1fr_auto]">
                      <time dateTime={event.date} className="flex items-baseline gap-2 sm:block">
                        <span className="block font-display text-[3rem] leading-none text-wine">{d.getDate()}</span>
                        <span className="block text-brown/70">
                          {d.toLocaleDateString('en-US', { month: 'long' })} {d.getFullYear()}
                        </span>
                      </time>

                      <div>
                        <h2 className="text-[1.75rem]">{event.title}</h2>
                        <p className="mt-1 text-brown/70">
                          {formatLongDate(event.date)}, {formatTime(event.date)}
                        </p>
                        <p className="text-brown/70">{event.location}</p>
                        <p className="mt-4 max-w-measure">{event.description}</p>
                        <p className="mt-3 text-sm">
                          ${event.ticket_price} per ticket. {event.available_tickets} spots available
                        </p>
                      </div>

                      <div className="flex flex-wrap items-start gap-3 sm:col-start-2 lg:col-start-auto lg:flex-col lg:items-stretch">
                        <Link to={registerHref(event)} className="btn-gilt">
                          Register now
                        </Link>
                        <button type="button" onClick={() => setSelectedEvent(event)} className="btn-outline-dark">
                          View details
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </section>
      </main>

      {selectedEvent && <EventDialog event={selectedEvent} onClose={closeDialog} />}

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "EventSeries",
        "name": "Patricia Goldstucker - Author Events",
        "description": "Join Patricia Goldstucker for book readings, signings, and literary events.",
        "url": `${import.meta.env.VITE_SITE_URL || "https://patriciagoldstucker.com"}/events`,
        "organizer": {
          "@type": "Person",
          "name": "Patricia Goldstucker",
          "jobTitle": "Contemporary Fiction Author"
        }
      })}</script>

      <Footer />
    </div>
  );
}
