import { motion } from 'framer-motion';
import { Plane, Calendar, Bike, Car, Waves, Music, Tent } from 'lucide-react';

const services = [
  { icon: Plane, title: 'Stranger Trips', desc: 'Travel with like-minded strangers and make friends for life.', image: 'https://images.unsplash.com/photo-1527525443983-6e60c75fff50?q=80&w=600&auto=format&fit=crop' },
  { icon: Calendar, title: 'Weekend Trips', desc: 'Quick getaways to recharge your batteries over the weekend.', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600&auto=format&fit=crop' },
  { icon: Bike, title: 'Bike Rentals', desc: 'Premium bikes for your mountain and coastal adventures.', image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=600&auto=format&fit=crop' },
  { icon: Car, title: 'Car Rentals', desc: 'Self-drive and chauffeur-driven luxury and adventure cars.', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=600&auto=format&fit=crop' },
  { icon: Waves, title: 'Pool Parties', desc: 'Exclusive access to the most happening pool events.', image: 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?q=80&w=600&auto=format&fit=crop' },
  { icon: Music, title: 'Clubbing Partners', desc: 'VIP entry and table reservations at top nightlife spots.', image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=600&auto=format&fit=crop' },
  { icon: Tent, title: 'Adventure Activities', desc: 'Trekking, scuba, paragliding and more thrilling experiences.', image: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?q=80&w=600&auto=format&fit=crop' },
];

export function Services() {
  return (
    <section className="py-24 bg-background relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">What We Offer</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Your one-stop destination for premium travel, vehicle rentals, and unforgettable events.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-card border border-border transition-all hover:border-primary/50"
              >
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10" />
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 z-20 w-12 h-12 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center border border-primary/30 text-primary">
                    <Icon size={24} />
                  </div>
                </div>
                
                <div className="relative z-20 p-6 -mt-10">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{service.desc}</p>
                  <div className="w-full h-px bg-border mb-4" />
                  <button className="text-sm font-medium text-primary flex items-center gap-2 group/btn">
                    Explore 
                    <span className="inline-block transition-transform group-hover/btn:translate-x-1">→</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}