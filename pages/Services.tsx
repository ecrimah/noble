import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Hammer, Pickaxe, Package, GraduationCap, Shield, Target, Award, Users, ChevronRight } from 'lucide-react';
import { SERVICES } from '../constants';
import SEO from '../components/SEO';
import PlaceholderImage from '../components/PlaceholderImage';

const Services: React.FC = () => {
  const IconMap: any = { Drill: Hammer, Pickaxe, Package, GraduationCap, Shield, Target, Award, Users };

  // To ensure the page starts at top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#0a101a] min-h-screen">
      <SEO
        title="Industrial Mining & Blasting Services"
        description="Explore the full range of specialized services provided by Noble Services Inc., including explosives handling, plant design, and quarry operations."
        keywords="industrial mining services, drilling and blasting contractors, explosives management, mine site development, quarrying equipment Liberia, gold mining consultancy"
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden bg-brand-navy">
        {/* Parallax Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a101a] via-[#0a101a]/60 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-brand-navy/40 mix-blend-multiply z-10"></div>
          <img
            src="/hero10.png"
            alt="Services background"
            className="w-full h-full object-cover fixed top-0 left-0 pointer-events-none opacity-40 mix-blend-luminosity"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full pt-32 pb-20 mt-16 flex flex-col items-center">
          <div className="max-w-4xl space-y-10 flex flex-col items-center">
            <div className="inline-flex items-center space-x-3 bg-brand-gold/10 px-5 py-2.5 rounded-full border border-brand-gold/20 backdrop-blur-md">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white font-sans">Our Expertise</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-serif text-white leading-[1.1] tracking-tight drop-shadow-xl">
              Unrivaled <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-[#e3c15b] to-[#d4af37]">Capabilities</span> <br className="hidden md:block" />
              in Mining.
            </h1>

            <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-light font-sans max-w-3xl drop-shadow-md">
              Noble Services Inc. provides specialized drilling, blasting, explosives management, and industrial solutions in uncompromising compliance with safety standards.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative py-32 overflow-hidden bg-[#0a101a] z-10">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-brand-gold/5 rounded-full blur-[150px] pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute right-0 bottom-0 w-[1000px] h-[1000px] bg-brand-navy/30 rounded-full blur-[150px] pointer-events-none translate-x-1/3 translate-y-1/3"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => {
              const IconComponent = IconMap[service.icon] || Pickaxe;

              const delayClass = `delay-${(index % 3) * 100}`;

              return (
                <div
                  key={service.id}
                  className={`bg-[#0d1522] rounded-[2rem] p-8 lg:p-10 border border-white/5 hover:border-brand-gold/30 shadow-[0_20px_60px_rgba(0,0,0,0.5)] hover:shadow-[0_30px_80px_rgba(251,191,36,0.1)] hover:-translate-y-3 transition-all duration-500 group relative overflow-hidden flex flex-col h-full reveal-up ${delayClass}`}
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-gold/15 transition-colors duration-700"></div>

                  <div className="w-20 h-20 rounded-2xl bg-white/5 text-brand-gold flex items-center justify-center group-hover:bg-brand-gold group-hover:text-brand-navy transition-all duration-700 relative z-10 shadow-sm backdrop-blur-md transform group-hover:scale-110 mb-8 border border-white/10 group-hover:border-transparent">
                    <IconComponent size={36} strokeWidth={1.5} />
                  </div>

                  <h3 className="text-2xl font-bold font-serif text-white mb-4 group-hover:text-brand-gold transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-white/60 text-base leading-relaxed font-light mb-8 flex-grow">
                    {service.shortDescription}
                  </p>

                  <div className="mt-auto pt-4 border-t border-white/10">
                    <Link
                      to={`/services/${service.id}`}
                      className="inline-flex items-center gap-3 text-brand-gold font-bold text-xs uppercase tracking-[0.2em] group/link hover:text-white transition-colors duration-300 w-max"
                    >
                      <span className="relative">
                        Explore Service
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-gold group-hover/link:w-full transition-all duration-300"></span>
                      </span>
                      <ChevronRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="relative py-32 bg-[#0d1522] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a101a] to-transparent z-0 pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 reveal-up">
          <div className="bg-gradient-to-br from-brand-navy via-brand-navy to-[#1a2536] rounded-[3rem] p-12 lg:p-20 text-center shadow-[0_30px_80px_rgba(0,0,0,0.6)] border border-brand-gold/10 relative overflow-hidden group">

            {/* Background Glows */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none group-hover:bg-brand-gold/20 transition-colors duration-1000"></div>

            <div className="relative z-20 space-y-8 flex flex-col items-center">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-serif text-white tracking-tight drop-shadow-lg">
                Require a <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-[#d4af37] italic pr-2">Custom</span> Solution?
              </h2>
              <p className="text-xl md:text-2xl text-white/70 font-light font-sans max-w-2xl leading-relaxed">
                We engineer bespoke industrial strategies for unique operational challenges across all mining sectors globally.
              </p>

              <div className="pt-8">
                <Link
                  to="/contact"
                  className="bg-brand-gold text-brand-navy px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-sm hover:bg-white hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(251,191,36,0.3)] transition-all duration-500 inline-flex items-center gap-3 group/btn"
                >
                  Contact Engineering Team
                  <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform duration-300" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

