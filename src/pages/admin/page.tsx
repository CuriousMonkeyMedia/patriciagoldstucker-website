
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import type { Book } from '../../lib/supabaseClient';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY
);

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  image_url: string;
  ticket_price: number;
  total_tickets: number;
  available_tickets: number;
  status: string;
  created_at: string;
}

interface Ticket {
  id: string;
  event_id: string;
  attendee_name: string;
  attendee_email: string;
  ticket_code: string;
  qr_code_url: string;
  payment_status: string;
  checked_in: boolean;
  checked_in_at: string | null;
  created_at: string;
}

interface EventWithTickets extends Event {
  tickets: Ticket[];
  soldTickets: number;
  revenue: number;
}

export default function AdminDashboard() {
  const [events, setEvents] = useState<EventWithTickets[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<EventWithTickets | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'create' | 'tickets' | 'books' | 'create-book'>('overview');
  const [showEventForm, setShowEventForm] = useState(false);
  const [showBookForm, setShowBookForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Event Form state
  const [eventFormData, setEventFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    image_url: '',
    ticket_price: '',
    total_tickets: '',
    status: 'upcoming'
  });

  // Book Form state
  const [bookFormData, setBookFormData] = useState({
    title: '',
    author: '',
    description: '',
    cover_image_url: '',
    genre: '',
    pages: '',
    published_year: '',
    reader_rating: '',
    total_reviews: '',
    copies_sold: '',
    language: 'English',
    isbn: '',
    status: 'published'
  });

  useEffect(() => {
    fetchEvents();
    fetchBooks();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const { data: eventsData, error: eventsError } = await supabase
        .from('events')
        .select('*')
        .order('date', { ascending: true });

      if (eventsError) throw eventsError;

      const { data: ticketsData, error: ticketsError } = await supabase
        .from('tickets')
        .select('*');

      if (ticketsError) throw ticketsError;

      const eventsWithTickets = (eventsData || []).map(event => {
        const eventTickets = (ticketsData || []).filter(ticket => ticket.event_id === event.id);
        const soldTickets = eventTickets.length;
        const revenue = soldTickets * parseFloat(event.ticket_price);

        return {
          ...event,
          tickets: eventTickets,
          soldTickets,
          revenue
        };
      });

      setEvents(eventsWithTickets);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBooks = async () => {
    try {
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBooks(data || []);
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const eventData = {
        title: eventFormData.title,
        description: eventFormData.description,
        date: new Date(eventFormData.date).toISOString(),
        location: eventFormData.location,
        image_url: eventFormData.image_url,
        ticket_price: parseFloat(eventFormData.ticket_price),
        total_tickets: parseInt(eventFormData.total_tickets),
        available_tickets: parseInt(eventFormData.total_tickets),
        status: eventFormData.status,
        updated_at: new Date().toISOString()
      };

      if (editingEvent) {
        const { error } = await supabase
          .from('events')
          .update(eventData)
          .eq('id', editingEvent.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('events')
          .insert([eventData]);

        if (error) throw error;
      }

      setEventFormData({
        title: '',
        description: '',
        date: '',
        location: '',
        image_url: '',
        ticket_price: '',
        total_tickets: '',
        status: 'upcoming'
      });
      setShowEventForm(false);
      setEditingEvent(null);
      fetchEvents();
    } catch (error) {
      console.error('Error saving event:', error);
      alert('Failed to save event. Please try again.');
    }
  };

  const handleCreateBook = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const bookData = {
        title: bookFormData.title,
        author: bookFormData.author,
        description: bookFormData.description || null,
        cover_image_url: bookFormData.cover_image_url || null,
        genre: bookFormData.genre || null,
        pages: bookFormData.pages ? parseInt(bookFormData.pages) : null,
        published_year: bookFormData.published_year ? parseInt(bookFormData.published_year) : null,
        reader_rating: bookFormData.reader_rating ? parseFloat(bookFormData.reader_rating) : 0,
        total_reviews: bookFormData.total_reviews ? parseInt(bookFormData.total_reviews) : 0,
        copies_sold: bookFormData.copies_sold ? parseInt(bookFormData.copies_sold) : 0,
        language: bookFormData.language,
        isbn: bookFormData.isbn || null,
        status: bookFormData.status,
        updated_at: new Date().toISOString()
      };

      if (editingBook) {
        const { error } = await supabase
          .from('books')
          .update(bookData)
          .eq('id', editingBook.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('books')
          .insert([bookData]);

        if (error) throw error;
      }

      setBookFormData({
        title: '',
        author: '',
        description: '',
        cover_image_url: '',
        genre: '',
        pages: '',
        published_year: '',
        reader_rating: '',
        total_reviews: '',
        copies_sold: '',
        language: 'English',
        isbn: '',
        status: 'published'
      });
      setShowBookForm(false);
      setEditingBook(null);
      fetchBooks();
    } catch (error) {
      console.error('Error saving book:', error);
      alert('Failed to save book. Please try again.');
    }
  };

  const handleEditEvent = (event: Event) => {
    setEditingEvent(event);
    setEventFormData({
      title: event.title,
      description: event.description,
      date: new Date(event.date).toISOString().slice(0, 16),
      location: event.location,
      image_url: event.image_url,
      ticket_price: event.ticket_price.toString(),
      total_tickets: event.total_tickets.toString(),
      status: event.status
    });
    setShowEventForm(true);
    setActiveTab('create');
  };

  const handleEditBook = (book: Book) => {
    setEditingBook(book);
    setBookFormData({
      title: book.title,
      author: book.author,
      description: book.description || '',
      cover_image_url: book.cover_image_url || '',
      genre: book.genre || '',
      pages: book.pages?.toString() || '',
      published_year: book.published_year?.toString() || '',
      reader_rating: book.reader_rating.toString(),
      total_reviews: book.total_reviews.toString(),
      copies_sold: book.copies_sold.toString(),
      language: book.language,
      isbn: book.isbn || '',
      status: book.status
    });
    setShowBookForm(true);
    setActiveTab('create-book');
  };

  const handleDeleteEvent = async (eventId: string) => {
    if (!confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', eventId);

      if (error) throw error;
      fetchEvents();
    } catch (error) {
      console.error('Error deleting event:', error);
      alert('Failed to delete event. Please try again.');
    }
  };

  const handleDeleteBook = async (bookId: string) => {
    if (!confirm('Are you sure you want to delete this book? This action cannot be undone.')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('books')
        .delete()
        .eq('id', bookId);

      if (error) throw error;
      fetchBooks();
    } catch (error) {
      console.error('Error deleting book:', error);
      alert('Failed to delete book. Please try again.');
    }
  };

  const handleCheckIn = async (ticketId: string) => {
    try {
      const { error } = await supabase
        .from('tickets')
        .update({
          checked_in: true,
          checked_in_at: new Date().toISOString()
        })
        .eq('id', ticketId);

      if (error) throw error;
      fetchEvents();
      if (selectedEvent) {
        const updatedEvent = events.find(e => e.id === selectedEvent.id);
        if (updatedEvent) setSelectedEvent(updatedEvent);
      }
    } catch (error) {
      console.error('Error checking in:', error);
    }
  };

  const totalRevenue = events.reduce((sum, event) => sum + event.revenue, 0);
  const totalTicketsSold = events.reduce((sum, event) => sum + event.soldTickets, 0);
  const upcomingEvents = events.filter(e => e.status === 'upcoming').length;

  const filteredTickets = selectedEvent?.tickets.filter(ticket =>
    ticket.attendee_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ticket.attendee_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ticket.ticket_code.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
            <p className="text-lg text-gray-600">Manage your books, events, track sales, and check in attendees</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-6 border border-amber-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-amber-600 text-sm font-medium">Total Books</span>
                <i className="ri-book-line text-2xl text-amber-600"></i>
              </div>
              <p className="text-3xl font-bold text-gray-900">{books.length}</p>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-lg p-6 border border-teal-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-teal-600 text-sm font-medium">Event Revenue</span>
                <i className="ri-money-dollar-circle-line text-2xl text-teal-600"></i>
              </div>
              <p className="text-3xl font-bold text-gray-900">${totalRevenue.toFixed(2)}</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-blue-600 text-sm font-medium">Tickets Sold</span>
                <i className="ri-ticket-2-line text-2xl text-blue-600"></i>
              </div>
              <p className="text-3xl font-bold text-gray-900">{totalTicketsSold}</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-purple-600 text-sm font-medium">Upcoming Events</span>
                <i className="ri-calendar-event-line text-2xl text-purple-600"></i>
              </div>
              <p className="text-3xl font-bold text-gray-900">{upcomingEvents}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b border-gray-200 overflow-x-auto">
            <button
              onClick={() => { setActiveTab('books'); setShowBookForm(false); }}
              className={`px-6 py-3 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'books'
                  ? 'text-amber-600 border-b-2 border-amber-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <i className="ri-book-line mr-2"></i>
              Books
            </button>
            <button
              onClick={() => { setActiveTab('create-book'); setShowBookForm(true); setEditingBook(null); }}
              className={`px-6 py-3 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'create-book'
                  ? 'text-amber-600 border-b-2 border-amber-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <i className="ri-add-circle-line mr-2"></i>
              Add Book
            </button>
            <button
              onClick={() => { setActiveTab('overview'); setShowEventForm(false); }}
              className={`px-6 py-3 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'text-teal-600 border-b-2 border-teal-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <i className="ri-dashboard-line mr-2"></i>
              Events Overview
            </button>
            <button
              onClick={() => { setActiveTab('create'); setShowEventForm(true); setEditingEvent(null); }}
              className={`px-6 py-3 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'create'
                  ? 'text-teal-600 border-b-2 border-teal-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <i className="ri-add-circle-line mr-2"></i>
              Create Event
            </button>
            <button
              onClick={() => setActiveTab('tickets')}
              className={`px-6 py-3 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'tickets'
                  ? 'text-teal-600 border-b-2 border-teal-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <i className="ri-ticket-2-line mr-2"></i>
              Ticket Management
            </button>
          </div>

          {/* Content */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
            </div>
          ) : (
            <>
              {/* Books Tab */}
              {activeTab === 'books' && (
                <div className="space-y-6">
                  {books.length === 0 ? (
                    <div className="text-center py-20">
                      <i className="ri-book-line text-6xl text-gray-300 mb-4"></i>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">No books yet</h3>
                      <p className="text-gray-600 mb-6">Add your first book to get started</p>
                      <button
                        onClick={() => { setActiveTab('create-book'); setShowBookForm(true); }}
                        className="px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors whitespace-nowrap"
                      >
                        Add Book
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-6">
                      {books.map(book => (
                        <div key={book.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                          <div className="flex flex-col md:flex-row">
                            <div className="w-full md:w-48 h-64 md:h-auto">
                              <img
                                src={book.cover_image_url || 'https://via.placeholder.com/300x400?text=No+Cover'}
                                alt={book.title}
                                className="w-full h-full object-cover object-top"
                              />
                            </div>
                            <div className="flex-1 p-6">
                              <div className="flex items-start justify-between mb-4">
                                <div>
                                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{book.title}</h3>
                                  <p className="text-lg text-gray-600 mb-2">by {book.author}</p>
                                  <div className="flex flex-wrap gap-2 mb-3">
                                    {book.genre && (
                                      <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
                                        {book.genre}
                                      </span>
                                    )}
                                    {book.published_year && (
                                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                                        {book.published_year}
                                      </span>
                                    )}
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                      book.status === 'published' ? 'bg-green-100 text-green-700' :
                                      book.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                                      'bg-gray-100 text-gray-700'
                                    }`}>
                                      {book.status.charAt(0).toUpperCase() + book.status.slice(1)}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {book.description && (
                                <p className="text-gray-600 mb-4 line-clamp-2">{book.description}</p>
                              )}

                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                <div className="bg-amber-50 rounded-lg p-3">
                                  <p className="text-xs text-gray-600 mb-1">Reader Rating</p>
                                  <p className="text-lg font-bold text-amber-600">{book.reader_rating.toFixed(1)}/5</p>
                                </div>
                                <div className="bg-blue-50 rounded-lg p-3">
                                  <p className="text-xs text-gray-600 mb-1">Total Reviews</p>
                                  <p className="text-lg font-bold text-blue-600">{book.total_reviews.toLocaleString()}</p>
                                </div>
                                <div className="bg-green-50 rounded-lg p-3">
                                  <p className="text-xs text-gray-600 mb-1">Copies Sold</p>
                                  <p className="text-lg font-bold text-green-600">{book.copies_sold.toLocaleString()}</p>
                                </div>
                                {book.pages && (
                                  <div className="bg-gray-50 rounded-lg p-3">
                                    <p className="text-xs text-gray-600 mb-1">Pages</p>
                                    <p className="text-lg font-bold text-gray-900">{book.pages}</p>
                                  </div>
                                )}
                              </div>

                              <div className="flex flex-wrap gap-3">
                                <button
                                  onClick={() => handleEditBook(book)}
                                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium whitespace-nowrap"
                                >
                                  <i className="ri-edit-line mr-2"></i>
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDeleteBook(book.id)}
                                  className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium whitespace-nowrap"
                                >
                                  <i className="ri-delete-bin-line mr-2"></i>
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Create/Edit Book Tab */}
              {activeTab === 'create-book' && showBookForm && (
                <div className="max-w-3xl mx-auto">
                  <div className="bg-white border border-gray-200 rounded-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      {editingBook ? 'Edit Book' : 'Add New Book'}
                    </h2>
                    <form onSubmit={handleCreateBook} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Book Title *
                          </label>
                          <input
                            type="text"
                            required
                            value={bookFormData.title}
                            onChange={(e) => setBookFormData({ ...bookFormData, title: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                            placeholder="Enter book title"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Author *
                          </label>
                          <input
                            type="text"
                            required
                            value={bookFormData.author}
                            onChange={(e) => setBookFormData({ ...bookFormData, author: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                            placeholder="Author name"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Description
                        </label>
                        <textarea
                          value={bookFormData.description}
                          onChange={(e) => setBookFormData({ ...bookFormData, description: e.target.value })}
                          rows={4}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                          placeholder="Book description"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Cover Image URL
                        </label>
                        <input
                          type="url"
                          value={bookFormData.cover_image_url}
                          onChange={(e) => setBookFormData({ ...bookFormData, cover_image_url: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                          placeholder="https://example.com/cover.jpg"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Genre
                          </label>
                          <input
                            type="text"
                            value={bookFormData.genre}
                            onChange={(e) => setBookFormData({ ...bookFormData, genre: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                            placeholder="e.g., Contemporary Fiction"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Pages
                          </label>
                          <input
                            type="number"
                            min="1"
                            value={bookFormData.pages}
                            onChange={(e) => setBookFormData({ ...bookFormData, pages: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                            placeholder="300"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Published Year
                          </label>
                          <input
                            type="number"
                            min="1900"
                            max="2100"
                            value={bookFormData.published_year}
                            onChange={(e) => setBookFormData({ ...bookFormData, published_year: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                            placeholder="2024"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Reader Rating (0-5)
                          </label>
                          <input
                            type="number"
                            min="0"
                            max="5"
                            step="0.1"
                            value={bookFormData.reader_rating}
                            onChange={(e) => setBookFormData({ ...bookFormData, reader_rating: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                            placeholder="4.5"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Total Reviews
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={bookFormData.total_reviews}
                            onChange={(e) => setBookFormData({ ...bookFormData, total_reviews: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                            placeholder="892"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Copies Sold
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={bookFormData.copies_sold}
                            onChange={(e) => setBookFormData({ ...bookFormData, copies_sold: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                            placeholder="25000"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Language
                          </label>
                          <input
                            type="text"
                            value={bookFormData.language}
                            onChange={(e) => setBookFormData({ ...bookFormData, language: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                            placeholder="English"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            ISBN
                          </label>
                          <input
                            type="text"
                            value={bookFormData.isbn}
                            onChange={(e) => setBookFormData({ ...bookFormData, isbn: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                            placeholder="978-3-16-148410-0"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Status
                          </label>
                          <select
                            value={bookFormData.status}
                            onChange={(e) => setBookFormData({ ...bookFormData, status: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                          >
                            <option value="published">Published</option>
                            <option value="upcoming">Upcoming</option>
                            <option value="draft">Draft</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex gap-4 pt-4">
                        <button
                          type="submit"
                          className="flex-1 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium whitespace-nowrap"
                        >
                          {editingBook ? 'Update Book' : 'Add Book'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowBookForm(false);
                            setEditingBook(null);
                            setBookFormData({
                              title: '',
                              author: '',
                              description: '',
                              cover_image_url: '',
                              genre: '',
                              pages: '',
                              published_year: '',
                              reader_rating: '',
                              total_reviews: '',
                              copies_sold: '',
                              language: 'English',
                              isbn: '',
                              status: 'published'
                            });
                          }}
                          className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium whitespace-nowrap"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Events Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {events.length === 0 ? (
                    <div className="text-center py-20">
                      <i className="ri-calendar-line text-6xl text-gray-300 mb-4"></i>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">No events yet</h3>
                      <p className="text-gray-600 mb-6">Create your first event to get started</p>
                      <button
                        onClick={() => { setActiveTab('create'); setShowEventForm(true); }}
                        className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap"
                      >
                        Create Event
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-6">
                      {events.map(event => (
                        <div key={event.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                          <div className="flex flex-col md:flex-row">
                            <div className="w-full md:w-64 h-48 md:h-auto">
                              <img
                                src={event.image_url}
                                alt={event.title}
                                className="w-full h-full object-cover object-top"
                              />
                            </div>
                            <div className="flex-1 p-6">
                              <div className="flex items-start justify-between mb-4">
                                <div>
                                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{event.title}</h3>
                                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                    <span className="flex items-center">
                                      <i className="ri-calendar-line mr-2"></i>
                                      {new Date(event.date).toLocaleDateString('en-US', { 
                                        weekday: 'long', 
                                        year: 'numeric', 
                                        month: 'long', 
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                      })}
                                    </span>
                                    <span className="flex items-center">
                                      <i className="ri-map-pin-line mr-2"></i>
                                      {event.location}
                                    </span>
                                  </div>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                                  event.status === 'upcoming' ? 'bg-green-100 text-green-700' :
                                  event.status === 'ongoing' ? 'bg-blue-100 text-blue-700' :
                                  'bg-gray-100 text-gray-700'
                                }`}>
                                  {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                                </span>
                              </div>

                              <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>

                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                <div className="bg-gray-50 rounded-lg p-3">
                                  <p className="text-xs text-gray-600 mb-1">Ticket Price</p>
                                  <p className="text-lg font-bold text-gray-900">${event.ticket_price}</p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3">
                                  <p className="text-xs text-gray-600 mb-1">Sold</p>
                                  <p className="text-lg font-bold text-gray-900">{event.soldTickets}/{event.total_tickets}</p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3">
                                  <p className="text-xs text-gray-600 mb-1">Available</p>
                                  <p className="text-lg font-bold text-gray-900">{event.available_tickets}</p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3">
                                  <p className="text-xs text-gray-600 mb-1">Revenue</p>
                                  <p className="text-lg font-bold text-teal-600">${event.revenue.toFixed(2)}</p>
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-3">
                                <button
                                  onClick={() => handleEditEvent(event)}
                                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium whitespace-nowrap"
                                >
                                  <i className="ri-edit-line mr-2"></i>
                                  Edit
                                </button>
                                <button
                                  onClick={() => {
                                    setSelectedEvent(event);
                                    setActiveTab('tickets');
                                  }}
                                  className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-sm font-medium whitespace-nowrap"
                                >
                                  <i className="ri-ticket-2-line mr-2"></i>
                                  View Tickets ({event.soldTickets})
                                </button>
                                <button
                                  onClick={() => handleDeleteEvent(event.id)}
                                  className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium whitespace-nowrap"
                                >
                                  <i className="ri-delete-bin-line mr-2"></i>
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Create/Edit Event Tab */}
              {activeTab === 'create' && showEventForm && (
                <div className="max-w-3xl mx-auto">
                  <div className="bg-white border border-gray-200 rounded-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      {editingEvent ? 'Edit Event' : 'Create New Event'}
                    </h2>
                    <form onSubmit={handleCreateEvent} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Event Title
                        </label>
                        <input
                          type="text"
                          required
                          value={eventFormData.title}
                          onChange={(e) => setEventFormData({ ...eventFormData, title: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent text-sm"
                          placeholder="Enter event title"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Description
                        </label>
                        <textarea
                          required
                          value={eventFormData.description}
                          onChange={(e) => setEventFormData({ ...eventFormData, description: e.target.value })}
                          rows={4}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent text-sm"
                          placeholder="Describe your event"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Date & Time
                          </label>
                          <input
                            type="datetime-local"
                            required
                            value={eventFormData.date}
                            onChange={(e) => setEventFormData({ ...eventFormData, date: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Location
                          </label>
                          <input
                            type="text"
                            required
                            value={eventFormData.location}
                            onChange={(e) => setEventFormData({ ...eventFormData, location: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent text-sm"
                            placeholder="Event location"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Image URL
                        </label>
                        <input
                          type="url"
                          required
                          value={eventFormData.image_url}
                          onChange={(e) => setEventFormData({ ...eventFormData, image_url: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent text-sm"
                          placeholder="https://example.com/image.jpg"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Ticket Price ($)
                          </label>
                          <input
                            type="number"
                            required
                            min="0"
                            step="0.01"
                            value={eventFormData.ticket_price}
                            onChange={(e) => setEventFormData({ ...eventFormData, ticket_price: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent text-sm"
                            placeholder="0.00"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Total Tickets
                          </label>
                          <input
                            type="number"
                            required
                            min="1"
                            value={eventFormData.total_tickets}
                            onChange={(e) => setEventFormData({ ...eventFormData, total_tickets: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent text-sm"
                            placeholder="100"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Status
                          </label>
                          <select
                            value={eventFormData.status}
                            onChange={(e) => setEventFormData({ ...eventFormData, status: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent text-sm"
                          >
                            <option value="upcoming">Upcoming</option>
                            <option value="ongoing">Ongoing</option>
                            <option value="completed">Completed</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex gap-4 pt-4">
                        <button
                          type="submit"
                          className="flex-1 px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium whitespace-nowrap"
                        >
                          {editingEvent ? 'Update Event' : 'Create Event'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowEventForm(false);
                            setEditingEvent(null);
                            setEventFormData({
                              title: '',
                              description: '',
                              date: '',
                              location: '',
                              image_url: '',
                              ticket_price: '',
                              total_tickets: '',
                              status: 'upcoming'
                            });
                          }}
                          className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium whitespace-nowrap"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Ticket Management Tab */}
              {activeTab === 'tickets' && (
                <div>
                  {!selectedEvent ? (
                    <div className="text-center py-20">
                      <i className="ri-ticket-2-line text-6xl text-gray-300 mb-4"></i>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Select an event</h3>
                      <p className="text-gray-600 mb-6">Choose an event from the overview to manage its tickets</p>
                      <button
                        onClick={() => setActiveTab('overview')}
                        className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap"
                      >
                        View Events
                      </button>
                    </div>
                  ) : (
                    <div>
                      <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg p-6 mb-6 border border-teal-200">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedEvent.title}</h2>
                            <p className="text-gray-600">{new Date(selectedEvent.date).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}</p>
                          </div>
                          <button
                            onClick={() => setSelectedEvent(null)}
                            className="px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium whitespace-nowrap"
                          >
                            <i className="ri-arrow-left-line mr-2"></i>
                            Back to Events
                          </button>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="bg-white rounded-lg p-4">
                            <p className="text-sm text-gray-600 mb-1">Total Tickets</p>
                            <p className="text-2xl font-bold text-gray-900">{selectedEvent.total_tickets}</p>
                          </div>
                          <div className="bg-white rounded-lg p-4">
                            <p className="text-sm text-gray-600 mb-1">Sold</p>
                            <p className="text-2xl font-bold text-teal-600">{selectedEvent.soldTickets}</p>
                          </div>
                          <div className="bg-white rounded-lg p-4">
                            <p className="text-sm text-gray-600 mb-1">Checked In</p>
                            <p className="text-2xl font-bold text-blue-600">
                              {selectedEvent.tickets.filter(t => t.checked_in).length}
                            </p>
                          </div>
                          <div className="bg-white rounded-lg p-4">
                            <p className="text-sm text-gray-600 mb-1">Revenue</p>
                            <p className="text-2xl font-bold text-green-600">${selectedEvent.revenue.toFixed(2)}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mb-6">
                        <div className="relative">
                          <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>
                          <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search by name, email, or ticket code..."
                            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent text-sm"
                          />
                        </div>
                      </div>

                      {filteredTickets.length === 0 ? (
                        <div className="text-center py-20 bg-gray-50 rounded-lg">
                          <i className="ri-ticket-2-line text-6xl text-gray-300 mb-4"></i>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            {searchTerm ? 'No tickets found' : 'No tickets sold yet'}
                          </h3>
                          <p className="text-gray-600">
                            {searchTerm ? 'Try a different search term' : 'Tickets will appear here once purchased'}
                          </p>
                        </div>
                      ) : (
                        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                          <div className="overflow-x-auto">
                            <table className="w-full">
                              <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                                    Attendee
                                  </th>
                                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                                    Ticket Code
                                  </th>
                                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                                    Payment
                                  </th>
                                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                                    Status
                                  </th>
                                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                                    QR Code
                                  </th>
                                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                                    Actions
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-200">
                                {filteredTickets.map(ticket => (
                                  <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                      <div>
                                        <p className="font-medium text-gray-900">{ticket.attendee_name}</p>
                                        <p className="text-sm text-gray-600">{ticket.attendee_email}</p>
                                      </div>
                                    </td>
                                    <td className="px-6 py-4">
                                      <code className="px-2 py-1 bg-gray-100 rounded text-sm font-mono text-gray-900">
                                        {ticket.ticket_code}
                                      </code>
                                    </td>
                                    <td className="px-6 py-4">
                                      <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                                        ticket.payment_status === 'paid' 
                                          ? 'bg-green-100 text-green-700' 
                                          : 'bg-yellow-100 text-yellow-700'
                                      }`}>
                                        {ticket.payment_status}
                                      </span>
                                    </td>
                                    <td className="px-6 py-4">
                                      {ticket.checked_in ? (
                                        <div>
                                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium whitespace-nowrap">
                                            Checked In
                                          </span>
                                          <p className="text-xs text-gray-500 mt-1">
                                            {new Date(ticket.checked_in_at!).toLocaleString()}
                                          </p>
                                        </div>
                                      ) : (
                                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium whitespace-nowrap">
                                          Not Checked In
                                        </span>
                                      )}
                                    </td>
                                    <td className="px-6 py-4">
                                      <a
                                        href={ticket.qr_code_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-teal-600 hover:text-teal-700 text-sm font-medium whitespace-nowrap"
                                      >
                                        <i className="ri-qr-code-line mr-1"></i>
                                        View QR
                                      </a>
                                    </td>
                                    <td className="px-6 py-4">
                                      {!ticket.checked_in && (
                                        <button
                                          onClick={() => handleCheckIn(ticket.id)}
                                          className="px-3 py-1 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-sm font-medium whitespace-nowrap"
                                        >
                                          Check In
                                        </button>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
