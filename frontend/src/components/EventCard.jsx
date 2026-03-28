import { MapPin, Calendar, Clock, ShoppingCart, Users } from 'lucide-react';

const EventCard = ({ event, onBook }) => {
  const isSoldOut = event.booked >= event.capacity;
  const dateStr = new Date(event.date).toLocaleDateString();

  const categoryImages = {
    'Workshops': 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
    'Webinars': 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800',
    'Cultural Activities': 'https://images.unsplash.com/photo-1514525253361-b83f8a9e27ce?auto=format&fit=crop&q=80&w=800',
    'Community': 'https://images.unsplash.com/photo-1540575861501-7ad0582373f1?auto=format&fit=crop&q=80&w=800'
  };

  const eventImage = categoryImages[event.category] || categoryImages['Community'];

  return (
    <div className="premium-card overflow-hidden h-full flex flex-col group bg-slate-900/60 border-white/5 backdrop-blur-xl rounded-[40px] shadow-2xl transition-all duration-300 hover:shadow-blue-500/10 hover:border-blue-500/20">
      <div className="relative h-56 overflow-hidden">
        <img
          src={eventImage}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-blue-600/90 backdrop-blur-md rounded-full text-xs font-semibold text-white tracking-wider uppercase">
            {event.category}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 glass px-3 py-1 rounded-lg">
          <span className="text-xl font-bold text-white">${event.price}</span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{event.title}</h3>
        <p className="text-slate-400 text-sm line-clamp-2 mb-4 leading-relaxed">
          {event.description}
        </p>

        <div className="space-y-3 mt-auto border-t border-white/5 pt-4 text-xs font-medium text-slate-300">
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-blue-500" />
            <span>{dateStr}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users size={14} className="text-blue-500" />
            <span>{event.capacity - event.booked} Spots Left / {event.capacity} Capacity</span>
          </div>
          
          <div className="w-full bg-slate-700 h-1 rounded-full overflow-hidden mt-1">
            <div 
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${(event.booked / event.capacity) * 100}%` }}
            />
          </div>
        </div>

        <button
          onClick={() => onBook(event)}
          disabled={isSoldOut}
          className={`mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all
            ${isSoldOut 
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-900/40 active:scale-95'
            }`}
        >
          {isSoldOut ? (
            'Sold Out'
          ) : (
            <>
              <ShoppingCart size={18} />
              Book Ticket
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default EventCard;
