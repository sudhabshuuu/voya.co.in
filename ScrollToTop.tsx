import { motion } from 'framer-motion';
import { Fuel, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import rentalsData from '../../data/rentals.json';

export function RentalsPreview() {
  const rentals = rentalsData.slice(0, 4);

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/3" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Premium Rentals</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Elevate your journey with our fleet of well-maintained bikes and luxury cars.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rentals.map((rental, index) => (
            <motion.div
              key={rental.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-4 border border-border hover:border-primary/30 transition-colors group"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4 relative">
                <div className="absolute top-3 left-3 px-2 py-1 rounded bg-background/80 backdrop-blur-md text-[10px] uppercase tracking-wider font-bold">
                  {rental.type}
                </div>
                <img 
                  src={rental.image} 
                  alt={rental.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <h3 className="font-bold text-lg mb-3 truncate">{rental.name}</h3>
              
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-5 pb-5 border-b border-border">
                <div className="flex items-center gap-1.5">
                  <Fuel size={14} className="text-primary" /> {rental.fuelType}
                </div>
                <div className="flex items-center gap-1.5">
                  <Settings size={14} className="text-primary" /> {rental.transmission}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xl font-bold">${rental.pricePerDay}</span>
                  <span className="text-xs text-muted-foreground">/day</span>
                </div>
                <Link to={`/rentals?book=${rental.id}`} className="text-sm font-medium px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                  Reserve
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link to="/rentals" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
            View full fleet →
          </Link>
        </div>
      </div>
    </section>
  );
}