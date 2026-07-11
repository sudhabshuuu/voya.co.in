import { motion } from 'framer-motion';
import gallery from '../../data/gallery.json';

export function Gallery() {
  return (
    <section className="py-24 bg-card/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Life at VOYA</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Follow us on Instagram <span className="text-primary">@voya.experiences</span></p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {gallery.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-xl group ${index === 0 || index === 3 ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <div className={`aspect-square ${index === 0 || index === 3 ? 'md:aspect-auto md:h-full' : ''}`}>
                <img 
                  src={image} 
                  alt={`Gallery image ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}