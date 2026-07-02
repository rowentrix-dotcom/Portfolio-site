import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-background pt-24 pb-12 border-t border-white/5 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-full max-w-2xl h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <img src="/logo.png" alt="Rowentrix Logo" className="h-10 w-auto object-contain" referrerPolicy="no-referrer" />
            </Link>
            <p className="text-text-secondary mb-8 max-w-sm">
              Engineering Intelligent Digital Solutions. We help businesses transform, automate, and scale with the power of AI and custom software.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-text-secondary hover:text-primary transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-text-secondary hover:text-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-text-secondary hover:text-primary transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-heading font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-text-secondary hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/portfolio" className="text-text-secondary hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link to="/case-studies" className="text-text-secondary hover:text-primary transition-colors">Case Studies</Link></li>
              <li><Link to="/careers" className="text-text-secondary hover:text-primary transition-colors">Careers</Link></li>
              <li><Link to="/blog" className="text-text-secondary hover:text-primary transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-heading font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-text-secondary hover:text-primary transition-colors">Custom Software</Link></li>
              <li><Link to="/services" className="text-text-secondary hover:text-primary transition-colors">AI Agents & Chatbots</Link></li>
              <li><Link to="/services" className="text-text-secondary hover:text-primary transition-colors">AI Automation</Link></li>
              <li><Link to="/services" className="text-text-secondary hover:text-primary transition-colors">Web Development</Link></li>
              <li><Link to="/services" className="text-text-secondary hover:text-primary transition-colors">Mobile Apps</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-heading font-semibold text-white mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-text-secondary">
                <MapPin size={20} className="text-primary shrink-0 mt-0.5" />
                <span>Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-3 text-text-secondary">
                <Phone size={20} className="text-primary shrink-0" />
                <a href="tel:+923221627471" className="hover:text-primary transition-colors">+92322 1627471</a>
              </li>
              <li className="flex items-center gap-3 text-text-secondary">
                <Mail size={20} className="text-primary shrink-0" />
                <a href="mailto:rowentrix@gmail.com" className="hover:text-primary transition-colors">rowentrix@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-secondary text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Rowentrix Technologies. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="/privacy-policy" className="text-text-secondary hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-text-secondary hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
