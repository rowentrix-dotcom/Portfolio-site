import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Luxe Real Estate CRM',
    category: 'Concept Project • Web Application',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800',
    description: 'A premium CRM designed for high-end real estate agencies with AI property matching and predictive analytics.'
  },
  {
    title: 'Dental AI Assistant',
    category: 'Concept Project • AI Agent',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800',
    description: '24/7 AI voice receptionist capable of booking appointments, qualifying leads, and answering clinic FAQs.'
  },
  {
    title: 'BiteFlow Restaurant POS',
    category: 'Concept Project • Mobile App',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800',
    description: 'Cloud-based POS and digital ordering platform with integrated kitchen displays and inventory automation.'
  },
  {
    title: 'Construct Pro ERP',
    category: 'Concept Project • Enterprise Software',
    image: 'https://images.unsplash.com/photo-1541888086925-ebbc14407b8a?auto=format&fit=crop&q=80&w=800',
    description: 'Comprehensive ERP for construction management, tracking materials, workforce, and project timelines in real-time.'
  }
];

export function Portfolio() {
  return (
    <section className="py-24 relative bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Featured Work</h2>
            <h3 className="text-3xl md:text-5xl font-heading font-bold">Concept Projects & Demos</h3>
          </div>
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-primary font-medium hover:text-white transition-colors">
            View All Projects <ArrowUpRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6">
                <div className="absolute inset-0 bg-card/20 z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/40 to-transparent z-20"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-8 z-30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-primary font-medium text-sm mb-2">{project.category}</p>
                      <h4 className="text-2xl font-heading font-bold text-white">{project.title}</h4>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
                      <ArrowUpRight className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
