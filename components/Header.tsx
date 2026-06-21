import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import MagneticButton from './MagneticButton';
import HyperText from './HyperText';
import { useStore } from '../store/useStore';
import { useSoundEffects } from '../hooks/useSoundEffects';

const navLinks = [
    { href: '#about', label: 'Philosophy' },
    { href: '#books', label: 'Library' },
    { href: '#experience', label: 'Qualifications' },
    { href: '#projects', label: 'Archive' },
    { href: '#publications', label: 'Exhibitions' },
];

const Header: React.FC = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);
    const lastScrollY = useRef(0);
    const ticking = useRef(false);
    const smoothScroll = useSmoothScroll();
    const { openResume, config } = useStore();
    const { playClick, playHover } = useSoundEffects();

    useEffect(() => {
        const handleScroll = () => {
            if (ticking.current) return;

            ticking.current = true;
            window.requestAnimationFrame(() => {
                const currentScrollY = window.scrollY;
                setIsVisible(currentScrollY < lastScrollY.current || currentScrollY < 50);
                lastScrollY.current = currentScrollY;
                ticking.current = false;
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        smoothScroll(e);
        if (menuOpen) setMenuOpen(false);
    };

    return (
        <header 
            className={`fixed top-6 md:top-8 inset-x-0 z-50 flex justify-center px-4 pointer-events-none transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isVisible ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0'
            }`}
        >
            <div className="w-full max-w-[92vw] lg:max-w-[1120px] bg-[#050505]/80 border border-white/[0.03] rounded-full px-4 md:px-5 xl:px-8 py-3 flex justify-between items-center relative overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] group pointer-events-auto">
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-white/[0.02] via-transparent to-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                
                {/* Logo Section */}
                <MagneticButton strength={15} as="div" className="z-10">
                    <a href="#hero" onClick={handleNavClick} className="flex items-center gap-3 group/logo">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black font-display font-black text-[14px] shadow-2xl transition-all duration-700 group-hover/logo:scale-110 active:scale-90 overflow-hidden relative">
                            {config?.siteName?.charAt(0) || 'F'}
                        </div>
                        <div className="hidden sm:flex flex-col">
                            <span className="text-[9px] font-display font-black tracking-widest text-white/80 leading-none">ARCHITECT</span>
                            <span className="text-[6px] font-mono tracking-[0.4em] text-white/20 mt-1 uppercase">EST_202x</span>
                        </div>
                    </a>
                </MagneticButton>
                
                {/* Nav Links */}
                <nav className="relative z-20 hidden lg:flex items-center justify-end gap-1 min-w-0 pointer-events-auto">
                    {navLinks.map(link => (
                        <a 
                            key={link.href}
                            href={link.href}
                            onClick={handleNavClick}
                            onMouseEnter={() => playHover()}
                            className="px-3 xl:px-5 py-2.5 text-[8px] xl:text-[9px] font-display font-bold uppercase tracking-[0.22em] xl:tracking-[0.3em] text-white/20 hover:text-white transition-all duration-500 relative group/link whitespace-nowrap"
                        >
                            <span className="relative z-10">{link.label}</span>
                            <div className="absolute inset-0 bg-white/[0.03] rounded-full scale-50 opacity-0 group-hover/link:scale-100 group-hover/link:opacity-100 transition-all duration-700 -z-10"></div>
                        </a>
                    ))}
                    <div className="h-4 w-[1px] bg-white/5 mx-2 xl:mx-4"></div>
                    <button 
                        type="button"
                        onClick={() => { playClick(); openResume(); }}
                        onMouseEnter={() => playHover()}
                        className="relative z-20 pointer-events-auto px-4 xl:px-6 py-2.5 bg-white border border-white text-black text-[8px] xl:text-[9px] font-display font-black tracking-[0.22em] xl:tracking-[0.3em] uppercase rounded-full hover:bg-black hover:text-white hover:border-white/40 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl whitespace-nowrap cursor-pointer"
                    >
                        CV
                    </button>
                </nav>

                {/* Mobile Toggle */}
                <button 
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/5 text-white/40 hover:text-white transition-all"
                >
                    <div className="space-y-1">
                        <span className={`block h-px w-4 bg-current transition-all duration-500 ${menuOpen ? 'rotate-45 translate-y-[3px]' : ''}`}></span>
                        <span className={`block h-px w-2 bg-current transition-all duration-500 ml-auto ${menuOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`block h-px w-4 bg-current transition-all duration-500 ${menuOpen ? '-rotate-45 -translate-y-[1px]' : ''}`}></span>
                    </div>
                </button>
            </div>

            {/* Mobile Nav Overlay */}
            <div className={`lg:hidden fixed inset-0 bg-black/95 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col items-center justify-center gap-12 ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
                 <div className="absolute top-12 left-12 opacity-10 pointer-events-none">
                    <span className="typography-caption">Menu Protocol</span>
                </div>
                
                {navLinks.map((link, idx) => (
                    <motion.a 
                        key={link.href} 
                        href={link.href} 
                        initial={{ opacity: 0, y: 20 }}
                        animate={menuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ delay: idx * 0.1 }}
                        className="text-5xl font-display text-white hover:text-white/40 tracking-tight lowercase" 
                        onClick={handleNavClick}
                    >
                        {link.label}
                    </motion.a>
                ))}
                
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={menuOpen ? { opacity: 0.2 } : { opacity: 0 }}
                    onClick={() => setMenuOpen(false)}
                    className="absolute bottom-20 typography-caption cursor-pointer"
                >
                    Close Terminal
                </motion.button>
            </div>
        </header>
    );
};

export default Header;
