import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { motion } from 'motion/react';

const posts = [
  { title: "The Future of AI Agents in Customer Support", category: "AI & Automation", date: "Oct 12, 2023" },
  { title: "Building Scalable Enterprise ERPs with React and Node", category: "Software Engineering", date: "Sep 28, 2023" },
  { title: "Why Next.js is the Standard for Modern Web Applications", category: "Web Development", date: "Sep 15, 2023" }
];

export default function Blog() {
  return (
    <>
      <PageHeader 
        title="Insights & Engineering" 
        description="Thoughts, architectural patterns, and industry insights from the Rowentrix technical team."
      />
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {posts.map((post, i) => (
                 <motion.div 
                    key={post.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
                 >
                    <div className="aspect-video bg-white/5 relative overflow-hidden">
                       <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <div className="p-6">
                       <div className="flex justify-between items-center mb-4">
                         <span className="text-xs font-semibold text-primary uppercase">{post.category}</span>
                         <span className="text-xs text-text-secondary">{post.date}</span>
                       </div>
                       <h3 className="text-xl font-heading font-semibold text-white group-hover:text-primary transition-colors">{post.title}</h3>
                    </div>
                 </motion.div>
              ))}
           </div>
        </div>
      </section>
    </>
  );
}
