import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Globe2, MapPin } from 'lucide-react';
import PlaceholderImage from '../components/PlaceholderImage';
import SEO from '../components/SEO';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  // Ensure the page starts at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": PROJECTS.map((project, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": project.title,
      "description": project.category
    }))
  };

  return (
    <div className="bg-[#0a101a] min-h-screen">
      <SEO
        title="Our Projects | Noble Services Inc. | Liberia"
        description="Explore our portfolio of successful drilling, blasting, and mining projects across various industries and locations in Liberia."
        keywords="mining projects, drilling projects, blasting operations, completed projects, mining portfolio, Liberia"
        structuredData={projectSchema}
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden bg-brand-navy">
        {/* Parallax Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a101a] via-[#0a101a]/60 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-brand-navy/60 mix-blend-multiply z-10"></div>
          <img
            src="/hero11.jpeg"
            alt="Noble Services Projects"
            className="w-full h-full object-cover fixed top-0 left-0 pointer-events-none opacity-40 mix-blend-luminosity"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full pt-32 pb-20 mt-16 flex flex-col items-center">
          <div className="max-w-4xl space-y-10 flex flex-col items-center">
            <div className="inline-flex items-center space-x-3 bg-brand-gold/10 px-6 pt-3 pb-2 rounded-full border border-brand-gold/20 backdrop-blur-md">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white font-sans flex items-center gap-2 relative bottom-[1px]">
                <Globe2 size={14} className="text-brand-gold animate-spin-slow" />
                Global Portfolio
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-serif text-white leading-[1.1] tracking-tight drop-shadow-xl pb-4">
              Defining <br className="hidden md:block" />
              <span className="text-brand-gold">Landmarks</span> <br className="hidden md:block" />
              Worldwide.
            </h1>

            <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-light font-sans max-w-3xl drop-shadow-md">
              A curated showcase of our successful drilling, blasting, and mining operations engineered across diverse industries and extreme terrains.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="relative py-32 overflow-hidden bg-[#0a101a] z-10">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-brand-navy/10 rounded-full blur-[150px] pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute right-0 bottom-0 w-[1000px] h-[1000px] bg-brand-navy/30 rounded-full blur-[150px] pointer-events-none translate-x-1/3 translate-y-1/3"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
            {PROJECTS.map((project, idx) => {
              const delayClass = `delay-${(idx % 3) * 100}`;

              return (
                <div
                  key={project.id}
                  className={`bg-[#0d1522] rounded-[2rem] border border-white/5 hover:border-brand-gold/30 shadow-[0_20px_60px_rgba(0,0,0,0.5)] hover:shadow-[0_30px_80px_rgba(251,191,36,0.1)] hover:-translate-y-4 transition-all duration-700 group relative overflow-hidden flex flex-col h-full reveal-up ${delayClass}`}
                >
                  {/* Floating Top Badge */}
                  <div className="absolute top-6 left-6 z-20">
                    <div className="bg-black/40 backdrop-blur-md text-white px-4 py-1.5 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest shadow-xl flex items-center gap-2 group-hover:border-brand-gold/50 transition-colors duration-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-gold shadow-[0_0_8px_rgba(251,191,36,0.8)]"></div>
                      {project.category}
                    </div>
                  </div>

                  {/* Project Image Box */}
                  <div className="relative h-64 overflow-hidden rounded-t-[2rem]">
                    <div className="absolute inset-0 bg-brand-navy/60 group-hover:bg-transparent transition-colors duration-700 z-10 pointer-events-none mix-blend-multiply"></div>
                    <PlaceholderImage
                      label={project.placeholder}
                      aspect="video"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
                      context="projects"
                      index={idx}
                    />
                  </div>

                  {/* Project Details */}
                  <div className="p-8 lg:p-10 flex-grow flex flex-col relative z-20 bg-gradient-to-t from-[#0d1522] to-transparent -mt-10 pt-16">
                    <h3 className="text-2xl font-bold font-serif text-white mb-4 group-hover:text-brand-gold transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="text-white/60 text-sm leading-relaxed font-light mb-8 flex-grow">
                      Project execution optimized for safety, scale, and environmental compliance, integrating advanced drill and blast methodologies.
                    </p>

                    <div className="mt-auto pt-6 border-t border-white/10 flex justify-between items-center">
                      <div className="flex items-center gap-2 text-white/40 text-xs font-mono uppercase tracking-widest group-hover:text-brand-gold/60 transition-colors">
                        <MapPin size={12} />
                        Liberia Geo
                      </div>

                      <Link
                        to="/contact"
                        className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold group/link hover:bg-brand-gold hover:text-brand-navy hover:shadow-[0_0_20px_rgba(251,191,36,0.4)] transition-all duration-300 hover:scale-110"
                      >
                        <ChevronRight size={20} className="group-hover/link:translate-x-0.5 transition-transform duration-300" />
                      </Link>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Support CTA Section */}
      <section className="relative py-32 bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 reveal-up">
          <div className="bg-brand-navy rounded-[3rem] p-12 lg:p-20 text-center shadow-[0_30px_80px_rgba(0,0,0,0.15)] relative overflow-hidden group">

            {/* Texture */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay"></div>

            <div className="relative z-20 space-y-8 flex flex-col items-center">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-serif text-white tracking-tight drop-shadow-lg">
                Ready to Initiate <span className="text-brand-gold italic pr-2">Your</span> Operation?
              </h2>
              <p className="text-xl md:text-2xl text-white/70 font-light font-sans max-w-2xl leading-relaxed">
                We engineer bespoke industrial strategies for unique operational challenges across all mining sectors globally.
              </p>

              <div className="pt-8">
                <Link
                  to="/contact"
                  className="bg-brand-gold text-brand-navy px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-sm hover:bg-white hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(251,191,36,0.3)] transition-all duration-500 inline-flex items-center gap-3 group/btn"
                >
                  Draft Project Scope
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

export default Projects;
