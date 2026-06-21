import React, { useState } from 'react';
import { motion } from 'motion/react';
import Perspective3D from './Perspective3D';
import Section from './Section';
import { BrainCircuitIcon, CodeIcon, EyeIcon, LayersIcon, CpuIcon, ShieldCheckIcon, WindIcon, ZapIcon, BookOpenIcon, GlobeIcon, TerminalIcon } from './icons';
import ToolkitModal from './ToolkitModal';
import TagCloud from './TagCloud';
import BooksArchive from './BooksArchive';
import { useSoundEffects } from '../hooks/useSoundEffects';
import Stats from './Stats';
import { useStore } from '../store/useStore';
import { LiquidButton } from './ui/liquid-glass-button';

const capabilityCategories = [
    {
        title: "SPATIAL_DESIGN",
        label: "UI/UX DESIGN",
        icon: <LayersIcon size={18} />,
        skills: ['Tactile_Interfaces', 'Motion_Systems', 'User_Psychology', 'Design_Ops']
    },
    {
        title: "KNOWLEDGE_BASE",
        label: "BOOKS",
        icon: <BookOpenIcon size={18} />,
        skills: ['Technical_Writing', 'Strategic_Archiving', 'Curated_Insights', 'Digital_Manuscripts']
    },
    {
        title: "LOGIC_STACK",
        label: "FULLSTACK",
        icon: <TerminalIcon size={18} />,
        skills: ['Engine_Architecture', 'State_Control', 'API_Distillation', 'Flux_Patterns']
    },
    {
        title: "SYNAPTIC_SOLVE",
        label: "PROBLEM SOLVING",
        icon: <ZapIcon size={18} />,
        skills: ['Algorithm_Refinement', 'Heuristic_Logic', 'Complex_Analysis', 'Edge_Cases']
    },
    {
        title: "GLOBAL_STATUS",
        label: "DEPLOYED WEBSITE",
        icon: <GlobeIcon size={18} />,
        skills: ['Production_Scale', 'Edge_Deployment', 'Protocol_Safety', 'System_Uptime']
    }
];

interface AboutProps {
    onSelectCategory?: (category: string) => void;
}

