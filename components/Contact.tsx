import React, { useState } from 'react';
import { motion } from 'motion/react';
import Section from './Section';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { CopyIcon, CheckIcon, MailIcon, SendIcon, SparklesIcon } from './icons';
import MagneticButton from './MagneticButton';
import Confetti from './Confetti';
import Loader from './Loader';
import { LiquidButton } from './ui/liquid-glass-button';

const Contact: React.FC = () => {
    const { playClick, playOpen } = useSoundEffects();
    const [copied, setCopied] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [sent, setSent] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const email = "awais6javaid@gmail.com";

    const handleCopy = (e: React.MouseEvent) => {
        playClick(e);
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSendSimulation = () => {
        playClick();
        if (!formData.name || !formData.email) return;

        setIsSending(true);
        setTimeout(() => {
            setIsSending(false);
            setSent(true);
            playOpen();
            setShowConfetti(true);
            setFormData({ name: '', email: '', message: '' }); 
            setTimeout(() => setSent(false), 3000);
        }, 1800);
    };

    return (
        <Section id="contact" title="Neural Link">
            <Confetti trigger={showConfetti} onComplete={() => setShowConfetti(false)} />
            
            <div className="neuro-container relative py-10 rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl bg-black/40 backdrop-blur-md mb-12">
                {/* Background Video */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <video 
                        autoPlay 
                        muted 
                        loop 
                        playsInline 
                        className="w-full h-full object-cover opacity-[0.2] scale-[1.05]"
                    >
                        <source src="/3.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/30 to-transparent" />
                </div>

                <div className="relative z-10 flex flex-col lg:flex-row gap-10 lg:gap-16 items-center justify-between px-6 sm:px-10">
                    {/* Visual Bio Side */}
                    <div className="flex-1 space-y-6 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-white/30 text-[8px] font-display font-black uppercase tracking-[0.3em]">
                            <SparklesIcon size={10} /> Secure_Terminal_Active
                        </div>
                        <h2 className="typography-hero text-5xl md:text-7xl text-white leading-[0.85] lowercase tracking-tighter">
                            build <br/><span className="text-accent/30 italic">the_future.</span>
                        </h2>
                        <p className="text-[11px] md:text-xs text-white/30 leading-relaxed max-w-[280px] mx-auto lg:mx-0 font-light tracking-tight group-hover:text-white/50 transition-all duration-1000">
                            Building clean software experiences through practical engineering, learning, and focused execution.
                        </p>
                        
                        <div className="flex flex-col items-center lg:items-start gap-4">
                            <div className="flex flex-col sm:flex-row items-center gap-3 p-3 sm:pl-6 sm:pr-3 bg-white/[0.02] border border-white/5 rounded-[1.5rem] backdrop-blur-3xl transition-all hover:border-white/10 shadow-2xl group w-full sm:w-auto">
                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/20 group-hover:scale-105 transition-transform duration-500">
                                    <MailIcon size={14} />
                                </div>
                                <div className="flex flex-col text-center sm:text-left">
                                    <span className="text-[6px] font-display font-medium uppercase tracking-[0.4em] text-white/10 mb-0.5">Primary_Link</span>
                                    <span className="text-white/60 font-display font-black text-sm tracking-tight select-all">{email}</span>
                                </div>
                                <button
                                    onClick={handleCopy}
                                    className={`sm:ml-6 p-2.5 rounded-lg transition-all duration-500 ${
                                        copied 
                                        ? 'bg-white text-black' 
                                        : 'bg-white/5 text-white/40 hover:bg-white hover:text-black'
                                    }`}
                                >
                                    {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Form Matrix */}
                    <div className="flex-1 w-full max-w-md relative group">
                        <div className="relative glass-panel rounded-[2rem] p-6 sm:p-8 space-y-5 sm:space-y-6 border-white/5 bg-black/60 shadow-2xl overflow-hidden">
                             <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                                <span className="text-[10px] font-display tracking-widest text-white">MATRIX_0x3</span>
                            </div>
                            
                            <div className="space-y-1">
                                <span className="text-[8px] font-mono tracking-[0.5em] text-white/20 uppercase font-bold">Signal_Ingress</span>
                            </div>
                            
                            <div className="space-y-3 sm:space-y-4">
                                <div className="space-y-1">
                                    <label className="text-[6px] font-display font-black text-white/10 uppercase tracking-[0.4em] ml-1.5">Identity</label>
                                    <input 
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Identification" 
                                        className="w-full bg-white/[0.01] border border-white/5 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-white/10 transition-all font-light placeholder:text-white/5" 
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[6px] font-display font-black text-white/10 uppercase tracking-[0.4em] ml-1.5">Contact</label>
                                    <input 
                                        name="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Channel_Target" 
                                        className="w-full bg-white/[0.01] border border-white/5 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-white/10 transition-all font-light placeholder:text-white/5" 
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[6px] font-display font-black text-white/10 uppercase tracking-[0.4em] ml-1.5">Directive</label>
                                    <textarea 
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Content_Payload"
                                        rows={2}
                                        className="w-full bg-white/[0.01] border border-white/5 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-white/10 transition-all resize-none font-light placeholder:text-white/5" 
                                    />
                                </div>
                            </div>

                            <motion.button 
                                onClick={handleSendSimulation}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={isSending || sent || !formData.name || !formData.email}
                                className={`w-full h-12 sm:h-14 rounded-full font-display font-black text-[8px] tracking-[0.4em] uppercase transition-all duration-700 shadow-2xl ${sent ? 'bg-white text-black' : 'bg-white/5 text-white/20 border border-white/5 hover:bg-white hover:text-black'}`}
                            >
                                <div className="flex items-center justify-center gap-2.5">
                                    {isSending ? (
                                        <><Loader size="sm" /> <span>SYNCING</span></>
                                    ) : sent ? (
                                        <><CheckIcon size={12} /> <span>TRANSMITTED</span></>
                                    ) : (
                                        <><SendIcon size={12} /> <span>LAUNCH_PROTOCOL</span></>
                                    )}
                                </div>
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Contact;
