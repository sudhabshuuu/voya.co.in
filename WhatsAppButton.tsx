import { motion } from 'framer-motion';
import { Calendar, MapPin, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';
import eventsData from '../../data/events.json';

export function EventsPreview() {
  const events = eventsData.slice(0, 3);

  return (
    <section className="py-24 bg-card/50 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Upcoming Events</h2>
            <p className="text-muted-foreground max-w-2xl text-lg">Exclusive access to the most happening pool parties and nightlife.</p>
          </div>
          <Link to="/events" className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
            See All Events
          </Link>
        </div>

        <div className="space-y-6">
          {events.map((event, index) => {
            const date = new Date(event.date);
            const month = date.toLocaleString('default', { month: 'short' });
            const day = date.getDate();

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col md:flex-row bg-background rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-colors"
              >
                {/* Date Block */}
                <div className="md:w-32 bg-accent/5 p-6 flex flex-row md:flex-col items-center justify-center gap-2 border-b md:border-b-0 md:border-r border-border">
                  <span className="text-primary font-bold uppercase tracking-widest text-sm">{month}</span>
                  <span className="text-4xl md:text-5xl font-serif font-bold">{day}</span>
                </div>

                {/* Content Block */}
                <div className="flex-1 p-6 md:p-8 flex flex-col md:flex-row justify-between md:items-center gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-2.5 py-1 rounded bg-accent/20 text-accent font-medium text-xs">
                        {event.type}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{event.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={16} className="text-primary" /> {event.venue}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar size={16} className="text-primary" /> {date.toLocaleTimeString('default', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 border-t md:border-t-0 pt-4 md:pt-0 border-border">
                    <div className="text-left md:text-right">
                      <span className="block text-xs text-muted-foreground mb-1">Entry</span>
                      <span className="text-2xl font-bold">${event.entryFee}</span>
                    </div>
                    <Link to={`/events?book=${event.id}`} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
                      <Ticket size={16} /> Reserve
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}