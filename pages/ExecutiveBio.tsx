import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Quote, Award, Globe, ShieldCheck, ArrowRight } from 'lucide-react';
import PlaceholderImage from '../components/PlaceholderImage';
import SEO from '../components/SEO';
import { CEO_INFO } from '../constants';

export default function ExecutiveBio() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const milestones = [
    { year: '1998', event: 'Graduated with Honors in Mining Engineering, Imperial College London.' },
    { year: '2005', event: 'Led the record-breaking "Great North" drilling project in the Arctic Circle.' },
    { year: '2012', event: 'Founded Noble Services Inc. with a focus on safety and precision.' },
    { year: '2020', event: 'Received the Global Excellence Award for Sustainable Mining Practices.' }
  ];

  return (
    <div className="bg-[#0a101a] min-h-screen">
      <SEO
        title={`Executive Bio: ${CEO_INFO.name} | Noble Services Inc. | Liberia`}
        description={`Professional profile and career history of ${CEO_INFO.name}, CEO of Noble Services Inc. serving Liberia.`}
        keywords="executive bio, CEO, mining leadership, Noble Tay, Liberia mining"
      />

      {/* Editorial Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden border-b border-white/5">
        {/* Abstract Background Glows */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-gold/5 rounded-full blur-[150px] pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-navy/30 rounded-full blur-[120px] pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <Link to="/" className="inline-flex items-center gap-2 text-white/50 hover:text-brand-gold font-bold text-xs uppercase tracking-widest mb-16 transition-all duration-300 group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Base
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

            {/* Typography & Quote */}
            <div className="lg:col-span-7 space-y-10 order-2 lg:order-1 reveal-up">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-3 bg-white/5 px-5 py-2.5 rounded-full border border-white/10 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/70 font-sans">Leadership Profile</span>
                </div>

                <h1 className="text-6xl md:text-7xl lg:text-8xl font-black font-serif text-white leading-[1.1] tracking-tight">
                  {CEO_INFO.name.split(' ')[0]} <br />
                  <span className="text-brand-gold">{CEO_INFO.name.split(' ')[1]}</span>
                </h1>

                <p className="text-xl md:text-2xl font-sans font-light text-white/50 uppercase tracking-widest pt-2">
                  {CEO_INFO.role}
                </p>
              </div>

              <div className="relative pt-8">
                <Quote className="absolute -top-4 -left-6 text-brand-gold/10 rotate-180" size={100} />
                <div className="relative z-10 pl-8 border-l-2 border-brand-gold/30">
                  <p className="text-2xl md:text-3xl font-serif text-white/90 leading-relaxed italic">
                    "Our success isn't measured by the tons we move, but by the <span className="text-brand-gold">safety of the people</span> who move them and the integrity of the ground we leave behind."
                  </p>
                </div>
              </div>
            </div>

            {/* Portrait Image */}
            <div className="lg:col-span-5 order-1 lg:order-2 reveal-up delay-200">
              <div className="relative rounded-[2rem] overflow-hidden group shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a101a] via-transparent to-transparent opacity-80 z-10 transition-opacity duration-500 group-hover:opacity-40"></div>
                <div className="absolute inset-0 bg-brand-gold/10 mix-blend-overlay z-10"></div>

                {/* Framed Border Effect */}
                <div className="absolute inset-4 border border-white/10 rounded-[1.5rem] z-20 pointer-events-none transition-all duration-500 group-hover:inset-2 group-hover:border-brand-gold/30"></div>

                <PlaceholderImage
                  label={CEO_INFO.portraitPlaceholder}
                  aspect="tall"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[2s] grayscale group-hover:grayscale-0"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Biography Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Main Bio Sections */}
          <div className="lg:col-span-8 space-y-8">

            {/* Professional Journey Hub */}
            <div className="bg-[#0d1522] rounded-[2rem] p-10 md:p-14 border border-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.5)] hover:border-brand-gold/20 transition-all duration-500 group reveal-up">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                  <Globe size={20} />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold font-serif text-white">Professional Journey</h2>
              </div>

              <div className="space-y-6 text-white/60 font-light leading-relaxed text-lg">
                <p>
                  Noble Tay is a distinguished leader in the mining and civil infrastructure sectors with over two and a half decades of field experience. Before founding Noble Services, he spent 15 years in senior operational roles across Sub-Saharan Africa and the Australian Outback, gaining firsthand expertise in extreme environment logistics.
                </p>
                <p>
                  He is widely recognized for his pioneering work in electronic initiation systems and his advocacy for localized engineering training programs. His philosophy centers on technical excellence as a prerequisite for safety—a principle that defines the operational culture of Noble Services Inc.
                </p>
              </div>
            </div>

            {/* Executive Vision Callout */}
            <div className="bg-gradient-to-br from-brand-navy to-[#0d1522] rounded-[2rem] p-10 md:p-14 border border-brand-gold/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)] relative overflow-hidden reveal-up delay-100">
              <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-brand-gold flex items-center justify-center text-brand-navy">
                    <Award size={20} strokeWidth={2.5} />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold font-serif text-white">Executive Vision</h2>
                </div>

                <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed">
                  Under Noble's guidance, Noble Services has expanded its footprint into 15 countries, focusing on high-stakes drilling and blasting operations that require surgical precision. He is currently spearheading the <span className="text-brand-gold font-medium">"Green Blast" initiative</span>, aimed at reducing the carbon footprint of industrial explosives handling worldwide.
                </p>
              </div>
            </div>

          </div>

          {/* Sidebar Modules */}
          <div className="lg:col-span-4 space-y-8">

            {/* Expertise Module */}
            <div className="bg-[#0d1522] rounded-[2rem] p-8 md:p-10 border border-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.5)] hover:border-brand-gold/20 transition-all duration-500 reveal-up delay-200">
              <h3 className="font-bold text-white/40 uppercase tracking-[0.2em] text-xs mb-8">Areas of Expertise</h3>

              <div className="space-y-4">
                {[
                  { icon: Globe, text: 'Global Logistics & Expansion' },
                  { icon: ShieldCheck, text: 'Regulatory Compliance' },
                  { icon: Award, text: 'Blast Optimization Theory' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-white/5 rounded-xl p-4 border border-white/5 hover:bg-white/10 hover:border-brand-gold/30 transition-all duration-300 group">
                    <div className="w-10 h-10 bg-brand-navy flex items-center justify-center rounded-lg text-brand-gold group-hover:scale-110 transition-transform">
                      <item.icon size={18} />
                    </div>
                    <span className="font-medium text-white/80 text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Milestones Timeline */}
            <div className="bg-[#0d1522] rounded-[2rem] p-8 md:p-10 border border-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.5)] hover:border-brand-gold/20 transition-all duration-500 reveal-up delay-300">
              <h3 className="font-bold text-white/40 uppercase tracking-[0.2em] text-xs mb-8">Key Milestones</h3>

              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-brand-gold/50 before:via-brand-gold/20 before:to-transparent">
                {milestones.map((m, idx) => (
                  <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">

                    <div className="flex items-center justify-center w-5 h-5 rounded-full border-4 border-[#0d1522] bg-brand-gold shadow shrink-0 z-10 group-hover:scale-125 transition-transform duration-300"></div>

                    <div className="w-[calc(100%-3rem)] ml-4 p-4 bg-white/5 border border-white/5 rounded-xl hover:border-brand-gold/30 transition-colors duration-300">
                      <span className="block font-bold text-brand-gold text-xs tracking-widest uppercase mb-2">{m.year}</span>
                      <p className="text-sm text-white/60 leading-relaxed font-light">{m.event}</p>
                    </div>

                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 bg-white overflow-hidden mt-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 reveal-up">
          <div className="bg-brand-navy rounded-[3rem] p-12 lg:p-20 text-center shadow-[0_30px_80px_rgba(0,0,0,0.15)] relative overflow-hidden group">

            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay"></div>

            <div className="relative z-20 flex flex-col items-center">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-serif text-white tracking-tight drop-shadow-lg mb-6">
                Partner with a <span className="text-brand-gold italic pr-2">Visionary</span> Team.
              </h2>
              <p className="text-xl md:text-2xl text-white/70 font-light font-sans max-w-2xl leading-relaxed mb-12">
                Noble Tay's leadership is backed by a global network of specialized engineers. Let's discuss how our precision can drive your project's success.
              </p>

              <Link
                to="/contact"
                className="bg-brand-gold text-brand-navy px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-sm hover:bg-white hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(251,191,36,0.3)] transition-all duration-500 inline-flex items-center gap-3 group/btn"
              >
                Initiate Contact Details
                <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform duration-300" />
              </Link>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
