import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Building2, Heart, GraduationCap, Plane, Stethoscope, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

const industries = [
  { name: 'Healthcare & Clinics', icon: Stethoscope },
  { name: 'Real Estate', icon: Building2 },
  { name: 'Travel & Tourism', icon: Plane },
  { name: 'E-commerce & Retail', icon: ShoppingBag },
  { name: 'Education', icon: GraduationCap },
  { name: 'Fitness & Gyms', icon: Heart },
];

export default function Solutions() {
  return (
    <>
      <PageHeader 
        title="Industry Solutions" 
        description="We engineer intelligent solutions tailored to the specific challenges of your industry."
      />
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((ind, i) => (
                <motion.div 
                  key={ind.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-8 rounded-2xl group cursor-pointer hover:border-primary/50 transition-colors"
                >
                  <ind.icon className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-heading font-semibold text-white">{ind.name}</h3>
                </motion.div>
              ))}
           </div>
        </div>
      </section>
    </>
  );
}
