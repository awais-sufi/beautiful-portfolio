import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Section from './Section';
import Perspective3D from './Perspective3D';
import { BookOpenIcon, DownloadIcon, XIcon } from './icons';

const books = [
    {
        title: "100 Days Journey LUX",
        subtitle: "Developer Evolution",
        fileName: "100_days_journey_FS_Ferdows_LUX_v2.pdf",
        description: "A comprehensive roadmap from foundational logic to high-dimensional spatial engineering.",
        tag: "JOURNAL_LOG"
    },
    {
        title: "AI Web Toolkit",
        subtitle: "100 Prompts Edition",
        fileName: "AI_Web_Toolkit_100_Prompts_Developer_Edition_Fs_Ferdows.pdf",
        description: "Curated interaction logic and structural prompts for modern AI-integrated web architecture.",
        tag: "LOGIC_CORE"
    },
    {
        title: "Web Toolkit LUXURY",
        subtitle: "The Aesthetic Protocol",
        fileName: "AI_Web_Toolkit_LUXURY_EDITION.pdf",
        description: "Deep dive into quiet-luxury design principles, motion engineering, and refined UX systems.",
        tag: "DESIGN_SPEC"
    },
    {
        title: "World Class Developer",
        subtitle: "Global Engineering v2",
        fileName: "AI_Web_Toolkit_World_Class_Developer_Book_Fs_Ferdows_v2.pdf",
        description: "Advanced engineering practices for building resilient, scalable, and distinguished digital platforms.",
        tag: "TECH_STACK"
    },
    {
        title: "UI/UX Design Protocol",
        subtitle: "Design Engineering",
        fileName: "UI:UX Book.html",
        videoUrl: "UI:UX Book.mp4",
        description: "An immersive exploration of spatial engineering and luxury design tokens in modern interfaces.",
        tag: "DESIGN_CORE"
    }
];

// Book Card Component

const BookCard = ({ book, index, onOpen }: { book: typeof books[0] | any, index: number, onOpen: (file: string) => void }) => {
    const isHtml = book.fileName.endsWith('.html');
    return (
        <Perspective3D strength={10}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative h-[360px] flex flex-col"
            >
                {/* Visual Cover Representation */}
                <div className="absolute inset-x-2 top-0 h-32 bg-gradient-to-b from-white/[0.05] to-transparent rounded-t-[1.5rem] -z-10 group-hover:bg-accent/5 transition-all duration-1000" />
                
                <div className="flex-grow bg-[#0A0A0A] border border-white/[0.04] group-hover:border-white/10 rounded-[1.5rem] p-6 flex flex-col justify-between overflow-hidden relative transition-all duration-1000 shadow-2xl">
                    {/* Immersive Video background if available */}
                    {book.videoUrl && (
                        <div className="absolute inset-0 opacity-[0.05] group-hover:opacity-[0.12] transition-opacity duration-1000 pointer-events-none overflow-hidden grayscale">
                            <video autoPlay muted loop playsInline className="w-full h-full object-cover scale-[1.2] group-hover:scale-100 transition-transform duration-[3s]">
                                <source src={book.videoUrl} type="video/mp4" />
                            </video>
                        </div>
                    )}

                    {/* Interior Decorative Grid */}
                    <div className="absolute inset-0 opacity-[0.02] neural-grid group-hover:opacity-[0.04] transition-opacity duration-1000 pointer-events-none" />
                    
                    {/* Top Section */}
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-center text-white/20 group-hover:text-accent group-hover:scale-105 transition-all duration-700">
                                <BookOpenIcon size={14} />
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-[5px] font-mono tracking-[0.4em] text-white/10 uppercase group-hover:text-white/40 transition-colors">NODE.0{index + 1}</span>
                                <div className="h-px w-3 bg-white/5 mt-1.5 group-hover:w-6 transition-all"></div>
                            </div>
                        </div>
                        
                        <div className="space-y-1.5">
                            <span className="text-[6px] font-mono tracking-[0.5em] text-accent/50 uppercase font-black group-hover:text-accent transition-colors">{book.tag}</span>
                            <h3 className="text-xl font-display font-black text-white/90 leading-tight group-hover:text-white tracking-tighter transition-colors">
                                {book.title}
                            </h3>
                            <p className="text-[8px] font-display font-bold text-white/20 uppercase tracking-[0.3em]">{book.subtitle}</p>
                        </div>
                    </div>

                    {/* Bottom Section */}
                    <div className="relative z-10 space-y-6">
                        <p className="text-[10px] text-white/30 leading-relaxed font-light tracking-tight max-w-[95%]">
                            {book.description}
                        </p>
                        
                        <div className="flex items-center gap-2">
                            <button 
                                onClick={() => onOpen(`/${book.fileName}`)} 
                                className="flex-grow py-3 rounded-lg border border-white/5 bg-white/[0.01] hover:bg-white hover:text-black text-[8px] font-display font-black uppercase tracking-[0.4em] text-white/40 transition-all duration-700 flex items-center justify-center gap-2 group/btn overflow-hidden relative"
                            >
                                <span className="relative z-10">{isHtml ? 'Launch' : 'Read'}</span>
                                <div className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-700"></div>
                            </button>
                            {!isHtml && (
                                <a 
                                    href={`/${book.fileName}`} 
                                    download
                                    className="p-3 rounded-lg border border-white/5 bg-white/[0.01] hover:border-white/20 hover:text-white text-white/10 transition-all duration-700"
                                >
                                    <DownloadIcon size={14} />
                                </a>
                            )}
                        </div>
                    </div>

                    
                    {/* Luxury Animated Glow */}
                    <div className="absolute -bottom-1/2 -right-1/2 w-[150%] h-[150%] bg-accent/[0.02] group-hover:bg-accent/[0.05] blur-[120px] transition-all duration-1000 opacity-0 group-hover:opacity-100 rounded-full -rotate-12" />
                </div>
            </motion.div>
        </Perspective3D>
    );
};

