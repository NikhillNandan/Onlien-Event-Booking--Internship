import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import BookingModal from '../components/BookingModal';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast, Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, Filter, Calendar } from 'lucide-react';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  
  // Search and Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await api.get('/events');
        setEvents(data);
        setFilteredEvents(data);
      } catch (err) {
        toast.error('Failed to load events');
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  // Filter Logic
  useEffect(() => {
    let result = events;
    
    if (activeCategory !== 'All') {
      result = result.filter(e => e.category === activeCategory);
    }
    
    if (searchQuery) {
      result = result.filter(e => 
        e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredEvents(result);
  }, [searchQuery, activeCategory, events]);

  const handleBook = (event) => {
    if (!user) {
      toast.error('Please login to book tickets');
      navigate('/login');
      return;
    }
    setSelectedEvent(event);
  };

  const handleConfirmBooking = async (eventId) => {
    setBookingLoading(true);
    try {
      await api.post('/bookings', { event_id: eventId });
      toast.success('Registration successful!', {
        icon: '🏆',
        style: { borderRadius: '16px', background: '#1e293b', color: '#fff' },
      });
      setSelectedEvent(null);
      // Refresh
      const { data } = await api.get('/events');
      setEvents(data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  const categories = ['All', 'Workshops', 'Webinars', 'Cultural Activities'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20 overflow-x-hidden">
      <Toaster position="bottom-right" />
      <Navbar />

      {/* Premium Hero Section */}
      <section className="relative pt-48 pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] bg-blue-600/20 blur-[150px] rounded-full" />
        <div className="absolute top-1/2 left-0 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/20 blur-[150px] rounded-full" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center flex flex-col items-center">
          {/* Badge removed as per user request */}

          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.05] tracking-tight text-white drop-shadow-2xl">
            Register for Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600">
              Future Today
            </span>
          </h1>
          
          <p className="max-w-2xl text-slate-400 text-lg md:text-xl leading-relaxed mb-10 font-medium">
            Browse through exclusive workshops, professional webinars, and cultural activities. Secure your spot in seconds with our integrated booking system.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 mb-20 animate-fade-in delay-200">
            <button 
              onClick={() => navigate('/get-started')}
              className="px-8 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-lg shadow-2xl shadow-blue-500/20 active:scale-95 transition-all"
            >
              Get Started Now
            </button>
            <button 
               onClick={() => {
                 const el = document.getElementById('events-grid');
                 el?.scrollIntoView({ behavior: 'smooth' });
               }}
               className="px-8 py-5 glass border-white/10 hover:bg-white/5 text-white rounded-2xl font-black text-lg active:scale-95 transition-all"
            >
              View All Events
            </button>
          </div>

          <div className="w-full max-w-3xl relative mb-16 group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[32px] blur opacity-25 group-focus-within:opacity-75 transition duration-1000"></div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <Search className="h-6 w-6 text-slate-500" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-16 pr-8 py-6 glass border-white/10 bg-slate-900/60 rounded-[30px] outline-none focus:ring-4 focus:ring-blue-500/20 transition-all font-black text-xl placeholder:text-slate-600 shadow-2xl"
                placeholder="Search for workshops, webinars, or festivals..."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid Section */}
      <section id="events-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-0">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="space-y-4">
            <h2 className="text-4xl font-black flex items-center gap-4 text-white uppercase tracking-tight">
              <div className="p-3 bg-blue-600/10 rounded-2xl text-blue-500 shadow-lg shadow-blue-500/10">
                <Calendar size={28} />
              </div>
              Event Directory
            </h2>
            <p className="text-slate-500 font-bold ml-1">FILTERED BY RELEVANCE & AVAILABILITY</p>
          </div>
          
          <div className="flex flex-wrap gap-2 glass p-2 rounded-2xl border-white/5 bg-slate-900/40 grow-0 h-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/40' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
             {[...Array(6)].map((_, i) => (
               <div key={i} className="h-[500px] bg-slate-900/40 animate-pulse rounded-[40px] glass" />
             ))}
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="py-32 text-center glass rounded-[40px] border-white/5 bg-slate-900/20">
            <Calendar className="mx-auto h-16 w-16 text-slate-700 mb-6 opacity-20" />
            <h3 className="text-2xl font-black text-slate-300">No events found matching your criteria</h3>
            <p className="text-slate-500 mt-2 font-medium">Try searching for something else or changing your category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 animate-fade-up">
            {filteredEvents.map(event => (
              <EventCard key={event.id} event={event} onBook={handleBook} />
            ))}
          </div>
        )}
      </section>

      <BookingModal 
        event={selectedEvent} 
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onConfirm={handleConfirmBooking}
        loading={bookingLoading}
      />
    </div>
  );
};
export default Home;
