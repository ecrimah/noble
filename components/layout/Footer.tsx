import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../../constants';
import { LOGO_IMAGE } from '../imageMapping';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#0d1522] pt-12 pb-8 overflow-hidden border-t border-brand-gold/10">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-8 border-b border-white/5 pb-8">

          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-8 pr-8">
            <Link to="/" className="inline-block group">
              <img
                src={LOGO_IMAGE}
                alt="Noble Services Logo"
                className="h-16 w-auto rounded-xl shadow-lg ring-1 ring-white/10 group-hover:ring-brand-gold/50 transition-all duration-500 bg-white"
              />
            </Link>
            <p className="text-white/60 text-base font-sans max-w-sm leading-relaxed">
              {COMPANY_INFO.tagline} Professional drilling, blasting, and mining solutions optimized for safety and scale.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:bg-brand-gold hover:text-brand-navy hover:border-brand-gold transition-all duration-300 hover:-translate-y-1">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:bg-brand-gold hover:text-brand-navy hover:border-brand-gold transition-all duration-300 hover:-translate-y-1">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:bg-brand-gold hover:text-brand-navy hover:border-brand-gold transition-all duration-300 hover:-translate-y-1">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] font-bold mb-8 text-brand-gold">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Our Services', path: '/services' },
                { name: 'Client Reviews', path: '/' },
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

          {/* Headquarters */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] font-bold mb-8 text-brand-gold">Headquarters</h4>
            <div className="space-y-6 text-sm">
              <div className="flex items-start space-x-4">
                <MapPin size={18} className="text-brand-gold shrink-0 mt-0.5" />
                <span className="text-white/60 leading-relaxed font-sans">
                  9th Street Sinkor Coleman Avenue<br />
                  P.O.Box 1714 Monrovia, 100 Liberia
                </span>
              </div>

              <div className="flex items-start space-x-4">
                <Phone size={18} className="text-brand-gold shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-2">
                  {COMPANY_INFO.phones.map((phone, index) => (
                    <span key={index} className="text-white/60 hover:text-white transition-colors cursor-pointer">{phone}</span>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Mail size={18} className="text-brand-gold shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-white/60 hover:text-brand-gold transition-colors truncate">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-white/40 space-y-4 md:space-y-0">
          <p className="font-sans uppercase tracking-widest text-center md:text-left">
            &copy; {new Date().getFullYear()} Noble Services. All Rights Reserved. {COMPANY_INFO.copyright}
          </p>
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