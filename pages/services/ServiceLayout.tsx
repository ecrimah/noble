import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ArrowRight, ShieldCheck, Settings } from 'lucide-react';
import PlaceholderImage from '../../components/PlaceholderImage';
import { Service } from '../../data/types.ts';

interface ServiceLayoutProps {
  service: Service;
}

const ServiceLayout: React.FC<ServiceLayoutProps> = ({ service }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [service.id]);

  return (
    <div className="bg-[#0a101a] min-h-screen pb-24">

      {/* Cinematic Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a101a] via-[#0a101a]/80 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-brand-navy/60 mix-blend-multiply z-10"></div>
          <PlaceholderImage
            label={service.heroPlaceholder}
            className="w-full h-full object-cover fixed top-0 left-0 pointer-events-none opacity-40 mix-blend-luminosity grayscale contrast-125"
            context={service.id}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex flex-col items-center text-center mt-12">
          <div className="w-full flex justify-start absolute top-0 left-4 md:left-8">
            <Link to="/services" className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white/50 hover:text-brand-navy hover:bg-brand-gold hover:border-brand-gold transition-all duration-300 group shadow-lg" aria-label="Back to Services">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="max-w-4xl space-y-8 reveal-up flex flex-col items-center mt-16 md:mt-0">
            <div className="inline-flex items-center space-x-3 bg-brand-gold/10 px-6 pt-3 pb-2 rounded-full border border-brand-gold/20 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white font-sans relative bottom-[1px]">Service Profile</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-serif text-white leading-[1.1] tracking-tight drop-shadow-xl pb-2">
              {service.title.split(' ').map((word, i, arr) => (
                <span key={i} className={i === arr.length - 1 ? "text-brand-gold" : "text-white"}>
                  {word}{' '}
                </span>
              ))}
            </h1>

            <p className="text-xl md:text-2xl text-white/80 font-light font-sans leading-relaxed drop-shadow-md max-w-3xl mx-auto">
              {service.fullDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Content Layout */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-20">

        {/* Main Content (Left) */}
        <div className="lg:col-span-8 space-y-16">

          {/* Capabilities Grid */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <Settings className="text-brand-gold" size={28} />
              <h2 className="text-3xl font-bold font-serif text-white">Capabilities & Details</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {service.details.map((detail, idx) => (
                <div key={idx} className="flex items-start gap-4 bg-[#0d1522] p-6 rounded-2xl border border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-brand-gold/30 transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-brand-gold/20 transition-colors">
                    <CheckCircle2 className="text-brand-gold mt-0.5" size={20} />
                  </div>
                  <span className="text-white/80 font-light leading-relaxed pt-1">{detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Safety Emphasis Focus */}
          <div className="bg-[#0d1522] rounded-[2rem] p-10 md:p-12 border border-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.5)] hover:border-white/10 transition-colors relative mt-16 group">
            <ShieldCheck className="absolute top-10 right-10 text-brand-gold/10 group-hover:text-brand-gold/20 transition-colors duration-500" size={120} />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold font-serif text-white mb-6 flex items-center gap-4">
                <ShieldCheck className="text-brand-gold" size={28} /> Safety Priority
              </h2>
              <p className="text-lg text-white/70 font-light leading-relaxed max-w-2xl">{service.safety}</p>
            </div>
          </div>
        </div>

        {/* Sidebar / Context (Right) */}
        <div className="lg:col-span-4 space-y-12">

          {/* Quote CTA Widget */}
          <div className="bg-[#0d1522] rounded-[2rem] p-8 border border-white/5 shadow-[0_30px_60px_rgba(0,0,0,0.5)] relative overflow-hidden group hover:border-white/10 transition-colors">

            <div className="relative z-10">
              <h3 className="text-2xl font-bold font-serif text-white mb-4">Request Technical Info</h3>
              <p className="mb-8 opacity-70 text-white/80 font-light leading-relaxed">Get a specialized quote customized specifically for your terrain, operation constraints, and project requirements.</p>

              <Link to="/contact" className="flex items-center justify-center gap-3 w-full bg-brand-gold text-brand-navy py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(251,191,36,0.3)] transition-all duration-300">
                Request Quote <ArrowRight size={16} />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Bottom CTA Overlay */}
      <section className="relative py-32 bg-white overflow-hidden mt-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 reveal-up">
          <div className="bg-brand-navy rounded-[3rem] p-12 lg:p-20 text-center shadow-[0_30px_80px_rgba(0,0,0,0.15)] relative overflow-hidden group">

            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay"></div>

            <div className="relative z-20 flex flex-col items-center">
              <h2 className="text-4xl md:text-5xl lg:text-5xl font-black font-serif text-white tracking-tight drop-shadow-lg mb-6">
                Let's architect your <span className="text-brand-gold italic pr-2">solution</span>.
              </h2>
              <p className="text-xl md:text-2xl text-white/70 font-light font-sans max-w-2xl leading-relaxed mb-12">
                Our operations teams are standing by to tackle your most complex mining challenges.
              </p>

              <Link
                to="/contact"
                className="bg-brand-gold text-brand-navy px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-sm hover:bg-white hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(251,191,36,0.3)] transition-all duration-500 inline-flex items-center gap-3 group/btn"
              >
                Initiate Operation
                <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform duration-300" />
              </Link>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default ServiceLayout;
