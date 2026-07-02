import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Code2, Bot, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-background overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary opacity-10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-accent opacity-10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)', 
          backgroundSize: '40px 40px',
          opacity: 0.5
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-accent"></span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-accent">AI-First Digital Transformation</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-heading font-extrabold tracking-tight mb-6 max-w-5xl mx-auto"
        >
          Engineering <span className="text-gradient">Intelligent</span> <br className="hidden md:block" />Digital Solutions
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          We scale businesses with enterprise-grade AI agents, custom software architectures, and automated ecosystems that drive exponential growth.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/portfolio" className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-slate-200 transition-colors text-center">
            View Portfolio
          </Link>
          <Link to="/services" className="w-full sm:w-auto px-8 py-4 bg-slate-800/50 border border-white/10 text-white font-bold rounded-lg hover:bg-slate-800 transition-colors text-center">
            Our Services
          </Link>
        </motion.div>

        {/* Floating Abstract Tech Elements */}
        <div className="mt-20 relative h-[40vh] min-h-[300px] w-full max-w-4xl mx-auto hidden md:block perspective-1000">
           <motion.div 
             initial={{ opacity: 0, rotateX: 20, y: 40 }}
             animate={{ opacity: 1, rotateX: 0, y: 0 }}
             transition={{ duration: 1, delay: 0.4 }}
             className="absolute inset-0 glass-card rounded-2xl border border-white/10 p-2 overflow-hidden shadow-2xl"
           >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
              {/* Mock Dashboard UI */}
              <div className="w-full h-full bg-[#0a0f1c] rounded-xl flex flex-col overflow-hidden border border-white/5">
                <div className="h-10 border-b border-white/5 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="flex-1 flex p-6 gap-6">
                  <div className="w-1/4 flex flex-col gap-4">
                    <div className="h-8 bg-white/5 rounded-md w-full"></div>
                    <div className="h-8 bg-white/5 rounded-md w-3/4"></div>
                    <div className="h-8 bg-white/5 rounded-md w-5/6"></div>
                    <div className="mt-auto h-24 bg-primary/20 rounded-xl border border-primary/30 flex items-center justify-center">
                       <Bot className="text-primary w-8 h-8" />
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col gap-4">
                    <div className="flex gap-4">
                       <div className="h-24 bg-white/5 rounded-xl flex-1 border border-white/5 relative overflow-hidden">
                         <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary/20 to-transparent"></div>
                       </div>
                       <div className="h-24 bg-white/5 rounded-xl flex-1 border border-white/5"></div>
                       <div className="h-24 bg-white/5 rounded-xl flex-1 border border-white/5"></div>
                    </div>
                    <div className="flex-1 bg-white/5 rounded-xl border border-white/5 p-4 flex flex-col gap-3">
                       <div className="h-4 bg-white/10 rounded w-1/4"></div>
                       <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:2rem_2rem]">
                         <svg className="w-full h-full text-primary opacity-50" viewBox="0 0 100 100" preserveAspectRatio="none">
                           <path d="M0,100 C20,80 40,90 60,40 C80,-10 100,50 100,50" fill="none" stroke="currentColor" strokeWidth="2" />
                         </svg>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
           </motion.div>
           
           {/* Floating badges */}
           <motion.div 
             animate={{ y: [-10, 10, -10] }}
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             className="absolute -left-12 top-1/4 glass-card px-4 py-3 rounded-xl flex items-center gap-3 border-white/10"
           >
             <Code2 className="text-accent" size={20} />
             <span className="text-sm font-medium">Clean Code</span>
           </motion.div>

           <motion.div 
             animate={{ y: [10, -10, 10] }}
             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
             className="absolute -right-8 top-1/3 glass-card px-4 py-3 rounded-xl flex items-center gap-3 border-white/10"
           >
             <Bot className="text-primary" size={20} />
             <span className="text-sm font-medium">AI Powered</span>
           </motion.div>
        </div>
      </div>
    </section>
  );
}
