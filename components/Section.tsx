import React, { ReactNode, useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useScroll3dTextEffect } from '../hooks/useScroll3dTextEffect';
import { PlusIcon, SparklesIcon } from './icons';
import { useSoundEffects } from '../hooks/useSoundEffects';
import Perspective3D from './Perspective3D';

interface SectionProps {
  id: string;
  title: string;
  onAdd?: () => void;
  children: ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, onAdd, children }) => {
    const [ref, isVisible] = useScrollAnimation({ triggerOnce: true, threshold: 0.1 });
    const { playClick } = useSoundEffects();
    
    return (
        <section 
            id={id} 
            ref={ref as React.RefObject<HTMLElement>} 
            className={`py-8 md:py-16 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-12'
            }`}
        >
            <div className="neuro-container">
                <div className="flex flex-col mb-12 md:mb-20">
                    <div className="flex items-center gap-6 mb-6">
                        <span className="text-[7px] font-mono tracking-[0.6em] text-white/10 uppercase">SEC_ID.0x{id.toUpperCase()}</span>
                        <div className="h-px flex-grow bg-white/[0.03] overflow-hidden relative">
                             <motion.div 
                                animate={{ x: ['-100%', '100%'] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 bg-white/5"
                            />
                        </div>
                        {onAdd && (
                            <button
                                onClick={(e) => { playClick(e); onAdd(); }}
                                className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center text-white/20 hover:text-white hover:border-white/20 transition-all duration-700 bg-white/[0.01]"
                            >
                                <PlusIcon size={12} />
                            </button>
                        )}
                    </div>
                    
                    <div className="relative group cursor-default">
                        <h2 className="typography-hero text-[12vw] md:text-[8vw] text-white leading-[0.8] tracking-tighter mix-blend-difference lowercase font-black">
                            {title.replace('_', ' ')}
                        </h2>
                    </div>
                </div>
                <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    {children}
                </div>
            </div>
        </section>
    );
}

export default Section;