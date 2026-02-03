
import React, { useEffect, useState } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' || 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' ||
        target.closest('button') !== null ||
        target.closest('a') !== null
      );
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  if (isMobile) return null;

  return (
    <>
      {/* Inverted negative circle, increased sizes */}
      <div 
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9999] mix-blend-difference bg-white transition-all duration-500 ease-out flex items-center justify-center
          ${isPointer ? 'w-24 h-24 -ml-12 -mt-12' : 'w-8 h-8 -ml-4 -mt-4'}
        `}
        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
      >
        {isPointer && <span className="text-[10px] font-black uppercase text-black tracking-tighter">View</span>}
      </div>

      <div 
        className="fixed top-0 left-0 w-2 h-2 bg-purple-accent rounded-full pointer-events-none z-[10000] -ml-[4px] -mt-[4px] transition-transform duration-75"
        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
      />
    </>
  );
};

export default CustomCursor;
