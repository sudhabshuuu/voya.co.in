import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Ticket, X } from 'lucide-react';
import eventsData from '../data/events.json';

export default function Events() {
  const [selectedType, setSelectedType] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  const types = ['All', ...Array.from(new Set(eventsData.map(e => e.type)))];

  const filteredEvents = eventsData.filter(event => 
    selectedType === 'All' || event.type === selectedType
  );

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-card/50 border-b border-border pt-20 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2000&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-luminosity" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-4">Upcoming Events</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">Pool parties, DJ nights, and exclusive rooftop mixers. Your VIP access to the best nightlife.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex gap-2 overflow-x-auto pb-6 mb-6 hide-scrollbar">
          {types.map(type => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-5 py-2.5 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
                selectedType === type 
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25' 
                  : 'bg-card border border-border text-foreground hover:border-primary/50'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {filteredEvents.map((event, index) => {
            const date = new Date(event.date);
            const month = date.toLocaleString('default', { month: 'short' });
            const day = date.getDate();

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group flex flex-col md:flex-row bg-card rounded-2xl overflow-hidden border border-border shadow-lg hover:shadow-primary/10 transition-all"
              >
                <div className="md:w-64 h-48 md:h-auto relative shrink-0">
                  <div className="absolute top-4 left-4 z-20 px-2.5 py-1 rounded bg-background/80 backdrop-blur-md text-[10px] uppercase tracking-wider font-bold">
                    {event.type}
                  </div>
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>

                <div className="flex-1 p-6 md:p-8 flex flex-col md:flex-row justify-between gap-6">
                  <div className="flex gap-6">
                    <div className="flex flex-col items-center justify-center bg-background border border-border rounded-xl p-3 min-w-[70px] h-fit">
                      <span className="text-primary font-bold uppercase text-xs">{month}</span>
                      <span className="text-2xl font-serif font-bold leading-none mt-1">{day}</span>
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{event.title}</h3>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <MapPin size={16} className="text-primary" /> {event.venue}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-primary" /> {date.toLocaleTimeString('default', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 border-t md:border-t-0 pt-4 md:pt-0 border-border mt-auto md:mt-0">
                    <div className="text-left md:text-right">
                      <span className="block text-xs text-muted-foreground mb-1">Entry Fee</span>
                      <span className="text-3xl font-bold">${event.entryFee}</span>
                    </div>
                    <button 
                      onClick={() => setSelectedEvent(event)}
                      className="flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Ticket size={18} /> Reserve Seat
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {filteredEvents.length === 0 && (
            <div className="text-center py-20 bg-card rounded-2xl border border-border">
              <h3 className="text-2xl font-semibold mb-2">No events found</h3>
              <p className="text-muted-foreground">Check back later for more exciting events.</p>
            </div>
          )}
        </div>
      </div>

      {/* Registration Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card border border-border rounded-3xl p-6 md:p-8 max-w-md w-full relative shadow-2xl"
            >
              <button 
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-accent/10 transition-colors"
              >
                <X size={20} />
              </button>
              
              <h2 className="text-2xl font-bold mb-2">Reserve Tickets</h2>
              <p className="text-muted-foreground mb-6">{selectedEvent.title} - ${selectedEvent.entryFee}/person</p>
              
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Tickets reserved! You will receive a QR code soon.'); setSelectedEvent(null); }}>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Full Name</label>
                  <input type="text" required className="w-full bg-background border border-border rounded-xl px-4 py-2.5 outline-none focus:border-primary transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Email Address</label>
                  <input type="email" required className="w-full bg-background border border-border rounded-xl px-4 py-2.5 outline-none focus:border-primary transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Number of Tickets</label>
                  <input type="number" min="1" max="10" required className="w-full bg-background border border-border rounded-xl px-4 py-2.5 outline-none focus:border-primary transition-colors" />
                </div>
                
                <button type="submit" className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors mt-4 shadow-lg shadow-primary/20">
                  Pay ${selectedEvent.entryFee} & Reserve
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}