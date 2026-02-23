import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const ScrollToTop: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            // Show button when scrolled down 400px
            if (window.scrollY > 400) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className={`fixed bottom-[110px] right-6 md:right-8 z-40 w-12 h-12 bg-white text-brand-navy rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-brand-navy/5 transition-all duration-500 hover:bg-brand-gold hover:text-white hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(251,191,36,0.25)] group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
                }`}
        >
            <ArrowUp size={20} className="transform group-hover:-translate-y-1 transition-transform duration-300" strokeWidth={2.5} />
        </button>
    );
};

export default ScrollToTop;
