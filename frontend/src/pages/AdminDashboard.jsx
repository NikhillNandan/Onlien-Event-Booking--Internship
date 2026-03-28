import { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import EventModal from '../components/EventModal';
import { Users, Ticket, Activity, Plus, FileText, CheckCircle, Clock, Calendar, Edit2, Trash2, Layout, Search } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [usersRes, bookingsRes, eventsRes] = await Promise.all([
        api.get('/bookings/admin/users'),
        api.get('/bookings/admin'),
        api.get('/events')
      ]);
      setUsers(usersRes.data);
      setBookings(bookingsRes.data);
      setEvents(eventsRes.data);
    } catch (err) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSaveEvent = async (eventData, id = null) => {
    try {
      if (id) {
        await api.put(`/events/${id}`, eventData);
        toast.success('Event updated successfully');
      } else {
        await api.post('/events', eventData);
        toast.success('New event launched!');
      }
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed');
    }
  };

  const handleDeleteEvent = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) return;
    try {
      await api.delete(`/events/${id}`);
      toast.success('Event removed successfully');
      fetchData();
    } catch (err) {
      toast.error('Failed to delete event');
    }
  };

  const openAddModal = () => {
    setSelectedEvent(null);
    setIsModalOpen(true);
  };

  const openEditModal = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-20">
      <Toaster position="bottom-right" />
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 pt-24 sm:px-6 lg:px-8">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">Internal Management</h1>
            <p className="text-slate-400">Monitor platform analytics and manage event-related data securely.</p>
          </div>
          <div className="flex bg-slate-900/50 p-1.5 rounded-2xl border border-white/5">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'overview' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'text-slate-400 hover:text-white'}`}
            >
              <Layout size={16} /> Overview
            </button>
            <button 
              onClick={() => setActiveTab('events')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'events' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40' : 'text-slate-400 hover:text-white'}`}
            >
              <Calendar size={16} /> Manage Events
            </button>
          </div>
        </header>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-12 animate-fade-in">
          {[
            { label: 'Total Users', value: users.length, icon: Users, color: 'text-blue-500' },
            { label: 'All Bookings', value: bookings.length, icon: Ticket, color: 'text-indigo-500' },
            { label: 'Active Events', value: events.length, icon: Calendar, color: 'text-purple-500' },
            { label: 'Platform Status', value: 'LIVE', icon: Activity, color: 'text-green-500' }
          ].map((stat, i) => (
            <div key={i} className="glass p-6 rounded-3xl border-white/5 bg-slate-900/40 relative overflow-hidden group">
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-3xl font-black text-white tabular-nums tracking-tight">{stat.value}</p>
                </div>
                <div className={`p-4 rounded-2xl bg-white/5 ${stat.color} transition-transform group-hover:scale-110`}>
                  <stat.icon size={24} />
                </div>
              </div>
              <div className={`absolute top-0 right-0 h-full w-1 bg-gradient-to-b from-transparent via-${stat.color.split('-')[1]}-500/20 to-transparent`} />
            </div>
          ))}
        </div>

        {activeTab === 'overview' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-up">
            {/* User Table */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold flex items-center gap-2 px-2">
                <Users size={20} className="text-blue-500" />
                User Registrations
              </h2>
              <div className="glass overflow-hidden rounded-[32px] border-white/5 bg-slate-900/40 shadow-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/5 bg-white/5">
                        <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Identify</th>
                        <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Reach</th>
                        <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Clearance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {users.map(u => (
                        <tr key={u.id} className="hover:bg-white/5 transition-colors group">
                          <td className="p-5">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-black text-white uppercase shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                                {u.name.charAt(0)}
                              </div>
                              <span className="font-bold text-slate-100">{u.name}</span>
                            </div>
                          </td>
                          <td className="p-5 text-sm font-medium text-slate-400">{u.email}</td>
                          <td className="p-5">
                            <span className={`px-3 py-1 rounded-xl text-[10px] uppercase font-black tracking-widest border ${u.role === 'admin' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-slate-500/10 text-slate-400 border-slate-500/20'}`}>
                              {u.role}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Bookings Table */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold flex items-center gap-2 px-2">
                <Ticket size={20} className="text-indigo-500" />
                Active Bookings
              </h2>
              <div className="glass overflow-hidden rounded-[32px] border-white/5 bg-slate-900/40 shadow-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/5 bg-white/5">
                        <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Event Asset</th>
                        <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Client</th>
                        <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Verification</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {bookings.map(b => (
                        <tr key={b.id} className="hover:bg-white/5 transition-colors">
                          <td className="p-5 font-bold text-sm text-white max-w-[150px] truncate">
                            {b.event_id?.title || 'System Asset'}
                          </td>
                          <td className="p-5 text-sm font-medium text-slate-400">
                             {b.user_id?.name || 'Authorized Client'}
                          </td>
                          <td className="p-5">
                             <div className="flex items-center gap-2 text-[10px] text-green-400 font-black uppercase tracking-widest bg-green-400/10 px-3 py-1 rounded-xl w-fit border border-green-400/20">
                               <CheckCircle size={12} />
                               {b.status}
                             </div>
                          </td>
                        </tr>
                      ))}
                      {bookings.length === 0 && (
                        <tr className="h-64">
                          <td colSpan="3" className="text-center p-5">
                            <div className="flex flex-col items-center gap-4 text-slate-600">
                              <Search size={48} className="opacity-20 translate-y-2" />
                              <p className="italic font-medium">No booking records found in system</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          </div>
        ) : (
          /* Events Management Tab */
          <section className="space-y-6 animate-fade-up">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-2xl font-black flex items-center gap-3">
                <div className="p-2.5 bg-indigo-600/10 rounded-2xl">
                  <Calendar className="text-indigo-500 w-6 h-6" />
                </div>
                Manage Event Records
              </h2>
              <button 
                onClick={openAddModal}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold px-6 py-3 rounded-2xl hover:shadow-xl hover:shadow-blue-500/30 transition-all hover:-translate-y-1 active:scale-95"
              >
                <Plus size={20} />
                Launch New Event
              </button>
            </div>

            <div className="glass overflow-hidden rounded-[40px] border-white/5 bg-slate-900/40 shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/5">
                      <th className="p-6 text-xs font-bold text-slate-500 uppercase tracking-widest">Event Asset</th>
                      <th className="p-6 text-xs font-bold text-slate-500 uppercase tracking-widest">Classification</th>
                      <th className="p-6 text-xs font-bold text-slate-500 uppercase tracking-widest">Date / Value</th>
                      <th className="p-6 text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Operations</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {events.map(event => (
                      <tr key={event.id} className="hover:bg-white/5 transition-colors group">
                        <td className="p-6">
                          <div className="flex flex-col gap-1">
                            <span className="font-bold text-white text-lg group-hover:text-blue-400 transition-colors">{event.title}</span>
                            <span className="text-xs text-slate-500 font-medium flex items-center gap-2">
                              {event.booked} / {event.capacity} registrations
                              <div className="w-24 h-1 bg-white/5 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-blue-500" 
                                  style={{ width: `${(event.booked/event.capacity)*100}%` }}
                                />
                              </div>
                            </span>
                          </div>
                        </td>
                        <td className="p-6">
                           <span className="px-3 py-1 bg-white/5 rounded-xl text-xs font-bold text-slate-400 border border-white/5">
                             {event.category}
                           </span>
                        </td>
                        <td className="p-6">
                           <div className="flex flex-col">
                             <span className="text-sm font-bold text-slate-200">{new Date(event.date).toLocaleDateString()}</span>
                             <span className="text-sm font-black text-green-400">${event.price}</span>
                           </div>
                        </td>
                        <td className="p-6">
                          <div className="flex items-center justify-center gap-3">
                            <button 
                              onClick={() => openEditModal(event)}
                              className="p-3 bg-white/5 hover:bg-blue-500/10 text-slate-400 hover:text-blue-400 rounded-2xl transition-all border border-transparent hover:border-blue-500/20"
                              title="Edit Asset"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button 
                              onClick={() => handleDeleteEvent(event.id)}
                              className="p-3 bg-white/5 hover:bg-red-500/10 text-slate-400 hover:text-red-400 rounded-2xl transition-all border border-transparent hover:border-red-500/20"
                              title="Delete Asset"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}
      </main>

      <EventModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        event={selectedEvent}
        onSave={handleSaveEvent}
      />
    </div>
  );
};

export default AdminDashboard;
