
import React from 'react';

interface ServicesProps {
  onNavigateContact: () => void;
}

const Services: React.FC<ServicesProps> = ({ onNavigateContact }) => {
  const services = [
    {
      title: 'Meta Paid Acquisition',
      description: 'We don\'t just "run ads." We build high-conversion funnels that find your ideal customer and compel them to act through data-driven precision.',
      features: ['Lead Generation Funnels', 'Psychographic Targeting', 'Creative Media Buying'],
      icon: '📈'
    },
    {
      title: 'High-Convert Websites',
      description: 'Your website is your best salesperson. We build custom Framer sites that are fast, aesthetic, and engineered to convert traffic into revenue.',
      features: ['SEO Architectures', 'Conversion Optimization', 'Responsive Mastery'],
      icon: '🎨'
    },
    {
      title: 'Social media managment',
      description: 'Your brand, handled. We manage your end-to-end social presence—from strategic planning to community engagement—ensuring your voice is heard daily.',
      features: ['Platform-Native Strategy', 'Consistent Brand Voice', 'Community Growth'],
      icon: '📱'
    },
    {
      title: 'High-Retention Editing',
      description: 'Content that commands attention. We engineer scroll-stopping video assets optimized for social platforms to maximize watch-time and brand authority.',
      features: ['Short-form Storytelling', 'Motion Graphic Overlays', 'Cinematic Color Grading'],
      icon: '🎥'
    },
    {
      title: 'Growth Consulting',
      description: 'A holistic approach to your digital presence. We align your content strategy and technical assets with your actual year-over-year revenue goals.',
      features: ['Content Storytelling', 'Brand Positioning', 'ROI Dashboards'],
      icon: '🧬'
    }
  ];

  return (
    <div className="py-24 px-6 max-w-7xl mx-auto bg-white dark:bg-[#0f0f0f] rounded-[4rem] my-12 border border-gray-100 dark:border-white/5 shadow-2xl shadow-black/[0.02]">
      <div className="text-center mb-20">
        <div className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.2em] text-dark dark:text-white uppercase bg-gray-100 dark:bg-white/10 rounded-full">
          Core Capabilities
        </div>
        <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-dark dark:text-white leading-tight">
          Tools to Dominate Your <br />
          <span className="text-purple-accent">Local Market Space.</span>
        </h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
          Integrated digital solutions engineered to scale your business <br className="hidden md:block" />
          without the typical agency fluff.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((service, index) => (
          <div 
            key={index} 
            className={`group relative bg-white dark:bg-white/5 p-12 rounded-[3.5rem] border border-gray-100 dark:border-white/10 hover:border-dark dark:hover:border-white transition-all duration-500 shadow-xl shadow-black/[0.01] hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] hover:-translate-y-4
              ${index === 3 || index === 4 ? 'lg:translate-x-1/2' : ''} 
              ${index === 4 ? 'lg:ml-10' : ''}
              lg:static /* reset translate for clean logic */
            `}
          >
            <div className="w-16 h-16 bg-dark dark:bg-purple-accent text-white rounded-2xl flex items-center justify-center text-2xl mb-10 group-hover:scale-110 group-hover:bg-purple-accent dark:group-hover:bg-white dark:group-hover:text-dark transition-all duration-500 group-hover:rotate-6">
              {service.icon}
            </div>
            <h3 className="text-2xl font-black mb-4 text-dark dark:text-white tracking-tight group-hover:text-purple-accent dark:group-hover:text-purple-accent transition-colors">
              {service.title}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-10 leading-relaxed font-medium min-h-[80px]">
              {service.description}
            </p>
            <div className="space-y-4 mb-10">
              {service.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-3 text-sm font-bold text-dark dark:text-white group-hover:translate-x-2 transition-transform duration-300" style={{ transitionDelay: `${i * 50}ms` }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-accent group-hover:w-4 transition-all"></div>
                  {feat}
                </div>
              ))}
            </div>
            
            <button 
              onClick={onNavigateContact}
              className="w-full py-5 border-2 border-dark dark:border-white/20 rounded-2xl font-black text-xs uppercase tracking-widest text-dark dark:text-white hover:bg-purple-accent hover:border-purple-accent hover:text-white dark:hover:bg-white dark:hover:text-dark dark:hover:border-white transition-all active:scale-[0.95]"
            >
              Start Your Growth
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
