import React, { ReactNode, useRef, useEffect } from 'react';

interface SpotlightProps {
  children: ReactNode;
}

const Spotlight: React.FC<SpotlightProps> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    let animationFrame: number | null = null;
    let x = -500;
    let y = -500;

    const handleMouseMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;

      if (animationFrame !== null) return;

      animationFrame = window.requestAnimationFrame(() => {
        if (spotlightRef.current) {
          spotlightRef.current.style.setProperty('--spotlight-x', `${x}px`);
          spotlightRef.current.style.setProperty('--spotlight-y', `${y}px`);
        }
        animationFrame = null;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, []);
  
  return (
    <div ref={containerRef} className="relative group/spotlight">
      <div 
        ref={spotlightRef}
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 lg:absolute bg-transparent"
        style={{
          background: `radial-gradient(400px circle at var(--spotlight-x, -500px) var(--spotlight-y, -500px), hsl(var(--accent-hsl) / 0.08), transparent 40%)`
        } as React.CSSProperties}
      />
      {children}
    </div>
  );
};

export default Spotlight;
