import { useState, useEffect } from 'react';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import { usePageMeta } from '../../hooks/usePageMeta';


import { events as allEvents, type Event } from '../../data/events';

export default function EventsPage() {
  usePageMeta('Events | Patricia Goldstucker', 'Upcoming readings, signings and events with author Patricia Goldstucker.', '/events');
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = () => {
    setEvents(
      allEvents
        .filter((e) => e.status === 'upcoming')
        .sort((a, b) => a.date.localeCompare(b.date))
    );
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6] corner-vines side-vines">
      {/* Side Vine Elements */}
      <div className="vine-left-top"></div>
      <div className="vine-left-middle"></div>
      <div className="vine-left-bottom"></div>
      <div className="vine-right-top"></div>
      <div className="vine-right-middle"></div>
      <div className="vine-right-bottom"></div>
      
      <Navigation />
      
      {/* Artistic Side Pillar */}
      <div className="fixed left-0 top-0 h-full w-16 artistic-pillar z-10">
        <div className="pillar-ornament" style={{ top: '10%' }}></div>
        <div className="pillar-ornament" style={{ top: '30%', animationDelay: '1s' }}></div>
        <div className="pillar-ornament" style={{ top: '50%', animationDelay: '2s' }}></div>
        <div className="pillar-ornament" style={{ top: '70%', animationDelay: '1.5s' }}></div>
        <div className="pillar-ornament" style={{ top: '90%', animationDelay: '0.5s' }}></div>
      </div>

      <main className="min-h-screen bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6]">
        {/* Hero Section */}
        <section className="relative py-24 px-4 overflow-hidden scroll-reveal">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(139, 69, 19, 0.2) 1px, transparent 0)',
              backgroundSize: '32px 32px'
            }}></div>
          </div>
          <div className="container mx-auto max-w-6xl relative z-10">
            <div className="text-center space-y-6">
              <div className="inline-block">
                <div className="flex items-center justify-center w-20 h-20 bg-amber-700 rounded-full mx-auto mb-6 shadow-xl">
                  <i className="ri-calendar-event-line text-4xl text-white"></i>
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight relative inline-block" style={{ fontFamily: '"Playfair Display", serif' }}>
                <span className="relative z-10 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 bg-clip-text text-transparent drop-shadow-lg">
                  Upcoming Events
                </span>
              </h1>
              <p className="text-xl text-amber-800 max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: '"Lora", serif' }}>
                Join us for inspiring gatherings, workshops, and celebrations that bring book lovers together
              </p>
            </div>
          </div>
        </section>

        {/* Events Grid */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-700"></div>
              </div>
            ) : events.length === 0 ? (
              <div className="text-center py-20">
                <i className="ri-calendar-line text-6xl text-amber-300 mb-4"></i>
                <h3 className="text-2xl font-bold text-amber-900 mb-2" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                  No upcoming events
                </h3>
                <p className="text-amber-800" style={{ fontFamily: '"Lora", serif' }}>
                  Check back soon for new events!
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href={`/contact?subject=${encodeURIComponent('Invitation: book club or event')}`}
                    className="bg-amber-700 hover:bg-amber-800 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                    style={{ fontFamily: '"Montserrat", sans-serif' }}
                  >
                    Invite Patricia to Your Book Club or Event
                  </a>
                  <a
                    href="/#newsletter"
                    className="px-6 py-3 border-2 border-amber-700 text-amber-900 hover:bg-amber-50 rounded-lg font-semibold transition-all duration-300"
                    style={{ fontFamily: '"Montserrat", sans-serif' }}
                  >
                    Get Event Updates
                  </a>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8">
                {events.map((event, index) => (
                  <div 
                    key={event.id}
                    className={`group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-amber-200 ${
                      index === 0 ? 'scroll-reveal-left' : index === 1 ? 'scroll-reveal-scale' : 'scroll-reveal-right'
                    }`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    <div className="flex flex-col lg:flex-row">
                      {/* Event Image */}
                      <div className="lg:w-1/3 relative overflow-hidden h-64 lg:h-auto">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>
                        <img 
                          src={event.image_url}
                          alt={event.title}
                          className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                        />
                      </div>
                      
                      {/* Event Details */}
                      <div className="lg:w-2/3 p-8 space-y-6">
                        <div>
                          <h3 className="text-3xl font-bold text-amber-900 mb-4 group-hover:text-amber-700 transition-colors" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                            {event.title}
                          </h3>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="flex items-center space-x-3">
                              <i className="ri-calendar-line text-amber-600"></i>
                              <span className="text-sm text-amber-800" style={{ fontFamily: '"Lora", serif' }}>
                                {new Date(event.date).toLocaleDateString('en-US', { 
                                  weekday: 'long', 
                                  year: 'numeric', 
                                  month: 'long', 
                                  day: 'numeric' 
                                })}
                              </span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <i className="ri-time-line text-amber-600"></i>
                              <span className="text-sm text-amber-800" style={{ fontFamily: '"Lora", serif' }}>
                                {new Date(event.date).toLocaleTimeString('en-US', { 
                                  hour: '2-digit', 
                                  minute: '2-digit' 
                                })}
                              </span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <i className="ri-map-pin-line text-amber-600"></i>
                              <span className="text-sm text-amber-800" style={{ fontFamily: '"Lora", serif' }}>{event.location}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <i className="ri-group-line text-amber-600"></i>
                              <span className="text-sm text-amber-800" style={{ fontFamily: '"Lora", serif' }}>
                                {event.available_tickets} spots available
                              </span>
                            </div>
                          </div>
                          
                          <p className="text-amber-800 leading-relaxed mb-6" style={{ fontFamily: '"Lora", serif' }}>
                            {event.description}
                          </p>
                          
                          <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center space-x-2">
                              <i className="ri-ticket-2-line text-2xl text-amber-700"></i>
                              <span className="text-2xl font-bold text-amber-900" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                                ${event.ticket_price}
                              </span>
                              <span className="text-sm text-amber-700" style={{ fontFamily: '"Lora", serif' }}>per ticket</span>
                            </div>
                          </div>
                          
                          <div className="flex space-x-4">
                            <a
                              href={`/contact?subject=${encodeURIComponent('Event registration: ' + event.title)}`}
                              className="flex-1 bg-amber-700 hover:bg-amber-800 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 cursor-pointer whitespace-nowrap shadow-lg text-center"
                              style={{ fontFamily: '"Montserrat", sans-serif' }}
                            >
                              Register Now
                            </a>
                            <button 
                              onClick={() => setSelectedEvent(event)}
                              className="px-6 py-3 border-2 border-amber-700 text-amber-900 hover:bg-amber-50 rounded-lg font-medium transition-all duration-300 cursor-pointer whitespace-nowrap"
                              style={{ fontFamily: '"Montserrat", sans-serif' }}
                            >
                              View Details
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Event Details Modal */}
        {selectedEvent && (
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedEvent(null)}
          >
            <div 
              className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-amber-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Fixed Header */}
              <div className="sticky top-0 bg-gradient-to-r from-amber-700 to-amber-600 text-white p-6 z-10">
                <div className="flex items-start justify-between">
                  <div className="flex-1 pr-4">
                    <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: '"Bodoni Moda", serif' }}>{selectedEvent.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-amber-50" style={{ fontFamily: '"Lora", serif' }}>
                      <span className="flex items-center space-x-2">
                        <i className="ri-calendar-line"></i>
                        <span>
                          {new Date(selectedEvent.date).toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </span>
                      </span>
                      <span className="flex items-center space-x-2">
                        <i className="ri-time-line"></i>
                        <span>
                          {new Date(selectedEvent.date).toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-colors cursor-pointer"
                  >
                    <i className="ri-close-line text-2xl"></i>
                  </button>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto flex-1 p-6 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <i className="ri-map-pin-2-fill text-xl text-amber-700 mt-1"></i>
                    <div>
                      <p className="font-semibold text-amber-900" style={{ fontFamily: '"Bodoni Moda", serif' }}>Location</p>
                      <p className="text-amber-800" style={{ fontFamily: '"Lora", serif' }}>{selectedEvent.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <i className="ri-ticket-2-fill text-xl text-amber-700 mt-1"></i>
                    <div>
                      <p className="font-semibold text-amber-900" style={{ fontFamily: '"Bodoni Moda", serif' }}>Ticket Price</p>
                      <p className="text-2xl font-bold text-amber-900" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                        ${selectedEvent.ticket_price}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-amber-200 pt-4">
                  <h4 className="font-bold text-amber-900 mb-2 flex items-center space-x-2" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                    <i className="ri-information-fill text-amber-700"></i>
                    <span>About This Event</span>
                  </h4>
                  <p className="text-amber-800 leading-relaxed" style={{ fontFamily: '"Lora", serif' }}>
                    {selectedEvent.description}
                  </p>
                </div>

                <div className="bg-gradient-to-r from-amber-100 to-amber-50 p-4 rounded-xl flex items-start space-x-3 border border-amber-200">
                  <i className="ri-group-fill text-2xl text-amber-700 mt-1"></i>
                  <div>
                    <p className="font-semibold text-amber-900 mb-1" style={{ fontFamily: '"Bodoni Moda", serif' }}>Availability</p>
                    <p className="text-amber-800" style={{ fontFamily: '"Lora", serif' }}>
                      {selectedEvent.available_tickets} spots available
                    </p>
                    <p className="text-sm text-amber-700 mt-1" style={{ fontFamily: '"Lora", serif' }}>Register early to secure your spot!</p>
                  </div>
                </div>
              </div>

              {/* Fixed Footer with CTA */}
              <div className="sticky bottom-0 bg-white border-t border-amber-200 p-6">
                <a
                  href={`/contact?subject=${encodeURIComponent('Event registration: ' + selectedEvent.title)}`}
                  className="w-full bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700 text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-lg text-center block"
                  style={{ fontFamily: '"Montserrat", sans-serif' }}
                >
                  Register for This Event
                </a>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Page number */}
      <div className="fixed bottom-8 right-8 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg z-30">
        <span className="text-amber-800 font-medium">Page 4</span>
      </div>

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
