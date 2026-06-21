import React from 'react';
import { motion } from 'motion/react';
import Section from './Section';
import { useStore } from '../store/useStore';

const Experience: React.FC = () => {
    const { experiences } = useStore();

    const sortedExperiences = [...experiences].sort((a, b) => {
        const getYear = (dateStr: string) => parseInt(dateStr.split(' ')[0]) || 0;
        return getYear(b.date) - getYear(a.date);
    });

    return (
        <Section id="experience" title="Qualifications_Registry">
            <div className="absolute inset-0 z-0 opacity-[0.15] pointer-events-none overflow-hidden">
                <video 
                    autoPlay 
                    muted 
                    loop 
                    playsInline 
                    className="w-full h-full object-cover scale-[1.05]"
                >
                    <source src="/4.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-background-primary/80" />
            </div>
            <div className="max-w-5xl mx-auto py-8 px-6 relative z-10">
                <div className="space-y-10 md:space-y-16">
                    {sortedExperiences.map((item, i) => (
                        <motion.div 
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                            className="grid grid-cols-1 md:grid-cols-[1fr_2.5fr] gap-6 md:gap-20 border-t border-white/5 pt-12 group relative"
                        >
                            <div className="absolute top-0 right-0 h-px bg-accent/20 w-full scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-left" />
                            
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <span className="text-[8px] font-mono tracking-[0.4em] text-white/10 group-hover:text-accent transition-all duration-700">{item.date}</span>
                                    <div className="h-px flex-grow bg-white/[0.02] overflow-hidden relative">
                                         <div className="absolute inset-0 bg-accent/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-[10px] font-display font-black text-white/20 uppercase tracking-[0.4em] mb-1.5">{item.organization}</h3>
                                    <div className="text-[6px] font-mono tracking-[0.2em] text-white/5 uppercase">ACCESS_KEY.0x{item.id.slice(0,4)}</div>
                                </div>
                            </div>
                            
                            <div className="space-y-8">
                                <h4 className="text-3xl md:text-5xl lg:text-6xl font-display font-black text-white tracking-tighter leading-[0.9] lowercase group-hover:text-accent/90 transition-all duration-700">
                                    {item.title}
                                </h4>
                                <p className="text-xs md:text-sm text-white/30 leading-relaxed max-w-xl font-light tracking-tight group-hover:text-white/50 transition-colors duration-1000">
                                    {item.description}
                                </p>
                                <div className="flex items-center gap-10 pt-2 opacity-50">
                                    <div className="flex flex-col">
                                        <span className="text-[6px] text-white/10 uppercase tracking-widest mb-1.5">Classification</span>
                                        <span className="text-[9px] text-white/30 font-display uppercase tracking-widest">{item.type}</span>
                                    </div>
                                    <div className="w-px h-8 bg-white/5"></div>
                                    <div className="flex flex-col">
                                        <span className="text-[6px] text-white/10 uppercase tracking-widest mb-1.5">Status</span>
                                        <span className="text-[9px] text-accent/60 font-display uppercase tracking-[0.3em] font-black">Verified</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
};

export default Experience;