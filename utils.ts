import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/10 z-0" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504280741561-1fc45bba20b4?q=80&w=2000&auto=format&fit=crop')] opacity-10 bg-cover bg-center z-0 mix-blend-luminosity" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-background/80 backdrop-blur-xl border border-primary/20 rounded-3xl p-8 md:p-12 text-center shadow-2xl"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Join the Club</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Subscribe to our newsletter to get early access to exclusive trips, invite-only parties, and special rental discounts.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-card border border-border rounded-full px-6 py-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-foreground"
              required
            />
            <button 
              type="submit" 
              disabled={status === 'loading' || status === 'success'}
              className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-80"
            >
              {status === 'idle' && <>Subscribe <Send size={18} /></>}
              {status === 'loading' && 'Sending...'}
              {status === 'success' && 'Subscribed!'}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}