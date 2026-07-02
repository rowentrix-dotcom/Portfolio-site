import React from 'react';
import { motion } from 'motion/react';
import { Code, Bot, Zap, Globe, Smartphone, Palette, Cloud } from 'lucide-react';
import { cn } from '@/lib/utils';

const services = [
  {
    icon: Code,
    title: 'Custom Software & SaaS',
    description: 'Enterprise ERP, CRM, SaaS platforms, and internal tools engineered for scale and performance.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10'
  },
  {
    icon: Bot,
    title: 'AI Agents',
    description: 'Custom AI employees for support, sales, and lead qualification.',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10'
  },
  {
    icon: Zap,
    title: 'AI Automation',
    description: 'Streamline workflows with API integrations, n8n, Make, and Zapier.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10'
  },
  {
    icon: Globe,
    title: 'Web Development',
    description: 'High-converting business websites, landing pages, and booking systems.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10'
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native and cross-platform apps for iOS and Android using Flutter & React Native.',
    color: 'text-green-400',
    bg: 'bg-green-400/10'
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure, secure hosting, and AWS/Azure deployment.',
    color: 'text-orange-400',
    bg: 'bg-orange-400/10'
  }
];

export function Services() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#0F172A]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-heading font-bold mb-6">Comprehensive Digital Solutions</h3>
          <p className="text-text-secondary text-lg">
            From intelligent AI agents to robust enterprise software, we deliver cutting-edge technology that drives business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center mb-6", service.bg)}>
                <service.icon className={cn("w-7 h-7", service.color)} />
              </div>
              
              <h4 className="text-xl font-heading font-semibold mb-3 text-white group-hover:text-primary transition-colors">
                {service.title}
              </h4>
              <p className="text-text-secondary leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
