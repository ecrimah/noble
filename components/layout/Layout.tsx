import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header.tsx';
import Footer from './Footer.tsx';
import TayChat from '../TayChat.tsx';
import ScrollToTop from '../ScrollToTop.tsx';
import CursorGlow from '../CursorGlow.tsx';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  useEffect(() => {
    // Re-run animation observer when route changes
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1, // Trigger when 10% is visible
      }
    );

    // Auto-apply reveal class to all sections to make the whole project animated
    const timer = setTimeout(() => {
      const sections = document.querySelectorAll('section > div');
      sections.forEach((sec, idx) => {
        if (!sec.classList.contains('reveal-up') && !sec.hasAttribute('data-no-reveal')) {
          sec.classList.add('reveal-up');
          // Add a slight stagger delay for consecutive elements
          if (idx % 2 === 1) sec.classList.add('delay-100');
          observer.observe(sec);
        }
      });

      const specificElements = document.querySelectorAll('.reveal-up');
      specificElements.forEach(el => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-brand-white selection:bg-brand-gold/30 selection:text-brand-navy">
      <CursorGlow />
      <Header />
      <main className="flex-grow">{children}</main>
      <TayChat />
      <ScrollToTop />
      <Footer />
    </div>
  );
};

export default Layout;