const Books: React.FC = () => {
    const [activePdf, setActivePdf] = React.useState<string | null>(null);
    const [isTheaterMode, setIsTheaterMode] = React.useState(false);

    return (
        <Section id="books" title="Knowledge_Repository">
            {/* Background Texture for Section uniqueness */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.25] mix-blend-overlay overflow-hidden">
                <video 
                    autoPlay 
                    muted 
                    loop 
                    playsInline 
                    className="w-full h-full object-cover scale-[1.05] brightness-[0.3]"
                >
                    <source src="/1.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-background-primary/90" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 md:mb-20 space-y-4"
                >
                    <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-white/5 bg-white/[0.01] backdrop-blur-md">
                        <div className="w-1 h-1 rounded-full bg-accent animate-pulse"></div>
                        <span className="text-[7px] font-mono tracking-[0.5em] text-white/40 uppercase">COLLECTED_WORKS_V2.0</span>
                    </div>
                    <h2 className="typography-hero text-2xl md:text-3xl text-white/90 lowercase leading-[0.8]">The Distinguished_Library</h2>
                    <p className="max-w-md mx-auto text-white/20 text-[10px] font-light tracking-tight leading-relaxed">
                        Strategic documentation synthesized for elite engineers and high-performance product teams.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {books.map((book, idx) => (
                        <BookCard key={idx} book={book} index={idx} onOpen={setActivePdf} />
                    ))}
                </div>
                
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-32 pt-12 border-t border-white/[0.03] text-center"
                >
                    <div className="flex flex-col items-center gap-6">
                        <div className="flex items-center gap-8 opacity-10">
                            <div className="text-[7px] font-mono tracking-widest uppercase">ENCRYPTED_ASSETS</div>
                            <div className="w-1 h-1 rounded-full bg-white"></div>
                            <div className="text-[7px] font-mono tracking-widest uppercase">PDF_FORMAT_OPTIMIZED</div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Embedded PDF Viewer Modal */}
            <AnimatePresence>
                {activePdf && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6 lg:p-12 bg-black/98 backdrop-blur-3xl"
                    >
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 60 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 60 }}
                            transition={{ type: "spring", damping: 30, stiffness: 150 }}
                            className="w-full h-full bg-[#050505] border border-white/5 rounded-none md:rounded-[3rem] overflow-hidden relative shadow-[0_0_120px_rgba(0,0,0,1)] flex flex-col lg:flex-row"
                        >
                            {/* Scanning Effect Overlay */}
                            <motion.div 
                                initial={{ top: "-10%" }}
                                animate={{ top: "110%" }}
                                transition={{ duration: 2, ease: "linear", repeat: Infinity }}
                                className="absolute left-0 right-0 h-px bg-accent/20 z-[60] pointer-events-none"
                            />

                            {/* Modal Header (Mobile Only) */}
                            <div className="lg:hidden h-16 flex items-center justify-between px-6 border-b border-white/5 bg-black/50 backdrop-blur-md z-50">
                                <span className="text-[9px] font-mono tracking-[0.4em] text-accent font-black uppercase">DATA_STREAM</span>
                                <button onClick={() => setActivePdf(null)} className="p-2 text-white/40 hover:text-white transition-colors">
                                    <XIcon size={20} />
                                </button>
                            </div>

                            {/* Sidebar - "The Snippets" */}
                            <div className={`border-r border-white/5 flex flex-col bg-black/40 relative z-50 transition-all duration-700 overflow-hidden ${isTheaterMode ? 'w-0 opacity-0 pointer-events-none' : 'w-full lg:w-[320px] xl:w-[400px] opacity-100'}`}>
                                <div className="p-8 space-y-10">
                                    {/* Desktop Close */}
                                    <div className="hidden lg:flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                                            <span className="text-[10px] font-mono tracking-[0.5em] text-white/30 uppercase">ARCHIVE_NODE.0x9</span>
                                        </div>
                                        <button 
                                            onClick={() => setActivePdf(null)}
                                            className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center text-white/20 hover:text-white hover:bg-white/5 transition-all"
                                        >
                                            <XIcon size={14} />
                                        </button>
                                    </div>

                                    <div className="space-y-6">
                                        <h3 className="text-2xl font-display font-black text-white/90 tracking-tighter">
                                            {books.find(b => `/${b.fileName}` === activePdf)?.title}
                                        </h3>
                                        <p className="text-[11px] text-white/20 font-mono tracking-[0.2em] leading-relaxed uppercase">
                                            {books.find(b => `/${b.fileName}` === activePdf)?.description}
                                        </p>
                                    </div>

                                    <div className="h-px w-12 bg-white/5"></div>

                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between">
                                            <p className="text-[8px] font-mono tracking-[0.6em] text-accent uppercase font-black">Archive_Snippets</p>
                                            <button 
                                                onClick={() => setIsTheaterMode(true)}
                                                className="text-[7px] font-mono text-white/20 hover:text-white transition-colors flex items-center gap-2 group/sm"
                                            >
                                                THEATER_MODE <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                                            </button>
                                        </div>
                                        <div className="space-y-3">
                                            {[
                                                { label: "PROTOCOL_TYPE", val: "Industrial_v2" },
                                                { label: "ACCESS_LEVEL", val: "Sovereign" },
                                                { label: "DATA_PARITY", val: "Synced" }
                                            ].map((snippet, sIdx) => (
                                                <div key={sIdx} className="p-3 rounded-lg border border-white/5 bg-white/[0.02] group/s transition-all">
                                                    <p className="text-[6px] font-mono text-white/10 uppercase tracking-widest">{snippet.label}</p>
                                                    <p className="text-[10px] font-display font-bold text-white/40 group-hover/s:text-white transition-colors uppercase tracking-widest">
                                                        {snippet.val}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="pt-8 space-y-4">
                                        <a 
                                            href={activePdf || '#'}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full py-4 rounded-xl border border-accent/20 bg-accent/5 text-[8px] font-display font-black text-accent uppercase tracking-[0.4em] flex items-center justify-center gap-3 hover:bg-accent hover:text-black transition-all duration-500 shadow-[0_10px_20px_rgba(0,0,0,0.2)]"
                                        >
                                            Launch Full Snippet ↗
                                        </a>

                                        <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.02] space-y-3">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[7px] font-mono text-white/20 uppercase tracking-widest">SYSTEM_HASH</span>
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-500/40"></div>
                                            </div>
                                            <p className="text-[9px] font-mono text-white/30 truncate">ox5f9e_8892_aa12_f00d</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-auto p-8 border-t border-white/5 hidden lg:block">
                                    <div className="flex items-center gap-4 text-[7px] font-mono text-white/10 tracking-[0.3em] uppercase">
                                        <span className="animate-spin">◌</span>
                                        PROCESSING_STREAMS
                                    </div>
                                </div>
                            </div>

                            {/* Main PDF Viewer Area */}
                            <div className="flex-grow relative bg-[#080808]">
                                {/* Technical UI Elements on Viewer */}
                                <div className="absolute top-4 right-4 z-50 flex gap-2 pointer-events-none opacity-20">
                                    <div className="px-3 py-1 rounded bg-black border border-white/10 text-[7px] font-mono text-white uppercase tracking-widest">NODE.VIEWER</div>
                                    <div className="px-3 py-1 rounded bg-black border border-white/10 text-[7px] font-mono text-white uppercase tracking-widest">GPU.STABLE</div>
                                </div>

                                {isTheaterMode && (
                                    <button 
                                        onClick={() => setIsTheaterMode(false)}
                                        className="absolute top-4 left-4 z-[70] px-4 py-2 rounded-lg bg-black/60 backdrop-blur-xl border border-white/10 text-[8px] font-mono font-black text-white/40 hover:text-white uppercase tracking-[0.3em] transition-all"
                                    >
                                        ← Restore_Interface
                                    </button>
                                )}

                                <iframe 
                                    src={`${activePdf}${activePdf?.endsWith('.html') ? '' : '#toolbar=0&navpanes=0&scrollbar=0'}`} 
                                    className="w-full h-full border-none transition-all duration-1000"
                                    title="PDF Reader Node"
                                />
                                
                                {/* Overlay to prevent accidental interactions and add luxury "glass" look */}
                                <div className="absolute inset-0 pointer-events-none border-[20px] lg:border-[40px] border-transparent shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]"></div>
                            </div>
                        </motion.div>
                        
                        {/* Backdrop Click */}
                        <div 
                            className="absolute inset-0 -z-10" 
                            onClick={() => setActivePdf(null)}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </Section>
    );
};

export default Books;
