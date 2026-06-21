import React, { useRef } from 'react';
import { use3dCardEffect } from '../hooks/use3dCardEffect';
import { XIcon, DownloadIcon, EyeIcon, RefreshIcon } from './icons';
import { useSoundEffects } from '../hooks/useSoundEffects';

interface ResumeViewerProps {
    isOpen: boolean;
    onClose: () => void;
}

const ResumeViewer: React.FC<ResumeViewerProps> = ({ isOpen, onClose }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const { playClick, playClose } = useSoundEffects();

    use3dCardEffect(cardRef, undefined, true, { 
        maxRotation: 8, 
        scale: 1, 
        perspective: 1500 
    });

    if (!isOpen) return null;

    const handleClose = () => {
        playClose();
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 animate-in fade-in">
            <button 
                onClick={handleClose}
                className="absolute top-8 right-8 p-4 bg-background-secondary rounded-full text-text-primary hover:bg-accent/10 hover:text-accent transition-all z-50 border border-glass-border shadow-2xl"
            >
                <XIcon size={32} />
            </button>

            <div 
                ref={cardRef}
                className="relative w-full max-w-4xl h-[90vh] bg-background-primary border border-glass-border rounded-[3rem] shadow-[0_0_100px_rgba(0,0,0,0.8)] transform-style-3d group overflow-hidden holographic-overlay"
            >
                {/* Holographic Scanlines */}
                <div className="absolute inset-0 pointer-events-none z-40 opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
                
                {/* Animated Beam */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-accent/30 shadow-[0_0_15px_var(--accent-hsl)] animate-[hologramScan_4s_linear_infinite] z-50 pointer-events-none opacity-50"></div>

                {/* Header Overlay */}
                <div className="absolute top-0 left-0 right-0 h-24 bg-background-secondary/80 border-b border-glass-border rounded-t-[3rem] flex items-center justify-between px-10 z-30 backdrop-blur-2xl">
                    <div className="flex items-center gap-4">
                         <div className="flex gap-2">
                             <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
                             <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
                             <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
                         </div>
                         <span className="ml-6 font-black text-[10px] uppercase tracking-[0.4em] text-accent opacity-80 flex items-center gap-3">
                            <RefreshIcon size={14} className="animate-spin-slow" />
                            Synchronizing Hologram Preview v4.2
                         </span>
                    </div>
                    <a 
                        href="/awais-ali-cv.pdf" 
                        target="_blank"
                        onClick={playClick}
                        className="btn-neuro flex items-center gap-3"
                    >
                        <DownloadIcon size={18} /> 
                        <span>External Access</span>
                    </a>
                </div>

                {/* Content Hub */}
                <div className="w-full h-full pt-24 rounded-b-[3rem] overflow-hidden bg-background-tertiary/40 relative">
                    <iframe 
                        src="/awais-ali-cv.pdf" 
                        className="w-full h-full relative z-10 mix-blend-screen opacity-90 filter hue-rotate-[10deg] brightness-110" 
                        title="Resume Projection"
                    />
                    
                    {/* Visual Loading Engine */}
                    <div className="absolute inset-0 pt-24 flex items-center justify-center pointer-events-none bg-background-primary -z-0">
                        <div className="text-center space-y-6">
                            <EyeIcon size={64} className="mx-auto text-accent/30 animate-pulse"/>
                            <p className="font-black text-[10px] tracking-[0.8em] text-accent/40 uppercase">Establishing Neural Link...</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <style>{`
                @keyframes hologramScan {
                    0% { top: 0; }
                    100% { top: 100%; }
                }
                .animate-spin-slow {
                    animation: spin 8s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default ResumeViewer;
