import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-card/50 border-b border-border pt-20 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-luminosity" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-4">Our Story</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">Redefining travel and social experiences for the modern explorer.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Born from Wanderlust</h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                VOYA started with a simple observation: the best part of traveling isn't just the places you see, but the people you meet along the way. Traditional travel agencies offered rigid itineraries, while solo travel could sometimes feel lonely. We wanted something in between.
              </p>
              <p>
                Founded in 2020, we launched our first "Stranger Trip"—putting together a group of young, like-minded individuals who had never met, and taking them on an adventure. The result? Lifelong friendships, incredible stories, and a demand for more.
              </p>
              <p>
                Today, VOYA has evolved into a comprehensive lifestyle brand. We don't just organize trips; we provide the vehicles for your personal journeys and curate the nightlife events where you celebrate them.
              </p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?q=80&w=1000&auto=format&fit=crop" alt="Group of friends traveling" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-2xl overflow-hidden border-4 border-background hidden md:block">
              <img src="https://images.unsplash.com/photo-1523480717984-24cba35ae1ef?q=80&w=500&auto=format&fit=crop" alt="Adventure" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Our Values</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Connection First", desc: "We design every experience to foster genuine human connections. Whether it's sharing a tent or sharing a table at a club." },
            { title: "Premium Quality", desc: "From the sheets in our partner hotels to the engines in our rental fleet, we never compromise on quality." },
            { title: "Unapologetic Fun", desc: "We believe in celebrating life. Loud music, long drives, and late nights are part of our DNA." }
          ].map((value, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-card p-8 rounded-2xl border border-border shadow-lg"
            >
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-xl mb-6">0{idx + 1}</div>
              <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
              <p className="text-muted-foreground">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}