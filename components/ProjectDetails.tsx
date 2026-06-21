
import React from 'react';
import { Project } from '../types';
import { GithubIcon, ExternalLinkIcon, ArrowUpIcon, LayersIcon, CpuIcon, GlobeIcon, XIcon } from './icons';
import { useSoundEffects } from '../hooks/useSoundEffects';
import Perspective3D from './Perspective3D';
import { motion } from 'motion/react';

interface ProjectDetailsProps {
    project: Project;
    onClose: () => void;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ project, onClose }) => {
    const { playClick, playHover } = useSoundEffects();

    return (
        <div className="bg-background-primary min-h-screen text-text-primary selection:bg-accent selection:text-white">
            {/* Cinematic Hero Section */}
            <div className="relative w-full h-[60vh] md:h-[75vh] overflow-hidden">
                <motion.div 
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
                    className="w-full h-full"
                >
                    <Perspective3D strength={10} className="w-full h-full">
                        <img 
                            src={project.imageUrl} 
                            alt={project.title} 
                            className="w-full h-full object-cover filter brightness-50"
                        />
                    </Perspective3D>
                </motion.div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-background-primary via-background-primary/20 to-transparent"></div>
                
                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-24 lg:p-32">
                    <div className="max-w-6xl mx-auto w-full">
                        <motion.div 
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="flex flex-wrap gap-3 mb-8 items-center"
                        >
                            <span className="px-6 py-2 bg-accent/20 border border-accent/40 text-accent rounded-full text-[9px] font-black uppercase tracking-[0.2em] backdrop-blur-xl shadow-2xl">
                                {project.category}
                            </span>
                            <div className="w-1 h-1 bg-white/20 rounded-full mx-2"></div>
                            {project.tags.map(tag => (
                                <span key={tag} className="px-6 py-2 bg-white/5 border border-white/10 text-white rounded-full text-[9px] font-black uppercase tracking-[0.2em] backdrop-blur-xl shadow-2xl">
                                    {tag}
                                </span>
                            ))}
                        </motion.div>
                        <Perspective3D strength={15}>
                            <motion.h1 
                                initial={{ y: 40, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.7, duration: 1.2 }}
                                className="text-5xl sm:text-7xl md:text-9xl font-black text-white mb-6 uppercase tracking-tighter leading-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                            >
                                {project.title}
                            </motion.h1>
                        </Perspective3D>
                    </div>
                </div>

                <button 
                    onClick={onClose}
                    className="absolute top-8 right-8 md:top-12 md:right-12 p-4 md:p-6 bg-white/5 hover:bg-red-500 hover:text-white rounded-full border border-white/10 transition-all duration-500 hover:scale-110 z-50 group"
                >
                    <XIcon size={24} className="group-hover:rotate-90 transition-transform duration-500" />
                </button>
            </div>

            {/* Premium Content Grid */}
            <div className="max-w-6xl mx-auto px-8 md:px-0 py-24 md:py-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 xl:gap-32">
                    
                    {/* Narrative Stream */}
                    <div className="lg:col-span-8 space-y-24 md:space-y-32">
                        <motion.section
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-10"
                        >
                            <div className="flex items-center gap-6">
                                <span className="text-[11px] font-black uppercase tracking-[0.6em] text-accent">01 // Logic_Flow</span>
                                <div className="h-px flex-grow bg-white/5"></div>
                            </div>
                            <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">Conceptual Overview</h3>
                            <p className="text-lg md:text-2xl text-text-secondary leading-relaxed md:leading-[1.8] font-medium tracking-tight">
                                {project.description}
                            </p>
                        </motion.section>
                        
                        <motion.section
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-12"
                        >
                            <div className="flex items-center gap-6">
                                <span className="text-[11px] font-black uppercase tracking-[0.6em] text-accent">02 // Sys_Architecture</span>
                                <div className="h-px flex-grow bg-white/5"></div>
                            </div>
                            <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">Tactical Infrastructure</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                                {[
                                    { id: 'client', label: 'Terminal Client', tech: 'React / Next.js', icon: <GlobeIcon size={24} />, color: 'blue' },
                                    { id: 'processing', label: 'Neural Engine', tech: 'Python_Runtime', icon: <CpuIcon size={24} />, color: 'purple' },
                                    { id: 'data', label: 'Quantum Ledger', tech: 'PostgreSQL / Vector', icon: <LayersIcon size={24} />, color: 'green' }
                                ].map((node, i) => (
                                    <div key={node.id} className="relative group p-10 bg-white/[0.02] border border-white/5 rounded-[2.5rem] hover:border-accent/40 transition-all duration-700 hover:bg-accent/[0.02] shadow-2xl overflow-hidden flex flex-col items-center text-center gap-6">
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <div className={`w-20 h-20 rounded-[2rem] bg-white/5 text-white flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-700`}>
                                            {node.icon}
                                        </div>
                                        <div className="space-y-2">
                                            <div className="font-black text-[13px] text-white uppercase tracking-widest">{node.label}</div>
                                            <div className="text-[10px] font-bold text-accent uppercase tracking-[0.2em] opacity-60">{node.tech}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.section>

                        <motion.section
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-12"
                        >
                            <div className="flex items-center gap-6">
                                <span className="text-[11px] font-black uppercase tracking-[0.6em] text-accent">03 // Vectors</span>
                                <div className="h-px flex-grow bg-white/5"></div>
                            </div>
                            <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">Integrated Features</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {['Real-time Pathfinding', 'Neural Optimization', 'Biometric Interface', 'Quantum Security'].map((feature, i) => (
                                    <div key={i} className="flex items-center gap-6 p-8 bg-white/[0.02] rounded-3xl border border-white/5 group hover:border-accent/30 transition-all duration-500">
                                        <div className="w-3 h-3 bg-accent rounded-full animate-pulse shadow-[0_0_15px_rgba(var(--accent-hsl),0.5)]"></div>
                                        <span className="text-lg text-text-primary font-black uppercase tracking-widest leading-none">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    </div>

                    {/* Elite Sidebar */}
                    <aside className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
                        <motion.div 
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1, duration: 1 }}
                            className="bg-white/5 backdrop-blur-3xl border border-white/10 p-12 rounded-[3.5rem] shadow-[-20px_50px_100px_rgba(0,0,0,0.5)] space-y-16"
                        >
                            <div className="space-y-8">
                                <h4 className="text-[11px] font-black text-accent uppercase tracking-[0.6em]">System Links</h4>
                                <div className="flex flex-col gap-4">
                                    {project.liveUrl && (
                                        <a 
                                            href={project.liveUrl} 
                                            target="_blank" 
                                            onClick={playClick}
                                            className="group flex items-center justify-between px-10 py-6 bg-accent text-white font-black rounded-3xl shadow-2xl hover:scale-[1.03] active:scale-95 transition-all duration-500 text-xs uppercase tracking-[0.3em]"
                                        >
                                            <div className="flex items-center gap-4">
                                                <ExternalLinkIcon size={20} />
                                                <span>Live Matrix</span>
                                            </div>
                                            <div className="p-2 bg-white/20 rounded-full group-hover:rotate-45 transition-transform">
                                                <ArrowUpIcon size={16} className="rotate-45" />
                                            </div>
                                        </a>
                                    )}
                                    {project.sourceUrl && (
                                        <a 
                                            href={project.sourceUrl} 
                                            target="_blank" 
                                            onClick={playClick}
                                            className="group flex items-center justify-between px-10 py-6 bg-white/5 border border-white/10 text-white font-black rounded-3xl hover:bg-white/10 hover:scale-[1.03] active:scale-95 transition-all duration-500 text-xs uppercase tracking-[0.3em]"
                                        >
                                            <div className="flex items-center gap-4">
                                                <GithubIcon size={20} />
                                                <span>Repository</span>
                                            </div>
                                            <ArrowUpIcon size={16} className="rotate-45 opacity-40 group-hover:opacity-100 transition-opacity" />
                                        </a>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-8">
                                <h4 className="text-[11px] font-black text-accent uppercase tracking-[0.6em]">Stack Orbit</h4>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="px-5 py-2.5 bg-white/5 border border-white/5 text-text-secondary rounded-xl text-[10px] font-black uppercase tracking-wider hover:border-accent/40 hover:text-accent transition-all cursor-default shadow-xl">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-8 border-t border-white/5">
                                <div className="flex items-center gap-5 mb-6">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Status: Verified</span>
                                </div>
                                <button onClick={onClose} className="text-[11px] font-black text-text-secondary uppercase tracking-[0.3em] hover:text-accent transition-colors flex items-center gap-4 group">
                                    <ArrowUpIcon size={16} className="-rotate-180 group-hover:-translate-y-1 transition-transform" /> 
                                    <span>Egress Subsystem</span>
                                </button>
                            </div>
                        </motion.div>
                    </aside>
                </div>
            </div>

            {/* Tactical Footer */}
            <div className="border-t border-white/5 py-32 mt-12 bg-background-secondary/40 relative overflow-hidden">
                <div className="absolute inset-0 neural-grid opacity-[0.03] pointer-events-none"></div>
                <div className="container mx-auto px-12 text-center relative z-10 space-y-12">
                     <div className="space-y-4">
                        <h4 className="text-[11px] font-black text-accent uppercase tracking-[0.8em]">End of Transmission</h4>
                        <p className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter max-w-2xl mx-auto">Project metadata synchronized with global matrix.</p>
                     </div>
                     <button onClick={onClose} className="inline-flex items-center gap-6 px-16 py-8 bg-white/5 border border-white/10 rounded-full text-xs font-black uppercase tracking-[0.5em] text-text-secondary hover:text-white hover:border-accent transition-all group">
                        <ArrowUpIcon size={20} className="-rotate-180 group-hover:-translate-y-2 transition-transform duration-500" /> Back to Archive
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetails;
