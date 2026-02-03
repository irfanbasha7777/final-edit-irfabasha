
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <div className="space-y-12">
          <div>
            <div className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.2em] text-purple-accent uppercase bg-purple-accent/5 dark:bg-purple-accent/10 rounded-full border border-purple-accent/10 dark:border-purple-accent/20">
              The Architect
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter text-dark dark:text-white leading-[1.1]">
              Meet the Partner Behind <br />
              <span className="text-purple-accent">Your Brand's Growth.</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 leading-relaxed mb-8 font-medium">
              I am <span className="font-black text-dark dark:text-white">Irfan Ahamed</span>, a Digital Marketing specialist with a core foundation in banking and finance. Currently based in Chennai, I leverage data and aesthetics to drive <span className="text-dark dark:text-white font-black underline decoration-purple-accent/30">real-world results</span> for local service businesses.
            </p>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
              Holding an <span className="text-dark dark:text-white font-bold">MSc in Digital Marketing from BPP University, London</span>, I bridge the gap between international marketing standards and local market dynamics.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="p-8 bg-dark dark:bg-purple-accent text-white rounded-[2.5rem] shadow-2xl shadow-black/20 group cursor-default">
              <h4 className="text-4xl font-black mb-2 group-hover:text-purple-accent dark:group-hover:text-white transition-colors">MSc</h4>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 dark:text-white/70">Marketing Science</p>
              <div className="mt-4 w-12 h-1 bg-purple-accent dark:bg-white group-hover:w-full transition-all duration-700"></div>
            </div>
            <div className="p-8 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-[2.5rem] shadow-xl shadow-black/[0.01] hover:border-dark dark:hover:border-white transition-all group cursor-default">
              <h4 className="text-4xl font-black text-dark dark:text-white mb-2 group-hover:text-purple-accent transition-colors">05+</h4>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 dark:text-gray-500">Revenue Engines</p>
              <div className="mt-4 w-12 h-1 bg-dark dark:bg-white/20 group-hover:w-full transition-all duration-700"></div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50/50 dark:bg-white/5 p-12 rounded-[3.5rem] border border-gray-100 dark:border-white/10">
          <h3 className="text-xl font-black mb-10 uppercase tracking-widest text-dark dark:text-white flex items-center gap-4">
            Professional Timeline
            <div className="flex-1 h-[1px] bg-gray-200 dark:bg-white/10"></div>
          </h3>
          
          <div className="space-y-12 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-200 dark:before:bg-white/10">
            <div className="relative pl-12 group">
              <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-dark dark:bg-purple-accent ring-4 ring-white dark:ring-[#0a0a0a] border-2 border-dark dark:border-purple-accent z-10 group-hover:bg-purple-accent dark:group-hover:bg-white dark:group-hover:border-white transition-all duration-500"></div>
              <p className="text-[10px] font-black text-purple-accent mb-2 uppercase tracking-widest">2025 - Present</p>
              <h4 className="text-xl font-black text-dark dark:text-white group-hover:text-purple-accent transition-colors">Strategic Growth Partner</h4>
              <p className="text-sm font-bold text-gray-500 dark:text-gray-400 mt-1">Ultimate Service Point, Chennai</p>
              <p className="text-sm mt-3 text-gray-400 dark:text-gray-500 leading-relaxed font-medium">End-to-end digital ecosystem management, focusing on high-intent lead generation and premium brand positioning.</p>
            </div>

            <div className="relative pl-12 group opacity-60 hover:opacity-100 transition-all">
              <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-white dark:bg-white/10 ring-4 ring-gray-50 dark:ring-white/5 border-2 border-gray-300 dark:border-white/20 z-10 group-hover:border-dark dark:group-hover:border-white transition-all"></div>
              <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 mb-2 uppercase tracking-widest">2024</p>
              <h4 className="text-xl font-black text-dark dark:text-white">Marketing Specialist (Trainee)</h4>
              <p className="text-sm font-bold text-gray-500 dark:text-gray-400 mt-1">Click Start, London</p>
            </div>

            <div className="relative pl-12 group opacity-40 hover:opacity-100 transition-all">
              <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-white dark:bg-white/10 ring-4 ring-gray-50 dark:ring-white/5 border-2 border-gray-300 dark:border-white/20 z-10 group-hover:border-dark dark:group-hover:border-white transition-all"></div>
              <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 mb-2 uppercase tracking-widest">2020</p>
              <h4 className="text-xl font-black text-dark dark:text-white">Banking Intern</h4>
              <p className="text-sm font-bold text-gray-500 dark:text-gray-400 mt-1">Indian Bank, Chennai</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
