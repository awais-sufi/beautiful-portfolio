import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDownIcon, SignalIcon, MicIcon, MicOffIcon } from './icons';

const CSSAccordion = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    
    const items = [
        { q: "What is a CSS-driven accordion?", a: "A fully accessible component using ARIA attributes and semantic HTML, ensuring screen readers can interpret the state correctly." },
        { q: "How does it work?", a: "It uses CSS transitions for height management and React state to handle accessibility attributes like aria-expanded." }
    ];

    return (
        <motion.div 
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", damping: 15 }}
            className="p-8 bg-[#F8F9FB] rounded-[24px] shadow-sm border border-black/[0.03] h-full flex flex-col"
        >
            <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] font-display font-black tracking-[0.3em] text-[#3B82F6] uppercase">Accessibility</span>
                <div className="w-2 h-2 rounded-full bg-[#3B82F6]" />
            </div>
            
            <h3 className="text-xl font-display text-gray-900 mb-6 font-bold tracking-tight">CSS-Driven Accordion</h3>
            
            <div className="space-y-3 flex-grow">
                {items.map((item, idx) => (
                    <div key={idx} className="border-b border-black/[0.05] pb-3 last:border-0">
                        <button 
                            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                            className="w-full flex items-center justify-between text-left py-2 group"
                        >
                            <span className={`text-sm font-medium transition-colors ${openIndex === idx ? 'text-[#3B82F6]' : 'text-gray-600 group-hover:text-gray-900'}`}>{item.q}</span>
                            <motion.div
                                animate={{ rotate: openIndex === idx ? 180 : 0 }}
                                transition={{ duration: 0.3 }}
                                className="text-gray-400"
                            >
                                <ChevronDownIcon size={16} />
                            </motion.div>
                        </button>
                        <AnimatePresence>
                            {openIndex === idx && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                                    className="overflow-hidden"
                                >
                                    <p className="text-xs text-gray-500 leading-relaxed pb-2">
                                        {item.a}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-black/[0.03] flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest font-bold">Protocol_Active</span>
            </div>
        </motion.div>
    );
};

const StatusToggles = () => {
    const [leftActive, setLeftActive] = useState(true);
    const [rightActive, setRightActive] = useState(false);

    return (
        <div className="p-8 bg-white rounded-[32px] shadow-sm border border-black/[0.02] h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] font-display font-black tracking-[0.3em] text-[#22C55E] uppercase">Interactions</span>
                <div className="flex gap-1">
                    <div className="w-1 h-1 rounded-full bg-black/10" />
                    <div className="w-1 h-1 rounded-full bg-black/10" />
                    <div className="w-1 h-1 rounded-full bg-black/10" />
                </div>
            </div>
            
            <h3 className="text-xl font-display text-gray-900 mb-8 font-bold tracking-tight">System Status Toggles</h3>
            
            <div className="grid grid-cols-1 gap-4">
                {/* Left Toggle: Cellular */}
                <button 
                    onClick={() => setLeftActive(!leftActive)}
                    className="group relative flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-all duration-300"
                >
                    <div className="flex items-center gap-4">
                        <div className={`p-2.5 rounded-xl transition-colors ${leftActive ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-gray-200 text-gray-400'}`}>
                            <SignalIcon size={18} />
                        </div>
                        <div className="text-left">
                            <p className="text-[10px] font-display font-black text-gray-400 uppercase tracking-widest mb-0.5">Cellular</p>
                            <p className={`text-sm font-bold tracking-tight ${leftActive ? 'text-gray-900' : 'text-gray-400'}`}>5G Network</p>
                        </div>
                    </div>
                    <div className={`w-10 h-5 rounded-full p-1 transition-colors duration-300 ${leftActive ? 'bg-[#10B981]' : 'bg-gray-200'}`}>
                        <motion.div 
                            animate={{ x: leftActive ? 20 : 0 }}
                            className="w-3 h-3 bg-white rounded-full shadow-sm"
                        />
                    </div>
                </button>

                {/* Right Toggle: Recording */}
                <button 
                    onClick={() => setRightActive(!rightActive)}
                    className="group relative flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-all duration-300"
                >
                    <div className="flex items-center gap-4">
                        <div className={`p-2.5 rounded-xl transition-colors ${rightActive ? 'bg-[#EF4444]/10 text-[#EF4444]' : 'bg-gray-200 text-gray-400'}`}>
                            {rightActive ? <MicIcon size={18} /> : <MicOffIcon size={18} />}
                        </div>
                        <div className="text-left">
                            <p className="text-[10px] font-display font-black text-gray-400 uppercase tracking-widest mb-0.5">Recording</p>
                            <p className={`text-sm font-bold tracking-tight ${rightActive ? 'text-gray-900' : 'text-gray-400'}`}>{rightActive ? 'Live Audio' : 'Mic Off'}</p>
                        </div>
                    </div>
                    <div className={`w-10 h-5 rounded-full p-1 transition-colors duration-300 ${rightActive ? 'bg-[#EF4444]' : 'bg-gray-200'}`}>
                        <motion.div 
                            animate={{ x: rightActive ? 20 : 0 }}
                            className="w-3 h-3 bg-white rounded-full shadow-sm"
                        />
                    </div>
                </button>
            </div>
            
            <div className="mt-auto pt-10 flex items-center justify-center">
                <div className="px-6 py-2 rounded-full border border-black/5 bg-gray-50 text-[8px] font-mono text-gray-400 uppercase tracking-[0.3em] font-black group-hover:text-gray-900 transition-colors">
                    Hardware_Link.v2
                </div>
            </div>
        </div>
    );
};

const WorkSnippets = () => {
    const [isActivated, setIsActivated] = useState(false);

    return (
        <AnimatePresence mode="wait">
            {!isActivated ? (
                <motion.div 
                    key="locked"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02, filter: 'blur(20px)' }}
                    className="w-full flex items-center justify-center min-h-[350px] border border-white/[0.03] bg-white/[0.01] rounded-[2rem] relative overflow-hidden group"
                >
                    <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none">
                        <video autoPlay muted loop playsInline className="w-full h-full object-cover grayscale">
                            <source src="/2.mp4" type="video/mp4" />
                        </video>
                    </div>
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none neural-grid"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-accent/[0.02] rounded-full blur-[80px] pointer-events-none"></div>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="relative z-10 text-center space-y-6 p-8"
                    >
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-xl">
                                <div className="w-1 h-1 rounded-full bg-accent animate-pulse"></div>
                                <span className="text-[6px] font-mono tracking-[0.6em] text-white/30 uppercase font-bold">Protocol_Standby</span>
                            </div>
                            
                            <div className="space-y-1">
                                <h3 className="text-xl md:text-2xl font-display font-black text-white/90 tracking-tighter">Code Archive_Node.0x9</h3>
                                <p className="max-w-[280px] mx-auto text-white/20 text-[9px] uppercase font-mono tracking-[0.2em] leading-relaxed">
                                    Strategic design demonstrations and high-dimensional interface logic protocols.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-4">
                            <button 
                                onClick={() => setIsActivated(true)}
                                className="px-7 py-3 rounded-full border border-white/10 bg-white/[0.02] text-[7px] font-display font-black uppercase tracking-[0.5em] text-white hover:bg-white hover:text-black transition-all duration-700 hover:scale-105 active:scale-95 shadow-2xl"
                            >
                                <span className="relative z-10">Initialize_Protocol</span>
                            </button>
                            
                            <div className="flex items-center gap-4 opacity-10">
                                <div className="text-[5px] font-mono tracking-widest uppercase">AES_256_V3</div>
                                <div className="w-1 h-1 rounded-full bg-white"></div>
                                <div className="text-[5px] font-mono tracking-widest uppercase">PAKISTAN_NODE_ACTIVE</div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            ) : (
                <motion.div 
                    key="active"
                    initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 w-full"
                >
                    <CSSAccordion />
                    <StatusToggles />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default WorkSnippets;
