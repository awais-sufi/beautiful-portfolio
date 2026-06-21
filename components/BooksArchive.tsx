import React from 'react';
import { motion } from 'motion/react';
import { BookOpenIcon, ExternalLinkIcon } from './icons';
import { useSoundEffects } from '../hooks/useSoundEffects';

const books = [
    {
        title: "Nexus Protocol",
        subtitle: "Zero to Building App",
        link: "https://zero-to-building-app-aarb2ym.gamma.site/#",
        description: "A foundational guide to rapid application synthesis and architectural design.",
        tags: ["System Architecture", "Rapid Prototyping"],
        color: "bg-blue-500/5",
        accent: "border-blue-500/10"
    },
    {
        title: "Synaptic Systems",
        subtitle: "Zero to Building Apps",
        link: "https://zero-to-building-apps-2zqvd3w.gamma.site/",
        description: "Scaling intelligence through distributed nodes and robust ecosystem mapping.",
        tags: ["Distributed Systems", "Scale"],
        color: "bg-emerald-500/5",
        accent: "border-emerald-500/10"
    },
    {
        title: "Pragmatic AI",
        subtitle: "The Art of Intelligence",
        link: "https://the-art-of-pragmatic-ai--5fq0n6b.gamma.site/",
        description: "Bridging human intuition with machine precision for ethical digital leadership.",
        tags: ["AI Ethics", "Decision Logic"],
        color: "bg-amber-500/5",
        accent: "border-amber-500/10"
    },
    {
        title: "Modern Synthesis",
        subtitle: "Building with AI",
        link: "https://building-with-ai-the-mod-1io9dlx.gamma.site/",
        description: "Navigating the frontier of generative logic and automated design systems.",
        tags: ["Generative Design", "Automation"],
        color: "bg-purple-500/5",
        accent: "border-purple-500/10"
    }
];

interface BooksArchiveProps {
    isSimple?: boolean;
}

const BooksArchive: React.FC<BooksArchiveProps> = ({ isSimple = false }) => {
    const { playClick, playHover } = useSoundEffects();

    return (
        <div className={`neuro-container ${isSimple ? 'py-12' : 'py-24 md:py-32'}`}>
            {!isSimple && (
                <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-10">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-6"
                    >
                        <span className="typography-caption opacity-40">Intelligence_Nexus</span>
                        <h3 className="typography-hero text-5xl md:text-6xl text-white tracking-tighter">Curated_Archives</h3>
                        <div className="h-0.5 w-12 bg-white/10 mt-4 group-hover:w-24 transition-all duration-1000"></div>
                    </motion.div>
                    
                    <div className="hidden lg:flex items-center gap-10 text-white/10">
                        <div className="flex flex-col items-end">
                            <span className="text-[7px] uppercase tracking-[0.6em] font-medium opacity-50">Status_Active</span>
                            <span className="text-[9px] uppercase tracking-[0.2em] font-light">Last Update 0x_24</span>
                        </div>
                        <BookOpenIcon size={20} className="animate-pulse" />
                    </div>
                </div>
            )}

            <div className={`grid grid-cols-1 ${isSimple ? 'lg:grid-cols-2' : 'md:grid-cols-2'} gap-6 lg:gap-10`}>
                {books.map((book, idx) => (
                    <motion.a
                        key={idx}
                        href={book.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 50, scale: 0.98 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ y: -8, transition: { duration: 0.4 } }}
                        onMouseEnter={(e) => playHover(e)}
                        onClick={() => playClick()}
                        className={`group relative block p-10 lg:p-14 rounded-[3.5rem] border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] transition-all duration-700 overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]`}
                    >
                        {/* Background Luxury Accent */}
                        <div className={`absolute top-0 right-0 p-12 opacity-0 group-hover:opacity-40 transition-all duration-1000 transform translate-x-10 group-hover:translate-x-0 ${book.color}`}>
                             <ExternalLinkIcon size={32} />
                        </div>
                        <div className={`absolute -top-20 -right-20 w-64 h-64 blur-[100px] rounded-full mix-blend-screen opacity-0 group-hover:opacity-10 transition-opacity duration-1000 ${book.color}`} />
                        
                        <div className="relative z-10 space-y-10">
                            <div className="flex gap-3">
                                {book.tags.map(tag => (
                                    <span key={tag} className="px-4 py-1.5 rounded-full bg-white/[0.02] text-[8px] uppercase tracking-[0.2em] text-white/30 border border-white/5 transition-colors group-hover:text-white group-hover:border-white/10">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            
                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-3xl md:text-4xl font-light text-white group-hover:translate-x-2 transition-transform duration-1000 uppercase leading-none tracking-tight">
                                        {book.title}
                                    </h4>
                                    <span className="text-[10px] text-white/50 uppercase tracking-[0.5em] font-medium italic block mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                        {book.subtitle}
                                    </span>
                                </div>
                                
                                <p className="text-base text-white/30 leading-relaxed max-w-sm font-light tracking-tight group-hover:text-white/70 transition-all duration-700">
                                    {book.description}
                                </p>
                            </div>
                            
                            <div className="pt-8 border-t border-white/5 flex items-center justify-between opacity-40 group-hover:opacity-100 transition-opacity duration-700">
                                <div className="flex items-center gap-6">
                                    <div className="w-10 h-[1px] bg-white transition-all duration-1000 group-hover:grow"></div>
                                    <span className="text-[10px] uppercase tracking-[0.4em] font-black">ACCEDE_MANUSCRIPT</span>
                                </div>
                                <span className="text-[7px] text-white/20">0x_LINK_SECURED</span>
                            </div>
                        </div>
                    </motion.a>
                ))}
            </div>
        </div>
    );
};

export default BooksArchive;
