import { X, Calendar, Ticket, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BookingModal = ({ event, isOpen, onClose, onConfirm, loading }) => {
  const [agreed, setAgreed] = useState(false);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg glass bg-slate-900 border-white/10 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-500/10"
        >
          {/* Header */}
          <div className="relative h-32 bg-gradient-to-br from-indigo-600 to-purple-700 p-6 flex items-center">
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-xl">
                <Ticket className="text-white w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">Confirm Booking</h3>
                <p className="text-indigo-100/70 text-sm">Secure your spot for this event</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-6">
            <div className="bg-slate-800/50 p-4 rounded-2xl border border-white/5">
              <h4 className="text-white font-semibold mb-1">{event.title}</h4>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Calendar size={14} />
                <span>{new Date(event.date).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
              </div>
            </div>

            <div className="flex items-center justify-between py-4 border-b border-white/5 text-slate-200">
              <span className="text-slate-400">Total Price</span>
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">
                ${event.price}
              </span>
            </div>

            <label className="flex items-start gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                className="mt-1 w-5 h-5 rounded border-white/20 bg-white/5 checked:bg-blue-600 text-blue-600 transition-all cursor-pointer accent-indigo-500"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <span className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors leading-relaxed">
                I agree to the terms and conditions and understand that this ticket is non-refundable 24h before the event starts.
              </span>
            </label>

            <button
              onClick={() => onConfirm(event.id)}
              disabled={!agreed || loading}
              className={`w-full py-4 rounded-2xl font-bold tracking-wide transition-all duration-300
                ${agreed && !loading 
                  ? 'bg-blue-600 text-white hover:shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5' 
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-50'
                }`}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </div>
              ) : 'Confirm and Pay'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BookingModal;
