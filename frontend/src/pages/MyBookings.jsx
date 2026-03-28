import { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { Ticket, Calendar, Clock, MapPin, Search, AlertCircle, ShoppingBag } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await api.get('/bookings/user');
        setBookings(data);
      } catch (err) {
        toast.error('Failed to load your bookings');
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      <Toaster position="bottom-right" />
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 pt-32 sm:px-6 lg:px-8">
        <header className="mb-12 flex flex-col gap-3 animate-fade-in text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-white/5 text-blue-400 text-xs font-bold uppercase tracking-widest w-fit mb-4 mx-auto md:mx-0">
             <ShoppingBag size={14} />
             Customer Access Portal
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">Your Reserved Experiences</h1>
          <p className="text-slate-400 max-w-2xl font-medium leading-relaxed">
            Manage your upcoming workshops, webinars, and cultural event registrations from one central dashboard.
          </p>
        </header>

        {loading ? (
          <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-40 bg-slate-900/40 rounded-3xl animate-pulse glass" />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div className="glass p-20 rounded-[40px] text-center flex flex-col items-center gap-6 border-white/5 animate-fade-up">
            <div className="p-6 bg-blue-600/10 rounded-3xl text-blue-500">
              <AlertCircle size={48} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white">No active registrations</h3>
              <p className="text-slate-500 font-medium">You haven't booked any experiences yet. Start exploring events to join workshops and webinars.</p>
            </div>
            <button 
              onClick={() => window.location.href = '/'}
              className="mt-4 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black rounded-2xl hover:shadow-xl hover:shadow-blue-500/30 transition-all hover:-translate-y-1 active:scale-95"
            >
              Discover Events
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 animate-fade-up">
            {bookings.map((booking) => (
              <div key={booking.id} className="glass p-6 md:p-8 rounded-[32px] border-white/10 bg-slate-900/40 flex flex-col md:flex-row items-center gap-8 group hover:bg-white/5 transition-all">
                <div className="w-full md:w-32 h-32 rounded-2xl overflow-hidden shadow-2xl shrink-0">
                   <img 
                     src={`https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400`} 
                     alt="Event" 
                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                   />
                </div>
                
                <div className="flex-grow space-y-4 text-center md:text-left">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-black uppercase text-slate-500 border border-white/5 tracking-widest mb-2 inline-block">
                        {booking.event_id?.category || 'General'}
                      </span>
                      <h3 className="text-2xl font-black text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                        {booking.event_id?.title || 'System Asset'}
                      </h3>
                    </div>
                    <div className="flex flex-col md:items-end">
                      <span className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Pass Status</span>
                      <div className="flex items-center gap-2 text-xs text-green-400 font-black uppercase tracking-widest bg-green-400/10 px-4 py-1.5 rounded-full border border-green-400/20">
                         <Ticket size={14} />
                         {booking.status}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 border-t border-white/5">
                    <div className="flex items-center gap-3 text-slate-400">
                      <div className="p-2 bg-blue-600/10 rounded-xl text-blue-500">
                        <Calendar size={18} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-600 uppercase">Commencement</span>
                        <span className="text-sm font-bold text-slate-200">{new Date(booking.event_id?.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400">
                      <div className="p-2 bg-indigo-600/10 rounded-xl text-indigo-500">
                        <Clock size={18} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-600 uppercase">Operational Status</span>
                        <span className="text-sm font-bold text-slate-200">Scheduled</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400">
                      <div className="p-2 bg-purple-600/10 rounded-xl text-purple-500">
                        <MapPin size={18} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-600 uppercase">Location</span>
                        <span className="text-sm font-bold text-slate-200">Virtual / HQ Access</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyBookings;
