
import React from 'react';

interface DockProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

const Dock: React.FC<DockProps> = ({ activeSection, onNavigate }) => {
  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'services', icon: '⚡', label: 'Services' },
    { id: 'case-study', icon: '📈', label: 'Work' },
    { id: 'about', icon: '👤', label: 'About' },
    { id: 'contact', icon: '💬', label: 'Contact' },
  ];

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] px-4 w-full max-w-fit animate-float">
      <div className="bg-dark/85 backdrop-blur-3xl rounded-[45px] p-2 flex items-center gap-1 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`relative group px-5 py-4 rounded-full transition-all duration-300 flex items-center justify-center
              ${activeSection === item.id || (activeSection === 'why' && item.id === 'home') ? 'bg-purple-accent text-white' : 'hover:bg-white/10 text-gray-400'}
            `}
            title={item.label}
          >
            <span className="text-xl leading-none transition-transform group-hover:scale-125 duration-300">{item.icon}</span>
            {(activeSection === item.id || (activeSection === 'why' && item.id === 'home')) && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full shadow-[0_0_8px_white]"></span>
            )}
            
            <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1 bg-dark text-white text-[10px] font-bold uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 whitespace-nowrap">
              {item.label}
            </span>
          </button>
        ))}
      </div>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, -10px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </nav>
  );
};

export default Dock;
