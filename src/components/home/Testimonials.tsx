import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Rowentrix completely transformed our operations. The custom CRM and AI automation workflows they built saved us hundreds of hours a month.",
    author: "Sarah Jenkins",
    role: "Operations Director, Luxe Real Estate",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "The AI customer support agent they integrated into our dental clinic's website has increased our booking rate by 40%. Exceptionally professional team.",
    author: "Dr. Michael Chen",
    role: "Founder, Smilecare Clinics",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "We needed a robust enterprise ERP for our construction sites. Rowentrix delivered a scalable, high-performance solution ahead of schedule.",
    author: "David Al Fayed",
    role: "CEO, BuildCorp Middle East",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 relative bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Client Success</h2>
          <h3 className="text-3xl md:text-5xl font-heading font-bold">Trusted by Global Enterprises</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-8 rounded-2xl relative"
            >
              <Quote className="text-primary/20 w-12 h-12 absolute top-6 right-6" />
              <p className="text-text-secondary leading-relaxed mb-8 relative z-10">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-auto">
                <img src={t.image} alt={t.author} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-heading font-semibold text-white text-sm">{t.author}</h4>
                  <p className="text-text-secondary text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