const About: React.FC<AboutProps> = ({ onSelectCategory }) => {
    const { playClick, playHover } = useSoundEffects();
    const { config, openResume } = useStore();
    const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

    const handleSkillClick = (skill: string) => {
        playClick();
        setSelectedSkill(skill);
    };

    const handleCategoryClick = (category: string) => {
        playClick();
        if (onSelectCategory) {
            onSelectCategory(category);
            const projectsSection = document.getElementById('projects');
            if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    };

    if (!config) return null;

    return (
        <Section id="about" title="Neural_Architecture">
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
                className="max-w-4xl mx-auto text-center space-y-6 mb-12 md:mb-16 px-6 relative py-8 md:py-10 rounded-[2rem] border border-white/5 bg-black/50 backdrop-blur-md overflow-hidden shadow-2xl"
            >
                {/* Background Video Implementation */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <video 
                        autoPlay 
                        muted 
                        loop 
                        playsInline 
                        className="w-full h-full object-cover brightness-[0.4] transition-opacity duration-1000 scale-105"
                    >
                        <source src="/1.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/80"></div>
                </div>

                {/* Internal Decorative Elements */}
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                    <div className="text-[6px] font-display tracking-[0.4em] text-white">0x_LUX_PROTOCOL</div>
                </div>
                <div className="absolute bottom-0 left-0 p-4 opacity-10 pointer-events-none rotate-180">
                    <div className="text-[6px] font-display tracking-[0.4em] text-white">SECURED_SYSTEM</div>
                </div>

                {/* Luxury Backdrop Accent */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/[0.02] blur-[80px] rounded-full pointer-events-none animate-pulse" />

                <Perspective3D strength={5}>
                    <motion.div 
                         initial={{ opacity: 0, y: 20 }}
                         whileInView={{ opacity: 1, y: 0 }}
                         transition={{ delay: 0.2, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                         className="relative z-10 px-6 sm:px-10"
                     >
                        <h2 className="typography-hero text-xl md:text-2xl lg:text-3xl text-white mb-8 max-w-2xl mx-auto leading-[1.3] lowercase">
                            {config.aboutBio}
                        </h2>
                        <div className="flex flex-col items-center gap-4">
                             <motion.button 
                                 onClick={() => openResume()}
                                 whileHover={{ scale: 1.05 }}
                                 whileTap={{ scale: 0.95 }}
                                 className="px-10 py-4 bg-white text-black rounded-full font-display font-medium text-[9px] tracking-[0.3em] uppercase shadow-2xl transition-all duration-700"
                            >
                                VIEW_CREDENTIALS
                            </motion.button>
                            <span className="text-[7px] uppercase tracking-[0.4em] text-white/20">authorized access only</span>
                        </div>
                    </motion.div>
                </Perspective3D>
            </motion.div>

            <Stats />
            
            <div className="neuro-container mb-24 md:mb-32 space-y-12 md:space-y-20">
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-center"
                >
                    <div className="h-px w-12 bg-white/5 mx-auto mt-6"></div>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 lg:gap-8">
                    {capabilityCategories.map((cat, idx) => (
                        <Perspective3D key={idx} strength={15}>
                            <motion.button 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                onClick={() => handleCategoryClick(cat.label)}
                                onMouseEnter={(e) => playHover(e)}
                                className="group/card relative w-full text-left outline-none"
                            >
                                <div className="p-6 rounded-[1.5rem] border border-white/[0.03] bg-[#0A0A0A] group-hover/card:bg-white/[0.02] group-hover/card:border-white/20 transition-all duration-1000 flex items-center justify-between overflow-hidden shadow-[0_20px_40px_-10px_rgba(0,0,0,0.8)]">
                                    {/* Technical Grid background */}
                                    <div className="absolute inset-0 opacity-[0.02] pointer-events-none neural-grid group-hover/card:opacity-[0.05] transition-opacity duration-1000"></div>
                                    
                                    <div className="relative z-10 flex items-center gap-5">
                                        <div className="w-10 h-10 bg-white/[0.03] border border-white/5 flex items-center justify-center rounded-xl text-white/20 group-hover/card:text-accent group-hover/card:scale-110 transition-all duration-700">
                                            {cat.icon}
                                        </div>
                                        <div>
                                            <p className="text-[6px] font-mono tracking-[0.4em] text-white/10 mb-1">ID_ARCH.0{idx+1}</p>
                                            <h4 className="text-[10px] font-display font-black tracking-[0.4em] text-white/40 uppercase group-hover/card:text-white transition-colors duration-700">{cat.label}</h4>
                                        </div>
                                    </div>

                                    <div className="relative z-10 text-white/10 group-hover/card:text-accent group-hover/card:translate-x-1 transition-all duration-700">
                                        <span className="text-xs">→</span>
                                    </div>
                                </div>
                            </motion.button>
                        </Perspective3D>
                    ))}
                </div>
            </div>
            
             <div className="w-full h-[300px] sm:h-[400px] mb-12 md:mb-20 relative flex items-center justify-center bg-white/[0.01] rounded-[2rem] md:rounded-[3rem] border border-white/5 overflow-hidden mx-auto neuro-container group">
                 <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                 <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 2 }}
                    className="w-full h-full relative z-10"
                 >
                    <TagCloud onTagClick={handleSkillClick} />
                 </motion.div>
                 <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[7px] font-display font-medium text-white/5 uppercase tracking-[0.8em] pointer-events-none text-center">TACTICAL_CLUSTERS</div>
            </div>

            <ToolkitModal isOpen={!!selectedSkill} onClose={() => setSelectedSkill(null)} skill={selectedSkill || ''} />
        </Section>
    );
};

export default About;
