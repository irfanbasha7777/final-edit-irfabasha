
import React, { useState } from 'react';

interface HeroProps {
  onNavigateContact: () => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigateContact }) => {
  const [isHovered, setIsHovered] = useState(false);

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hello Irfan, I'm interested in working with you to grow my business. I'd like to book a strategy call!");
    window.open(`https://wa.me/919360721647?text=${message}`, '_blank');
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const line1 = "Helping local".split(" ");
  const line2 = "Businesses".split(" ");
  const line3 = "Get Consistent Leads.".split(" ");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center pt-32 pb-20 relative overflow-hidden">
      <div className="fixed top-8 left-8 md:top-12 md:left-12 z-[50] group cursor-default animate-in fade-in slide-in-from-left-8 duration-1000">
        <div className="text-left overflow-hidden">
          <span className="block text-3xl font-normal text-dark dark:text-white font-norican hover:text-purple-accent dark:hover:text-purple-accent transition-colors duration-500 whitespace-nowrap">Irfan Basha</span>
          <div className="flex items-center gap-2 mt-1">
            <span className="block text-[8px] font-bold text-gray-400 dark:text-gray-500 tracking-[0.4em] uppercase">Growth Partner</span>
          </div>
        </div>
      </div>

      <div className="inline-block px-4 py-1.5 mb-8 text-[10px] font-black tracking-[0.25em] text-dark dark:text-white uppercase bg-white dark:bg-white/5 border-2 border-dark/5 dark:border-white/5 rounded-full shadow-sm">
        Results-Driven Marketing
      </div>
      
      <h1 className="max-w-5xl text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-dark dark:text-white mb-6 leading-[0.95]">
        <div className="mb-2 text-gray-400 dark:text-gray-600">
          {line1.map((word, i) => (
            <span key={i} className="reveal-text mr-[0.2em]">
              <span 
                className="animate-reveal inline-block" 
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {word}
              </span>
            </span>
          ))}
        </div>
        <div className="mb-2">
          {line2.map((word, i) => (
            <span key={i} className="reveal-text mr-[0.2em]">
              <span 
                className="animate-reveal inline-block" 
                style={{ animationDelay: `${(line1.length + i) * 0.1}s` }}
              >
                {word}
              </span>
            </span>
          ))}
        </div>
        <div>
          {line3.map((word, i) => (
            <span key={i} className="reveal-text mr-[0.2em]">
              <span 
                className={`animate-reveal inline-block ${word === "Leads." || word === "Consistent" ? "text-purple-accent shimmer-text" : ""}`}
                style={{ animationDelay: `${(line1.length + line2.length + i) * 0.1}s` }}
              >
                {word}
              </span>
            </span>
          ))}
        </div>
      </h1>

      <div className="flex flex-col sm:flex-row gap-6 mb-10 opacity-100 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-[600ms] fill-mode-forwards relative z-[25]">
        <button 
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={onNavigateContact}
          className="relative h-16 min-w-[280px] px-10 bg-purple-accent text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-purple-accent/30 hover:bg-dark dark:hover:bg-white dark:hover:text-dark hover:shadow-black/20 transition-all duration-500 active:scale-[0.98] overflow-hidden group"
        >
          <span className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${isHovered ? 'opacity-0 scale-90 translate-y-4' : 'opacity-100 scale-100 translate-y-0'}`}>
            Book Strategy Call
          </span>
          <span className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${isHovered ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 -translate-y-4'}`}>
            Let's Talk Business
          </span>
        </button>
        
        <button 
          onClick={openWhatsApp}
          className="h-16 px-10 border-2 border-dark dark:border-white/20 bg-transparent rounded-2xl font-black text-sm uppercase tracking-widest text-dark dark:text-white hover:bg-dark dark:hover:bg-white hover:text-white dark:hover:text-dark transition-all duration-500 active:scale-[0.98] flex items-center justify-center gap-3 group"
        >
          WhatsApp Chat
          <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </button>
      </div>

      <h2 className="max-w-3xl text-xl md:text-3xl font-bold text-gray-700 dark:text-gray-300 mb-8 opacity-100 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700 fill-mode-forwards tracking-tight">
        Precision Meta Ad Strategies & High-Performance Conversion Systems <br className="hidden md:block" />
        <span className="text-dark dark:text-white font-black">Engineered for Local Business Dominance.</span>
      </h2>

      <div className="max-w-2xl mb-12 opacity-100 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-[900ms] fill-mode-forwards">
        <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg font-medium leading-relaxed">
          We don't just "run ads." We build predictable revenue engines for Chennai's top 
          service enterprises by combining international marketing standards with data-driven 
          local market acquisition.
        </p>
      </div>

      <button 
        onClick={() => scrollToSection('case-study')}
        className="mt-4 opacity-100 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-[1100ms] fill-mode-forwards flex items-center gap-2 text-dark dark:text-white font-black text-[11px] uppercase tracking-[0.3em] hover:text-purple-accent dark:hover:text-purple-accent transition-colors group"
      >
        View My Work
        <svg className="w-4 h-4 transition-transform group-hover:translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
      </button>
      
      <div className="mt-24 flex flex-wrap justify-center gap-x-12 gap-y-6 opacity-100 grayscale dark:grayscale-0 animate-in fade-in duration-1000 delay-[1300ms] fill-mode-forwards">
        <span className="text-[10px] font-black tracking-[0.3em] uppercase text-dark dark:text-gray-400">Meta Ads</span>
        <span className="text-[10px] font-black tracking-[0.3em] uppercase text-dark dark:text-gray-400">consulting</span>
        <span className="text-[10px] font-black tracking-[0.3em] uppercase text-dark dark:text-gray-400">Social Media Marketing</span>
        <span className="text-[10px] font-black tracking-[0.3em] uppercase text-dark dark:text-gray-400">Framer Web design</span>
        <span className="text-[10px] font-black tracking-[0.3em] uppercase text-dark dark:text-gray-400">video editing</span>
      </div>
    </div>
  );
};

export default Hero;
