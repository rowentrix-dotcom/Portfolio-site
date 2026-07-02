import React from 'react';
import { motion } from 'motion/react';

const technologies = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'FastAPI',
  'PostgreSQL', 'MongoDB', 'Supabase', 'AWS', 'Google Cloud',
  'OpenAI', 'LangChain', 'n8n', 'Flutter', 'Tailwind CSS'
];

export function TechStack() {
  return (
    <section className="py-20 border-y border-white/5 bg-[#0F172A]/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow opacity-30"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center mb-12">
         <h3 className="text-xl md:text-2xl font-heading font-medium text-white">Powered by Modern Technologies</h3>
      </div>

      <div className="w-full relative overflow-hidden flex">
        {/* Fading Edges */}
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10"></div>
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10"></div>

        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          className="flex whitespace-nowrap gap-8 py-4 items-center"
        >
          {/* Double array for seamless loop */}
          {[...technologies, ...technologies].map((tech, index) => (
            <div 
              key={`${tech}-${index}`}
              className="px-6 py-3 rounded-full glass-card border-white/10 text-text-secondary text-sm font-medium hover:text-white hover:border-primary/50 transition-colors cursor-default"
            >
              {tech}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
