import { useState, useEffect } from 'react';
import { X, Calendar, DollarSign, Type, Info, Layers, Users } from 'lucide-react';
import { toast } from 'react-hot-toast';

const EventModal = ({ isOpen, onClose, onSave, event = null }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Workshops',
    date: '',
    price: '',
    capacity: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title,
        description: event.description || '',
        category: event.category,
        date: event.date ? new Date(event.date).toISOString().split('T')[0] : '',
        price: event.price.toString(),
        capacity: event.capacity.toString()
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: 'Workshops',
        date: '',
        price: '',
        capacity: ''
      });
    }
  }, [event, isOpen]);

  const validateForm = () => {
    if (!formData.title || formData.title.length < 5) {
      toast.error('Title must be at least 5 characters.');
      return false;
    }
    if (!formData.description) {
      toast.error('Description is required.');
      return false;
    }
    if (!formData.date) {
      toast.error('Date is required.');
      return false;
    }
    if (isNaN(parseFloat(formData.price)) || parseFloat(formData.price) < 0) {
      toast.error('Please enter a valid price.');
      return false;
    }
    if (isNaN(parseInt(formData.capacity)) || parseInt(formData.capacity) <= 0) {
      toast.error('Capacity must be greater than zero.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const dataToSave = {
        ...formData,
        price: parseFloat(formData.price),
        capacity: parseInt(formData.capacity)
      };
      await onSave(dataToSave, event?.id);
      onClose();
    } catch (err) {
      toast.error('Failed to save event');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl glass p-8 rounded-[36px] border-white/10 overflow-hidden animate-scale-in">
        <div className="absolute top-0 right-0 h-1 w-24 bg-gradient-to-l from-indigo-500 to-purple-600 rounded-b-full shadow-lg" />
        
        <header className="flex items-center justify-between mb-8">
          <div className="flex flex-col gap-1">
            <h2 className="text-3xl font-black text-white tracking-tight">
              {event ? 'Edit Event' : 'Create New Event'}
            </h2>
            <p className="text-slate-400 text-sm font-medium">Manage platform event data with precision.</p>
          </div>
          <button onClick={onClose} className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl text-slate-400 hover:text-white transition-all">
            <X size={20} />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5 flex flex-col md:col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-1.5">
                <Type size={14} className="text-blue-500" /> Event Title
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-5 py-4 glass border-white/5 bg-white/5 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-medium placeholder:text-slate-700 text-slate-200"
                placeholder="Ex: Advanced Blockchain Workshop"
              />
            </div>

            <div className="space-y-1.5 flex flex-col md:col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-1.5">
                <Info size={14} className="text-blue-500" /> Event Description
              </label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-5 py-4 glass border-white/5 bg-white/5 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-medium placeholder:text-slate-700 text-slate-200 min-h-[100px] resize-none"
                placeholder="Give a detailed description of the event..."
              />
            </div>

            <div className="space-y-1.5 flex flex-col">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-1.5">
                <Layers size={14} className="text-purple-500" /> Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-5 py-4 glass border-white/5 bg-white/5 rounded-2xl outline-none focus:ring-2 focus:ring-purple-500/50 transition-all font-bold text-slate-300 appearance-none cursor-pointer"
              >
                <option value="Workshops">Workshops</option>
                <option value="Webinars">Webinars</option>
                <option value="Cultural Activities">Cultural Activities</option>
                <option value="Community">Community</option>
              </select>
            </div>

            <div className="space-y-1.5 flex flex-col">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-1.5">
                <Calendar size={14} className="text-indigo-500" /> Event Date
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-5 py-4 glass border-white/5 bg-white/5 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-medium text-slate-200"
              />
            </div>

            <div className="space-y-1.5 flex flex-col">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-1.5">
                <DollarSign size={14} className="text-green-500" /> Price ($)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-5 py-4 glass border-white/5 bg-white/5 rounded-2xl outline-none focus:ring-2 focus:ring-green-500/50 transition-all font-medium text-slate-200"
                placeholder="0.00"
              />
            </div>

            <div className="space-y-1.5 flex flex-col">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-1.5">
                <Users size={14} className="text-orange-500" /> Capacity (Slots)
              </label>
              <input
                type="number"
                required
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                className="w-full px-5 py-4 glass border-white/5 bg-white/5 rounded-2xl outline-none focus:ring-2 focus:ring-orange-500/50 transition-all font-medium text-slate-200"
                placeholder="Ex: 50"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-5 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl text-white font-black text-lg transition-all shadow-xl shadow-blue-900/40 hover:shadow-blue-600/50 hover:-translate-y-1 active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Processing...' : event ? 'Update Event Data' : 'Launch New Event'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EventModal;
