import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const stats = [
  { label: 'Happy Travelers', value: 10000, suffix: '+' },
  { label: 'Trips Organized', value: 500, suffix: '+' },
  { label: 'Rentals', value: 1500, suffix: '+' },
  { label: 'Star Rating', value: 4.9, suffix: '' },
  { label: 'Customer Support', value: 24, suffix: '/7' },
];

function Counter({ value, duration = 2 }: { value: number, duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const totalFrames = Math.round(duration * 60);
      let frame = 0;

      const counter = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        // Ease out expo
        const currentCount = Math.round(end * (1 - Math.pow(2, -10 * progress)));
        
        if (value % 1 !== 0) {
           // For floats like 4.9
           setCount(parseFloat((end * (1 - Math.pow(2, -10 * progress))).toFixed(1)));
        } else {
           setCount(currentCount);
        }

        if (frame === totalFrames) {
          clearInterval(counter);
          setCount(value);
        }
      }, 1000 / 60);

      return () => clearInterval(counter);
    }

    return undefined;
  }, [value, duration, isInView]);

  return <span ref={ref}>{value % 1 !== 0 ? count.toFixed(1) : count.toLocaleString()}</span>;
}

export function Stats() {
  return (
    <section className="py-20 bg-primary/5 relative overflow-hidden border-y border-primary/10">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2000&auto=format&fit=crop')] opacity-5 bg-cover bg-center mix-blend-luminosity" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-4"
            >
              <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2 flex items-center justify-center">
                <Counter value={stat.value} />
                <span>{stat.suffix}</span>
              </div>
              <div className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}