
import React from 'react';

const CaseStudy: React.FC = () => {
  return (
    <div className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2">
          <div className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.2em] text-white uppercase bg-dark dark:bg-purple-accent rounded-full">
            Signature Project
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-[1.1] text-dark dark:text-white">
            Chennai's mobile <br />
            <span className="text-purple-accent underline decoration-purple-accent/20 dark:decoration-purple-accent/40 underline-offset-8">repair Enterprise.</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 mb-10 leading-relaxed font-medium">
            Ultimate Service Point required more than just a website—they needed a <span className="text-dark dark:text-white font-bold italic">Lead-Generating Machine</span>. We built their entire digital ecosystem from the ground up, focusing on speed, trust, and conversion.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            <div className="p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/10">
              <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-1">Impact</p>
              <p className="text-2xl font-black text-dark dark:text-white">+240% Leads</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/10">
              <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-1">Performance</p>
              <p className="text-2xl font-black text-dark dark:text-white">99/100 Core Web</p>
            </div>
          </div>
          
          <ul className="space-y-4 mb-10">
            <li className="flex items-start gap-4 group">
              <div className="w-6 h-6 bg-dark dark:bg-white text-white dark:text-dark rounded-full flex items-center justify-center text-[10px] font-bold mt-1 group-hover:bg-purple-accent dark:group-hover:bg-purple-accent dark:group-hover:text-white transition-colors">01</div>
              <div>
                <span className="font-black text-dark dark:text-white uppercase text-sm tracking-wide">Framer Development:</span> 
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">High-fidelity, lightning-fast web experience designed for mobile users.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 group">
              <div className="w-6 h-6 bg-dark dark:bg-white text-white dark:text-dark rounded-full flex items-center justify-center text-[10px] font-bold mt-1 group-hover:bg-purple-accent dark:group-hover:bg-purple-accent dark:group-hover:text-white transition-colors">02</div>
              <div>
                <span className="font-black text-dark dark:text-white uppercase text-sm tracking-wide">Meta Acquisition:</span> 
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Targeted FB & IG funnels reaching decision-makers in real-time.</p>
              </div>
            </li>
          </ul>
          
          <button 
            onClick={() => window.open('https://ultimateservicepoint.netlify.app/', '_blank')}
            className="group px-10 py-5 bg-dark dark:bg-purple-accent text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-purple-accent dark:hover:bg-white dark:hover:text-dark transition-all active:scale-95 shadow-2xl shadow-black/10 flex items-center gap-4"
          >
            Explore the Case Study
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </button>
        </div>
        
        <div className="lg:w-1/2 relative group">
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.2)] ring-1 ring-black/5 dark:ring-white/10 group-hover:-translate-y-4 transition-all duration-700">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000" 
              alt="Ultimate Service Point Transformation" 
              className="w-full h-auto object-cover hover:scale-105 transition-transform duration-[2000ms] dark:brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <div className="absolute -inset-10 bg-purple-accent/5 dark:bg-purple-accent/10 rounded-[4rem] blur-3xl -z-10 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudy;
