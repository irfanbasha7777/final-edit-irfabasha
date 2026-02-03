
import React from 'react';

const WhyMe: React.FC = () => {
  const trustPoints = [
    {
      title: 'Strategy First',
      description: 'We don\'t just post content; we build frameworks that convert strangers into loyal customers.',
      icon: '🎯'
    },
    {
      title: 'ROI Focused',
      description: 'Every rupee spent is tracked. We focus on growth that actually impacts your bank account.',
      icon: '💰'
    },
    {
      title: 'Precision Execution',
      description: 'From ad setups to creative assets, we handle the heavy lifting while you run your business.',
      icon: '⚙️'
    },
    {
      title: 'Scalable Systems',
      description: 'Systems built to scale. As your business grows, our strategies evolve with you.',
      icon: '🚀'
    }
  ];

  return (
    <div className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <div className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.2em] text-purple-accent uppercase bg-purple-accent/5 dark:bg-purple-accent/10 rounded-full border border-purple-accent/10 dark:border-purple-accent/20">
          The Competitive Edge
        </div>
        <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-dark dark:text-white leading-tight">
          Why Top Businesses <br />
          <span className="text-purple-accent">Choose Irfan Basha.</span>
        </h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed">
          In a world full of "freelancers," we stand apart as a dedicated <span className="text-dark dark:text-white font-bold">Growth Partner</span>. We don't just provide services; we deliver measurable business outcomes.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {trustPoints.map((point, index) => (
          <div 
            key={index} 
            className="group relative bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-8 rounded-[2.5rem] hover:border-purple-accent/30 dark:hover:border-purple-accent/50 transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(139,92,246,0.15)] hover:-translate-y-3"
          >
            <div className="text-4xl mb-6 transform group-hover:scale-125 group-hover:-rotate-12 transition-transform duration-500 ease-out">
              {point.icon}
            </div>
            <h3 className="text-xl font-extrabold mb-3 text-dark dark:text-white group-hover:text-purple-accent transition-colors">
              {point.title}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm font-medium">
              {point.description}
            </p>
            <div className="absolute bottom-6 right-8 w-10 h-10 rounded-full bg-gray-50 dark:bg-white/10 flex items-center justify-center text-dark dark:text-white opacity-0 group-hover:opacity-100 group-hover:bg-purple-accent group-hover:text-white transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyMe;
