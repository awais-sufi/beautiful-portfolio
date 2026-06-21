import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../hooks/useTheme';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const { accentColor } = useTheme();
  const [isClicking, setIsClicking] = useState(false);
  const [hoverState, setHoverState] = useState<'default' | 'pointer' | 'text' | 'hidden'>('default');
  
  const mouse = useRef({ x: -100, y: -100 });
  const follower = useRef({ x: -100, y: -100 });
  const currentScale = useRef(1);
  const hoverStateRef = useRef(hoverState);
  const isClickingRef = useRef(isClicking);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    let animationFrame: number;
    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const onMouseDown = () => {
      isClickingRef.current = true;
      setIsClicking(true);
    };
    const onMouseUp = () => {
      isClickingRef.current = false;
      setIsClicking(false);
    };

    const onMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        let nextState: typeof hoverState = 'default';

        if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
            nextState = 'pointer';
        } else if (['P', 'SPAN', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6'].includes(target.tagName)) {
            nextState = 'text';
        }

        if (hoverStateRef.current !== nextState) {
            hoverStateRef.current = nextState;
            setHoverState(nextState);
        }
    };
    
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseover', onMouseOver);

    const loop = () => {
        // High-performance LERP for smooth tracking
        const lerp = 0.15;
        follower.current.x += (mouse.current.x - follower.current.x) * lerp;
        follower.current.y += (mouse.current.y - follower.current.y) * lerp;

        if (cursorRef.current) {
            cursorRef.current.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0)`;
        }

        if (followerRef.current) {
            let targetScale = 1;
            if (hoverStateRef.current === 'pointer') targetScale = 1.8;
            else if (hoverStateRef.current === 'text') targetScale = 0.5;
            else if (isClickingRef.current) targetScale = 0.8;
            
            // LERP scale for smoothness
            currentScale.current += (targetScale - currentScale.current) * 0.15;
            
            followerRef.current.style.transform = `translate3d(${follower.current.x}px, ${follower.current.y}px, 0) scale(${currentScale.current})`;
        }
        animationFrame = requestAnimationFrame(loop);
    };
    loop();

    return () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mousedown', onMouseDown);
        window.removeEventListener('mouseup', onMouseUp);
        document.removeEventListener('mouseover', onMouseOver);
        cancelAnimationFrame(animationFrame);
    };
  }, [accentColor]);

  return (
    <>
        <style>{`
            .cursor-dot {
                position: fixed;
                top: 0; left: 0;
                width: 6px; height: 6px;
                background-color: white;
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                margin-top: -3px; margin-left: -3px;
                will-change: transform;
            }
            .cursor-follower {
                position: fixed;
                top: 0; left: 0;
                width: 48px; height: 48px;
                border: 1px solid rgba(255, 255, 255, 0.15);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                margin-top: -24px; margin-left: -24px;
                will-change: transform;
                transition: border-color 0.5s ease, width 0.5s ease, height 0.5s ease;
            }
            @media (hover: none) {
                .cursor-dot, .cursor-follower { display: none; }
            }
        `}</style>
        <div 
            ref={followerRef} 
            className="cursor-follower"
            style={{ 
                backgroundColor: hoverState === 'text' ? `hsla(var(--accent-hsl) / 0.1)` : 'transparent'
            }}
        />
        <div ref={cursorRef} className="cursor-dot" />
    </>
  );
};

export default CustomCursor;
