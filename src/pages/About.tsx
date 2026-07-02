import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { TechStack } from '@/components/home/TechStack';
import { Process } from '@/components/home/Process';

export default function About() {
  return (
    <>
      <PageHeader 
        title="About Rowentrix" 
        description="We are a premium software house specializing in AI and digital transformation, engineering the future for global enterprises."
      />
      
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/3 relative">
               <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl transform translate-x-4 translate-y-4"></div>
               <div className="relative aspect-[4/5] bg-[#0F172A]/80 border border-white/10 rounded-2xl overflow-hidden flex items-end shadow-2xl">
                  {/* Founder photo placeholder, using glass-card style to look premium even if empty */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10"></div>
                  <div className="relative z-20 p-8 w-full">
                     <h3 className="text-2xl font-heading font-bold text-white mb-1">Mutahir Shahzad</h3>
                     <p className="text-primary font-medium">Founder & CEO</p>
                  </div>
               </div>
            </div>
            <div className="w-full lg:w-2/3">
               <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Leadership</h2>
               <h3 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-white">Engineering the Future of Digital Business</h3>
               <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
                 <p>
                   Mutahir Shahzad is the Founder & CEO of Rowentrix Technologies, leading the company in delivering custom software, AI agents, business automation, web applications, mobile apps, and digital transformation solutions.
                 </p>
                 <p>
                   His vision is to help businesses scale through modern technology, intelligent automation, and innovative software solutions while maintaining a strong focus on quality, reliability, and long-term client partnerships.
                 </p>
                 <p>
                   Under his leadership, Rowentrix Technologies operates as a global software company, serving enterprise clients across Dubai, Saudi Arabia, Europe, the UK, and the USA with production-quality code and exceptional UI/UX.
                 </p>
               </div>
            </div>
          </div>
        </div>
      </section>

      <Process />
      <TechStack />
    </>
  );
}
