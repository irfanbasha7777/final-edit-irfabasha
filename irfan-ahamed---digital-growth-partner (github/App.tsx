
import React, { useState, useEffect } from 'react';
import AuroraBackground from './components/AuroraBackground';
import CustomCursor from './components/CustomCursor';
import Dock from './components/Dock';
import Hero from './components/Hero';
import WhyMe from './components/WhyMe';
import CaseStudy from './components/CaseStudy';
import Services from './components/Services';
import About from './components/About';
import ContactForm from './components/ContactForm';
import ScrollProgress from './components/ScrollProgress';

const ThemeSwitcher: React.FC<{ isDark: boolean; toggle: () => void }> = ({ isDark, toggle }) => (
  <button 
    onClick={toggle}
    className="fixed top-8 right-8 md:top-12 md:right-12 z-[100] w-12 h-12 glass-card rounded-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300"
    title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
  >
    {isDark ? (
      <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" /></svg>
    ) : (
      <svg className="w-5 h-5 text-purple-accent" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
    )}
  </button>
);

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'contact'>('home');
  const [activeSection, setActiveSection] = useState('home');
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    if (view === 'contact') {
      window.scrollTo(0, 0);
      return;
    }

    const handleScroll = () => {
      const sections = ['home', 'why', 'case-study', 'services', 'about'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 3 && rect.bottom >= window.innerHeight / 3) {
            setActiveSection(section);
          }
        }
      }
    };

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach(el => observer.observe(el));

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [view]);

  return (
    <div className="relative min-h-screen">
      <ScrollProgress />
      <CustomCursor />
      <AuroraBackground />
      <ThemeSwitcher isDark={darkMode} toggle={() => setDarkMode(!darkMode)} />
      
      <main className="relative z-[20]">
        {view === 'home' ? (
          <>
            <section id="home" className="scroll-reveal active">
              <Hero onNavigateContact={() => setView('contact')} />
            </section>
            
            <section id="why" className="scroll-reveal mobile-reveal">
              <WhyMe />
            </section>

            <section id="case-study" className="scroll-reveal mobile-reveal">
              <CaseStudy />
            </section>

            <section id="services" className="scroll-reveal mobile-reveal">
              <Services onNavigateContact={() => setView('contact')} />
            </section>

            <section id="about" className="scroll-reveal mobile-reveal">
              <About />
            </section>
            
            <div className="h-32"></div>
          </>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <ContactForm onBack={() => setView('home')} />
          </div>
        )}
      </main>

      <Dock 
        activeSection={view === 'contact' ? 'contact' : activeSection} 
        onNavigate={(id) => {
          if (id === 'contact') setView('contact');
          else {
            setView('home');
            setTimeout(() => {
              document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
            }, 50);
          }
        }}
      />
    </div>
  );
};

export default App;
