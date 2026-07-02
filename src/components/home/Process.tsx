import React from 'react';
import { motion } from 'motion/react';
import { Search, PenTool, Code2, Rocket } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Discovery & Planning',
    description: 'We analyze your business needs, technical requirements, and define a clear roadmap for success.',
  },
  {
    icon: PenTool,
    title: 'UI/UX Design',
    description: 'Our design team creates intuitive, premium interfaces focused on conversion and user engagement.',
  },
  {
    icon: Code2,
    title: 'Development & AI Integration',
    description: 'We build scalable, secure applications and seamlessly integrate custom AI agents or automation workflows.',
  },
  {
    icon: Rocket,
    title: 'Testing & Launch',
    description: 'Rigorous QA testing ensures a flawless product before a smooth deployment to production.',
  }
];

export function Process() {
  return (
    <section className="py-24 relative bg-[#0F172A]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Our Process</h2>
          <h3 className="text-3xl md:text-5xl font-heading font-bold">How We Build Excellence</h3>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-primary/10 via-primary/50 to-primary/10 -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 rounded-2xl glass-card flex items-center justify-center mb-6 border border-white/10 group-hover:border-primary/50 transition-colors shadow-lg relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <step.icon className="w-8 h-8 text-white relative z-10" />
                  
                  {/* Step Number Badge */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-white font-bold flex items-center justify-center text-sm shadow-lg">
                    {index + 1}
                  </div>
                </div>
                
                <h4 className="text-xl font-heading font-semibold text-white mb-3">{step.title}</h4>
                <p className="text-text-secondary leading-relaxed text-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
