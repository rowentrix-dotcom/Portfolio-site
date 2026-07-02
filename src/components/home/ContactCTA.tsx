import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2 } from 'lucide-react';

export function ContactCTA() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="py-24 relative bg-background overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Get in Touch</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold mb-6">Let's Build Something<br/><span className="text-gradient">Extraordinary</span></h3>
            <p className="text-text-secondary text-lg mb-8 max-w-md leading-relaxed">
              Ready to transform your business with custom software and AI? Schedule a discovery call with our Founder, Mutahir Shahzad, and our technical experts today.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-primary font-bold">01</div>
                 <div>
                   <h4 className="font-heading font-semibold text-white">Discovery Call</h4>
                   <p className="text-sm text-text-secondary">We discuss your technical requirements.</p>
                 </div>
              </div>
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-primary font-bold">02</div>
                 <div>
                   <h4 className="font-heading font-semibold text-white">Proposal</h4>
                   <p className="text-sm text-text-secondary">Detailed architecture and timeline.</p>
                 </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 md:p-10 rounded-3xl relative"
          >
            {submitted ? (
              <div className="absolute inset-0 bg-card/90 backdrop-blur-md rounded-3xl flex flex-col items-center justify-center text-center p-8 z-20">
                 <CheckCircle2 className="w-16 h-16 text-primary mb-4" />
                 <h4 className="text-2xl font-heading font-bold text-white mb-2">Message Sent</h4>
                 <p className="text-text-secondary">Our team will contact you within 24 hours.</p>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-text-secondary pl-1">Full Name</label>
                  <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-text-secondary pl-1">Company</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all" placeholder="Acme Corp" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-text-secondary pl-1">Email</label>
                  <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all" placeholder="john@example.com" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-text-secondary pl-1">Phone</label>
                  <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all" placeholder="+1 (555) 000-0000" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-text-secondary pl-1">Project Budget</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all appearance-none cursor-pointer">
                  <option value="" className="bg-card text-text-secondary">Select Budget Range</option>
                  <option value="10k-25k" className="bg-card">$10k - $25k</option>
                  <option value="25k-50k" className="bg-card">$25k - $50k</option>
                  <option value="50k-100k" className="bg-card">$50k - $100k</option>
                  <option value="100k+" className="bg-card">$100k+</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-text-secondary pl-1">Project Details</label>
                <textarea required rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none" placeholder="Tell us about your requirements..."></textarea>
              </div>

              <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2 mt-4 shadow-[0_0_20px_rgba(10,132,255,0.2)]">
                Get Free Quote <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
