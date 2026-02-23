import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '../../data/navigation';
import { COMPANY_INFO } from '../../constants.tsx';
import { LOGO_IMAGE } from '../imageMapping.ts';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 border-b ${isScrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-brand-navy/5 py-3'
            : 'bg-white border-brand-gold/10 py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center shrink-0 relative z-50 group">
              <img
                src={LOGO_IMAGE}
                alt="Noble Services Logo"
                className={`w-auto rounded-xl shadow-sm border border-brand-navy/5 transition-all duration-500 bg-white group-hover:shadow-md ${isScrolled ? 'h-10' : 'h-14'
                  }`}
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex flex-1 items-center justify-center space-x-2 lg:space-x-4">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-4 py-2 text-[11px] lg:text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 rounded-full group ${active ? 'text-brand-navy' : 'text-brand-navy/60 hover:text-brand-navy'
                      }`}
                  >
                    <span className="relative z-10">{link.name}</span>
                    {active && (
                      <span className="absolute inset-x-4 -bottom-1 h-[2px] bg-brand-gold rounded-full"></span>
                    )}
                    <span className="absolute inset-0 bg-brand-navy/5 rounded-full scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300"></span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Button */}
            <div className="hidden md:flex items-center shrink-0">
              <Link
                to="/contact"
                className="bg-brand-navy text-white px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-gold hover:text-brand-navy hover:shadow-[0_10px_30px_rgba(251,191,36,0.3)] hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2 group shadow-lg"
              >
                Get Quote <ArrowRight size={14} className="group-hover:translate-x-1 group-hover:-rotate-45 transition-transform duration-300" />
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center relative z-50">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-full transition-colors duration-300 ${isOpen ? 'text-white' : 'text-brand-navy hover:bg-brand-navy/5'
                  }`}
                aria-label="Toggle Navigation"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-brand-navy transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-center px-8 sm:px-12 md:hidden ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
          }`}
      >
        {/* Soft atmospheric background inside mobile menu */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-[100px] pointer-events-none"></div>

        <nav className="flex flex-col space-y-6 relative z-10 w-full max-w-sm mx-auto">
          {NAV_LINKS.map((link, idx) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-3xl font-serif font-bold text-white tracking-wide hover:text-brand-gold transition-colors duration-300 flex items-center group overflow-hidden"
              style={{
                transitionDelay: `${isOpen ? 200 + idx * 100 : 0}ms`,
                transform: isOpen ? 'translateY(0)' : 'translateY(30px)',
                opacity: isOpen ? 1 : 0,
                transitionProperty: 'transform, opacity'
              }}
            >
              <span className="w-0 h-0.5 bg-brand-gold mr-0 group-hover:w-8 group-hover:mr-4 transition-all duration-300 ease-out"></span>
              {link.name}
            </Link>
          ))}
          <div
            className="pt-10 border-t border-white/10 mt-4"
            style={{
              transitionDelay: `${isOpen ? 200 + NAV_LINKS.length * 100 : 0}ms`,
              transform: isOpen ? 'translateY(0)' : 'translateY(30px)',
              opacity: isOpen ? 1 : 0,
              transitionProperty: 'transform, opacity'
            }}
          >
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full flex justify-center items-center gap-3 bg-brand-gold text-brand-navy px-8 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-sm hover:bg-white hover:scale-[1.02] shadow-[0_10px_30px_rgba(251,191,36,0.3)] transition-all duration-300 group"
            >
              Get Quote <ArrowRight size={18} className="group-hover:translate-x-1 group-hover:-rotate-45 transition-transform duration-300" />
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Header;
