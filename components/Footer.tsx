import React from 'react';
import { GithubIcon, ExternalLinkIcon, MessageCircleIcon } from './icons';
import { useSoundEffects } from '../hooks/useSoundEffects';
import ParallaxText from './ParallaxText';
import { useStore } from '../store/useStore';

const Footer: React.FC = () => {
    const { playClick } = useSoundEffects();
    const { config } = useStore();

    if (!config) return null;

    const { socialLinks } = config;

    return (
        <footer className="bg-[#050505] text-white py-24 md:py-32 relative overflow-hidden">
            <div className="neuro-container relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-end mb-32">
                    <div className="space-y-12">
                        <div className="flex items-center gap-6">
                            <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center text-xs font-mono opacity-40">AA</div>
                            <div className="h-px w-12 bg-white/10"></div>
                            <span className="typography-caption">READY_FOR_ENGAGEMENT</span>
                        </div>
                        <h2 className="typography-hero text-6xl md:text-8xl lg:text-9xl leading-[0.8] tracking-tighter lowercase">
                            Let's Build_The_Future
                        </h2>
                    </div>
                    
                    <div className="flex flex-col items-start md:items-end gap-12">
                        <div className="space-y-4 text-left md:text-right">
                            <div className="text-[10px] font-display uppercase tracking-[0.4em] text-white/20">ESTABLISHED_NODE</div>
                            <div className="text-sm font-mono text-white/40 tracking-widest leading-loose">
                                FAISALABAD_LAHORE<br />
                                PAKISTAN_SOFTWARE_ENGINEERING
                            </div>
                        </div>
                        
                        <a href="mailto:awais6javaid@gmail.com" className="btn-neuro group">
                            Initiate_Contact
                        </a>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-12 border-t border-white/5 pt-12">
                    <div className="flex flex-wrap justify-center gap-10">
                        {socialLinks.github && (
                            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-[10px] font-display font-black uppercase tracking-[0.4em] text-white/20 hover:text-white transition-all duration-700">Github</a>
                        )}
                        {socialLinks.linkedin && (
                            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-[10px] font-display font-black uppercase tracking-[0.4em] text-white/20 hover:text-white transition-all duration-700">Linkedin</a>
                        )}
                        {socialLinks.twitter && (
                            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-[10px] font-display font-black uppercase tracking-[0.4em] text-white/20 hover:text-white transition-all duration-700">Twitter</a>
                        )}
                    </div>

                    <div className="flex items-center gap-8 text-[8px] font-mono text-white/10 tracking-[0.2em] uppercase">
                        <span>&copy; {new Date().getFullYear()} ARCH_V3.0_SYSTEM</span>
                        <div className="w-1 h-1 rounded-full bg-white/10"></div>
                        <span>ALL_RIGHTS_RESERVED</span>
                    </div>
                </div>
            </div>

            {/* Background Narrative */}
            <div className="absolute bottom-0 left-0 w-full opacity-[0.02] pointer-events-none select-none overflow-hidden h-64">
                <div className="typography-hero text-[30vw] leading-none translate-y-1/2 whitespace-nowrap">
                    STRATEGIC_DESIGN_MOTION_SYSTEMS
                </div>
            </div>
        </footer>
    );
};

export default Footer;
