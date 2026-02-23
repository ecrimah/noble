import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Target, Award, Users, ChevronRight } from 'lucide-react';
import PlaceholderImage from '../components/PlaceholderImage';
import SEO from '../components/SEO';
import { COMPANY_INFO, CEO_INFO, VALUE_BLOCKS, TEAM } from '../constants';

const About: React.FC = () => {
  const IconMap: any = { Shield, Target, Award, Users };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": COMPANY_INFO.name,
    "url": "https://nobleservices.com",
    "description": COMPANY_INFO.tagline,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": COMPANY_INFO.address
    },
    "email": COMPANY_INFO.email,
    "telephone": COMPANY_INFO.phones[0]
  };

  return (
    <div className="space-y-32 pb-32 bg-brand-white relative overflow-hidden">
      <SEO
        title="About Us | Noble Services Inc. | Liberia"
        description={`Learn about ${COMPANY_INFO.name} - ${COMPANY_INFO.tagline}. Our mission, values, and expert team serving Liberia.`}
        keywords="mining company, drilling services, blasting experts, mining professionals, Liberia mining"
        structuredData={organizationSchema}
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden bg-brand-navy">
        {/* Parallax Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1522] via-[#0d1522]/60 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-brand-navy/30 mix-blend-multiply z-10"></div>
          <img
            src="/mining_explosives_hero.png"
            alt="Mining operation with explosives"
            className="w-full h-full object-cover fixed top-0 left-0 pointer-events-none opacity-40 mix-blend-luminosity"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full pt-32 pb-20 mt-16 flex flex-col items-center">
          <div className="max-w-4xl space-y-10 flex flex-col items-center">
            <div className="inline-flex items-center space-x-3 bg-brand-gold/10 px-5 py-2.5 rounded-full border border-brand-gold/20 backdrop-blur-md">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white font-sans">Our Story</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-serif text-white leading-[1.1] tracking-tight">
              Forging <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-[#e3c15b] to-[#d4af37]">Excellence</span> <br className="hidden md:block" />
              in Mining.
            </h1>

            <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-light font-sans max-w-3xl">
              {COMPANY_INFO.tagline}
            </p>

            <div className="pt-8 flex flex-wrap justify-center gap-10 md:gap-16 border-t border-white/10 mt-12! pt-12 w-full">
              <div className="flex flex-col items-center gap-1">
                <h4 className="text-brand-gold uppercase tracking-[0.2em] font-bold text-xs mb-1 font-sans">Established</h4>
                <p className="text-4xl font-black font-serif text-white">Global</p>
                <p className="text-sm font-medium text-white/50 font-sans">Presence</p>
              </div>
              <div className="w-px bg-white/10 hidden md:block"></div>
              <div className="flex flex-col items-center gap-1">
                <h4 className="text-brand-gold uppercase tracking-[0.2em] font-bold text-xs mb-1 font-sans">Reliability</h4>
                <p className="text-4xl font-black font-serif text-white">100%</p>
                <p className="text-sm font-medium text-white/50 font-sans">Guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Mission & Vision */}
      <section className="py-24 bg-white text-brand-navy relative overflow-hidden my-32">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-brand-gold/10 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold font-serif text-brand-gold uppercase tracking-widest mb-6">Our Mission</h2>
                <div className="w-16 h-1 bg-brand-navy/20 rounded-full mb-8"></div>
                <p className="text-xl text-brand-navy/90 leading-relaxed font-light">
                  Noble Services Inc. is dedicated to delivering world-class drilling, blasting, and mining solutions
                  with an uncompromising focus on safety, precision, and environmental responsibility.
                </p>
                <p className="text-lg text-brand-navy/70 leading-relaxed mt-6">
                  Based in Monrovia, Liberia, we operate globally, bringing technical expertise and operational excellence to
                  every project. Our commitment extends beyond project delivery—we invest in local talent development, sustainable
                  practices, and long-term partnerships that drive industry advancement.
                </p>
              </div>

              <div className="pt-8 border-t border-brand-navy/10">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold shrink-0 bg-white shadow-sm">
                    <Target size={28} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold uppercase tracking-widest text-brand-gold/90">The Vision</h3>
                    <p className="text-sm text-brand-navy/60 mt-2 leading-relaxed">To be the undisputed leader in transformative mining solutions across Africa and beyond.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-full min-h-[500px] rounded-3xl overflow-hidden shadow-2xl group border border-brand-navy/5">
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent z-10 opacity-60"></div>
              <img
                src="/pre.jpeg"
                alt="Noble Services Mission"
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[1.5s]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Bento Grid with Parallax */}
      <section className="relative py-32 overflow-hidden my-32">
        {/* Parallax Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#0d1522]/90 z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1522] via-transparent to-[#0d1522] z-10"></div>
          <PlaceholderImage
            label="Mining abstract textures and earth rocks"
            className="w-full h-full object-cover fixed top-0 left-0 pointer-events-none opacity-30 mix-blend-luminosity"
            aspect="video"
            context="about-values"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24 space-y-6 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-serif text-brand-gold uppercase tracking-widest drop-shadow-xl">Our Core Values</h2>
            <div className="w-16 h-1 bg-white/20 mx-auto rounded-full"></div>
            <p className="text-white/70 text-xl font-light font-serif italic">The foundational pillars that guide every decision and operation at Noble Services.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[340px]">
            {VALUE_BLOCKS.map((block, idx) => {
              const IconComponent = IconMap[block.icon] || Shield;
              return (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 lg:p-10 border border-white/10 hover:border-brand-gold/30 shadow-[0_10px_40px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_50px_rgba(251,191,36,0.1)] hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden flex flex-col justify-between col-span-1"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white/10 text-brand-gold flex items-center justify-center group-hover:bg-brand-gold group-hover:text-brand-navy transition-all duration-500 relative z-10 shadow-sm backdrop-blur-md transform group-hover:scale-110">
                    <IconComponent size={28} strokeWidth={1.5} />
                  </div>

                  <div className="relative z-10 mt-8">
                    <h3 className="text-2xl font-bold font-serif text-white mb-4 group-hover:text-brand-gold transition-colors duration-300">{block.title}</h3>
                    <p className="text-white/60 text-base leading-relaxed font-light">{block.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="relative py-32 overflow-hidden my-24">
        {/* Subtle light mode background accents */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute right-0 bottom-0 w-[800px] h-[800px] bg-brand-navy/5 rounded-full blur-[120px] pointer-events-none translate-x-1/3 translate-y-1/3"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20 space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-serif text-brand-navy uppercase tracking-widest drop-shadow-sm">Executive Leadership</h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto rounded-full"></div>
          </div>

          <div className="relative rounded-[2.5rem] overflow-hidden bg-[#0d1522] shadow-[0_30px_80px_rgba(29,45,68,0.3)] group">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative overflow-hidden min-h-[500px]">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1522] via-[#0d1522]/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#0d1522]/50 lg:to-[#0d1522] z-10"></div>
                <PlaceholderImage
                  label={CEO_INFO.portraitPlaceholder}
                  aspect="tall"
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[2s] filter contrast-125 saturate-50 group-hover:saturate-100"
                />
              </div>

              <div className="lg:col-span-7 p-10 lg:p-24 flex flex-col justify-center relative z-20">
                <div className="space-y-10">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-4 text-brand-gold/70 uppercase tracking-[0.4em] font-bold text-xs bg-brand-gold/5 px-4 py-2 rounded-full border border-brand-gold/10">
                      <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
                      Chief Executive Officer
                    </div>
                    <h3 className="text-5xl lg:text-7xl font-black font-serif text-white tracking-tight leading-none group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-brand-gold/50 transition-colors duration-700">{CEO_INFO.name}</h3>
                  </div>

                  <blockquote className="text-xl md:text-2xl text-white/70 leading-relaxed font-light font-serif italic border-l-2 border-brand-gold/30 pl-8 py-2 relative">
                    {CEO_INFO.bio}
                  </blockquote>

                  <div className="pt-8 flex items-center gap-6">
                    <Link
                      to="/executive-bio"
                      className="inline-flex items-center gap-3 bg-brand-gold text-brand-navy px-10 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-brand-navy hover:shadow-[0_15px_40px_rgba(251,191,36,0.3)] hover:-translate-y-1 transition-all duration-300 group/btn"
                    >
                      Read Full Biography <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                    <div className="hidden sm:flex items-center gap-3">
                      <div className="h-px bg-white/20 w-16"></div>
                      <span className="text-white/40 text-xs font-bold tracking-[0.2em] uppercase">25+ Yrs Exp</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-brand-gold uppercase tracking-widest">Operations Team</h2>
          <div className="w-16 h-1 bg-brand-navy mx-auto rounded-full"></div>
          <p className="text-xl text-brand-navy/70 font-light max-w-2xl mx-auto">The dedicated professionals driving execution and excellence on the ground.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM.map((member, idx) => (
            <div key={member.id} className="group relative rounded-3xl overflow-hidden bg-brand-navy shadow-lg hover:shadow-[0_20px_40px_rgba(29,45,68,0.2)] transition-all duration-500 border border-brand-navy/5">
              <div className="aspect-[3/4] overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/40 to-transparent z-10 opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
                <PlaceholderImage
                  label={member.placeholder}
                  aspect="tall"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[1.5s] filter grayscale group-hover:grayscale-0"
                  context="team"
                  index={idx}
                />
              </div>
              <div className="absolute bottom-0 left-0 w-full p-8 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="w-8 h-1 bg-brand-gold mb-4 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 delay-100"></div>
                <p className="text-lg text-white uppercase tracking-widest font-bold group-hover:text-brand-gold transition-colors">{member.role}</p>
                <p className="text-xs text-white/60 uppercase tracking-[0.2em] mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">View Profile</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Premium CTA Section */}
      <section className="mx-4 md:mx-auto max-w-5xl bg-[#0d1522] rounded-3xl overflow-hidden py-24 px-8 text-center text-brand-white shadow-[0_30px_60px_rgba(29,45,68,0.4)] relative border border-white/5 my-24 group">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-gold/10 via-[#0d1522]/0 to:transparent pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-1000"></div>
        <div className="relative z-10 space-y-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-white tracking-tight group-hover:scale-[1.02] transition-transform duration-700">Ready to Accelerate?</h2>
          <p className="text-xl md:text-2xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed">
            Contact our executive team to discuss how we can support and scale your next mining operation.
          </p>
          <div className="pt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-brand-gold text-brand-navy px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-brand-navy hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(251,191,36,0.3)] transition-all duration-300 group/btn"
            >
              Get in Touch <ArrowRight size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-rotate-45 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
