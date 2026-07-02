import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const positions = [
  { role: "Senior Frontend Engineer (React/Next.js)", type: "Full-time", location: "Dubai, UAE / Remote" },
  { role: "AI Solutions Architect", type: "Full-time", location: "Remote" },
  { role: "Backend Engineer (Node/Python)", type: "Full-time", location: "Dubai, UAE" }
];

export default function Careers() {
  return (
    <>
      <PageHeader 
        title="Join Rowentrix" 
        description="Build the future of intelligent digital solutions with us."
      />
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
           <h2 className="text-2xl font-heading font-bold mb-8 text-white">Open Positions</h2>
           <div className="space-y-4">
              {positions.map((job, i) => (
                 <motion.div 
                    key={job.role}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 group cursor-pointer hover:border-primary/50 transition-all"
                 >
                    <div>
                       <h3 className="text-xl font-heading font-semibold text-white mb-2">{job.role}</h3>
                       <div className="flex gap-4 text-sm text-text-secondary">
                          <span>{job.type}</span>
                          <span>&bull;</span>
                          <span>{job.location}</span>
                       </div>
                    </div>
                    <button className="flex items-center gap-2 text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                       Apply Now <ArrowRight size={18} />
                    </button>
                 </motion.div>
              ))}
           </div>
        </div>
      </section>
    </>
  );
}
