
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

import { COMPANY_INFO } from '../constants.tsx';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-brand-navy pt-32 pb-8 overflow-hidden">
      {/* Abstract Glows & Accents */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main Footer Enormous Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-12 border-b border-white/10 pb-16">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-white tracking-tight leading-tight mb-8">
              Engineering the <span className="text-brand-gold italic">Future</span> of Industrial Services.
            </h2>
            <p className="text-white/60 text-lg md:text-xl font-sans max-w-xl leading-relaxed">
              World-class drilling, blasting, and mining solutions optimized for safety, efficiency, and scale.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-4 bg-brand-gold text-brand-navy px-10 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-sm hover:bg-white hover:scale-105 hover:shadow-[0_10px_40px_rgba(251,191,36,0.3)] transition-all duration-300 group"
            >
              Start a Project <ArrowRight className="group-hover:-rotate-45 transition-transform duration-300" size={18} />
            </Link>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">

          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-8">
            <Link to="/" className="flex flex-col group inline-block">
              <span className="text-3xl font-serif font-bold text-white tracking-tight leading-none group-hover:text-brand-gold transition-colors duration-500">NOBLE</span>
              <span className="text-xs uppercase tracking-[0.3em] text-white/50 font-bold mt-2 group-hover:text-white/80 transition-colors">Services</span>
            </Link>
            <div className="flex space-x-3">
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:bg-brand-gold hover:text-brand-navy hover:border-brand-gold transition-all duration-300 hover:-translate-y-1">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:bg-brand-gold hover:text-brand-navy hover:border-brand-gold transition-all duration-300 hover:-translate-y-1">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:bg-brand-gold hover:text-brand-navy hover:border-brand-gold transition-all duration-300 hover:-translate-y-1">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] font-bold mb-8 text-brand-gold">Navigation</h4>
            <ul className="space-y-4 text-sm font-medium">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Our Services', path: '/services' },
                { name: 'Projects Gallery', path: '/projects' },
                { name: 'Contact Us', path: '/contact' }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-white hover:translate-x-2 transition-all duration-300 inline-flex items-center gap-3 group"
                  >
                    <span className="w-0 h-px bg-brand-gold transition-all duration-300 group-hover:w-4"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-5">
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] font-bold mb-8 text-brand-gold">Global Headquarters</h4>
            <div className="space-y-6 text-sm">
              <div className="flex items-start space-x-4 group bg-white/5 p-4 rounded-2xl hover:bg-white/10 transition-colors duration-300">
                <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold transition-colors duration-300">
                  <MapPin size={20} className="text-brand-gold group-hover:text-brand-navy transition-colors duration-300" />
                </div>
                <span className="text-white/70 leading-relaxed font-sans mt-0.5">{COMPANY_INFO.address}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start space-x-4 group bg-white/5 p-4 rounded-2xl hover:bg-white/10 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold transition-colors duration-300">
                    <Phone size={20} className="text-brand-gold group-hover:text-brand-navy transition-colors duration-300" />
                  </div>
                  <div className="flex flex-col space-y-1 mt-1 justify-center">
                    {COMPANY_INFO.phones.map((phone, index) => (
                      <span key={index} className="text-white/80 font-bold">{phone}</span>
                    ))}
                  </div>
                </div>

                <div className="flex items-start space-x-4 group bg-white/5 p-4 rounded-2xl hover:bg-white/10 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold transition-colors duration-300">
                    <Mail size={20} className="text-brand-gold group-hover:text-brand-navy transition-colors duration-300" />
                  </div>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-white/80 font-bold hover:text-white transition-colors mt-2.5 truncate w-full">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-white/40 space-y-4 md:space-y-0">
          <p className="font-sans uppercase tracking-widest">&copy; {new Date().getFullYear()} Noble Services. All Rights Reserved.</p>
          <div className="flex space-x-8">
            <Link to="/privacy" className="hover:text-brand-gold transition-colors uppercase tracking-[0.2em]">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-brand-gold transition-colors uppercase tracking-[0.2em]">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
