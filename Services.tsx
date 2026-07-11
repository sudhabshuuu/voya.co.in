import { motion } from 'framer-motion';
import { Star, Clock, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import tripsData from '../../data/trips.json';

export function FeaturedTrips() {
  const featured = tripsData.slice(0, 3);

  return (
    <section className="py-24 bg-card/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Featured Trips</h2>
            <p className="text-muted-foreground max-w-2xl text-lg">Curated journeys designed for connection and discovery.</p>
          </div>
          <Link to="/trips" className="px-6 py-3 rounded-full bg-accent/10 text-foreground font-medium hover:bg-accent hover:text-accent-foreground transition-colors border border-accent/20">
            View All Trips
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featured.map((trip, index) => (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group rounded-3xl overflow-hidden bg-card border border-border shadow-xl hover:shadow-primary/5 transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border text-xs font-medium">
                  {trip.type}
                </div>
                <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-bold flex items-center gap-1">
                  <Star size={12} className="fill-current" /> {trip.rating}
                </div>
                <img 
                  src={trip.image} 
                  alt={trip.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{trip.title}</h3>
                
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin size={16} className="text-primary" /> {trip.destination}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock size={16} className="text-primary" /> {trip.duration}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <div>
                    <span className="text-sm text-muted-foreground block mb-1">Starting from</span>
                    <span className="text-2xl font-bold text-foreground">${trip.price}</span>
                  </div>
                  
                  <Link to={`/trips?book=${trip.id}`} className="px-6 py-2.5 rounded-full bg-foreground text-background font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
                    Book Now
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}