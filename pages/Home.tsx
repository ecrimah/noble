import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Hammer, Pickaxe, Package, GraduationCap, Shield, Target, Award, Users, Star } from 'lucide-react';
import PlaceholderImage from '../components/PlaceholderImage';
import SEO from '../components/SEO';
import { SERVICES, CEO_INFO, TESTIMONIALS, CONSUMABLES } from '../constants';

export default function Home() {
  // Mapping 'Drill' to 'Hammer' because Lucide does not have a 'Drill' icon.
  const IconMap: any = { Drill: Hammer, Pickaxe, Package, GraduationCap, Shield, Target, Award, Users };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Noble Services Inc.",
    "url": "https://nobleservices.com",
    "logo": "https://nobleservices.com/logo.png",
    "description": "Professional drilling, blasting, and mining services globally.",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-555-012-3456",
      "contactType": "customer service"
    }
  };

  return (
    <div className="space-y-24 pb-24">
      <SEO
        title="Professional Drilling, Blasting & Mining Services | Noble Services Inc. | Liberia"
        description="Noble Services Inc. delivers world-class drilling and blasting solutions with a focus on safety, precision, and efficiency in mining and construction in Liberia."
        keywords="drilling, blasting, mining services, explosives management, quarry operations, industrial solutions, Liberia"
        structuredData={organizationSchema}
      />
      {/* Hero Section */}
      <section
        className="relative min-h-[95vh] flex items-center pt-12 pb-24 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/1.jpg')" }}
      >
        <div className="absolute inset-0 bg-brand-navy/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center">
          <div className="space-y-8 max-w-4xl text-center">
            <h1 className="text-5xl md:text-7xl font-bold font-serif text-white leading-tight drop-shadow-lg animate-fade-in-up">
              Precision Engineering for <span className="text-brand-gold">Tough Terrains</span>
            </h1>
            <p className="text-xl font-sans text-brand-white drop-shadow-md leading-relaxed max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Delivering world-class drilling, blasting, and mining solutions with an uncompromising focus on safety, efficiency, and environmental responsibility.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in-up justify-center" style={{ animationDelay: '0.2s' }}>
              <Link
                to="/services"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white/20 hover:border-white/40 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(255,255,255,0.1)] transition-all duration-300 text-center flex items-center justify-center gap-2 shadow-lg"
              >
                Mining <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="bg-brand-navy border-2 border-brand-navy text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-transparent hover:border-brand-gold hover:text-brand-gold hover:-translate-y-1 hover:shadow-lg transition-all duration-300 text-center shadow-lg"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Highlight Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row items-center p-8 lg:p-16 border border-brand-gold/10 hover:shadow-brand-navy/5 transition-all duration-700">
          {/* Decorative Background Element */}
          <div className="absolute -top-24 -right-24 text-[300px] text-brand-gold/5 font-serif leading-none select-none pointer-events-none">
            "
          </div>

          <div className="w-full md:w-5/12 relative z-10">
            <div className="relative group rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] max-w-sm mx-auto md:mx-0">
              <div className="absolute inset-0 bg-brand-navy/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <PlaceholderImage label={CEO_INFO.portraitPlaceholder} aspect="tall" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
            </div>
          </div>

          <div className="w-full md:w-7/12 md:pl-16 mt-12 md:mt-0 relative z-10 space-y-8 text-center md:text-left">
            <div className="space-y-2">
              <h4 className="text-brand-navy uppercase tracking-[0.3em] font-bold text-xs">Leadership</h4>
              <h2 className="text-4xl lg:text-5xl font-bold font-serif text-brand-gold tracking-tight leading-tight">
                Meet Our Chief Executive Officer
              </h2>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-sans font-bold text-brand-navy border-l-4 border-brand-gold pl-4">{CEO_INFO.name}</h3>
              <p className="text-lg text-brand-navy/80 leading-relaxed font-serif italic relative">
                <span className="text-3xl text-brand-gold/40 font-serif absolute -left-6 -top-2">"</span>
                {CEO_INFO.bio}
              </p>
            </div>

            <div className="pt-4 flex justify-center md:justify-start">
              <Link
                to="/executive-bio"
                className="inline-flex items-center gap-3 bg-brand-navy text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-brand-gold hover:text-brand-navy hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                Read Executive Bio <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="relative py-32 bg-[#F9FAFB] isolate overflow-hidden mt-24">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-navy/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-[80px] pointer-events-none translate-y-1/3 -translate-x-1/3"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-brand-gold"></div>
                <h4 className="text-brand-navy uppercase tracking-[0.2em] font-bold text-sm">Capabilities</h4>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-brand-navy tracking-tight leading-tight">
                Core <span className="text-brand-gold italic">Service</span> Areas
              </h2>
            </div>
            <Link
              to="/services"
              className="hidden md:inline-flex items-center gap-3 bg-brand-navy/5 hover:bg-brand-navy hover:text-white px-8 py-4 rounded-full text-brand-navy font-bold uppercase tracking-widest text-sm transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1"
            >
              View All Services <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 6).map((service) => {
              const IconComponent = IconMap[service.icon] || Pickaxe;
              return (
                <div
                  key={service.id}
                  className="group relative bg-white p-10 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(29,45,68,0.08)] hover:-translate-y-2 transition-all duration-500 flex flex-col h-full overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-gold/10 to-transparent rounded-bl-full -mr-16 -mt-16 group-hover:scale-[2.5] transition-transform duration-700 pointer-events-none ease-out"></div>

                  <div className="w-16 h-16 rounded-2xl bg-brand-navy/5 text-brand-navy flex items-center justify-center mb-8 group-hover:bg-brand-navy group-hover:text-white transition-colors duration-500 relative z-10">
                    <IconComponent size={32} strokeWidth={1.5} />
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-brand-navy mb-4 group-hover:text-brand-gold transition-colors duration-300 relative z-10">
                    {service.title}
                  </h3>

                  <p className="text-brand-navy/70 font-sans leading-relaxed mb-8 flex-grow relative z-10">
                    {service.shortDescription}
                  </p>

                  <div className="mt-auto relative z-10 flex justify-end">
                    <Link
                      to={`/services/${service.id}`}
                      className="w-12 h-12 flex items-center justify-center rounded-full bg-brand-navy/5 text-brand-navy hover:bg-brand-gold hover:text-white transition-all duration-300 before:absolute before:inset-0 group/btn"
                    >
                      <ArrowRight size={20} className="transform group-hover/btn:translate-x-1 group-hover/btn:-rotate-45 transition-all duration-300" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center md:hidden">
            <Link
              to="/services"
              className="inline-flex items-center gap-3 bg-brand-navy/5 hover:bg-brand-navy hover:text-white px-8 py-4 rounded-full text-brand-navy font-bold uppercase tracking-widest text-sm transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1"
            >
              View All Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Consumables / Products Showcase */}
      <section className="bg-brand-navy py-24 sm:py-32 relative overflow-hidden">
        {/* Abstract Backgrounds */}
        <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent"></div>
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none translate-x-1/3 translate-y-1/3"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-brand-gold"></div>
                <h4 className="text-brand-gold uppercase tracking-[0.2em] font-bold text-sm">Products</h4>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-white tracking-tight">
                Industrial <span className="text-brand-gold italic">Consumables</span>
              </h2>
            </div>
            <p className="text-white/60 text-lg font-sans max-w-sm pb-2">
              High-grade mining materials and accessories available for global supply.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {CONSUMABLES.map((item, idx) => (
              <div key={idx} className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer shadow-2xl">
                {/* Background Image */}
                <div className="absolute inset-0">
                  <PlaceholderImage label={item.label} aspect="tall" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[1.5s] ease-out" context="consumables" index={idx} />
                </div>

                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/40 to-transparent border border-white/5 opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-brand-navy/40 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-700"></div>

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 text-left">
                    <div className="w-8 h-px bg-brand-gold mb-4 group-hover:w-16 transition-all duration-700"></div>
                    <h4 className="font-serif font-bold text-2xl text-white mb-2 leading-tight">{item.title}</h4>
                    <p className="text-brand-gold text-xs uppercase tracking-[0.2em] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 flex items-center gap-2">
                      View Specs <ArrowRight size={14} />
                    </p>
                  </div>
                </div>

                {/* Frame border */}
                <div className="absolute inset-4 border border-brand-gold/30 rounded-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700 scale-95 group-hover:scale-100 ease-out"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        className="py-32 relative overflow-hidden bg-fixed bg-cover bg-center"
        style={{ backgroundImage: "url('/images/mining_bg.png')" }}
      >
        <div className="absolute inset-0 bg-black/85"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-white uppercase tracking-widest drop-shadow-md">What Our Clients Say</h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto rounded-full mt-6 drop-shadow-lg"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-xl p-10 lg:p-12 rounded-3xl relative border border-white/10 hover:border-brand-gold/40 hover:bg-white/10 hover:shadow-[0_20px_40px_rgb(0,0,0,0.5)] hover:-translate-y-2 transition-all duration-700 group overflow-hidden">
                <div className="absolute top-10 right-10 text-brand-gold/20 text-6xl font-serif select-none pointer-events-none group-hover:text-brand-gold/30 transition-colors duration-500">"</div>
                <div className="flex gap-1.5 mb-8">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="#FBBF24" className="text-brand-gold" strokeWidth={0} />)}
                </div>
                <p className="text-xl md:text-2xl text-white/95 font-serif italic mb-10 leading-relaxed relative z-10 group-hover:text-white transition-colors duration-500">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-6 mt-auto">
                  <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 shadow-lg group-hover:shadow-[0_0_20px_rgba(251,191,36,0.3)] transition-all duration-500 border-2 border-transparent group-hover:border-brand-gold">
                    <PlaceholderImage label={t.placeholder} aspect="square" context="testimonials" index={idx} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 delay-100" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white font-serif text-lg tracking-wide">{t.name}</h4>
                    <p className="text-xs text-brand-gold uppercase tracking-[0.2em] font-bold mt-1 group-hover:tracking-[0.25em] transition-all duration-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call-To-Action Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="mx-4 sm:mx-8 lg:mx-auto max-w-7xl relative">

          <div className="relative bg-brand-navy rounded-[3rem] overflow-hidden py-24 px-8 md:px-16 text-center shadow-[0_20px_60px_rgba(29,45,68,0.4)] group border border-brand-gold/10">

            <div className="relative z-10 space-y-8 max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold font-serif text-white tracking-tight leading-tight group-hover:scale-[1.02] transition-transform duration-700">
                Expert Industrial <br className="hidden md:block" /> <span className="text-brand-gold italic">Solutions</span> on Demand
              </h2>
              <p className="text-xl md:text-2xl text-white/80 font-sans max-w-2xl mx-auto leading-relaxed font-light">
                Whether it is complex blast modeling or large-scale quarry operations, our technical team is ready to deliver results in any environment.
              </p>
              <div className="pt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-3 bg-brand-gold text-brand-navy px-10 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-sm hover:bg-white hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(251,191,36,0.3)] transition-all duration-300"
                >
                  Request Technical Consultation <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

