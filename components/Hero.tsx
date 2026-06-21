
import React from 'react';
import { motion } from 'motion/react';

const Hero: React.FC = () => {
    return (
        <section id="hero" className="relative h-svh w-full flex items-center justify-center bg-transparent overflow-hidden">
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <video 
                    autoPlay 
                    muted 
                    loop 
                    playsInline 
                    className="w-full h-full object-cover"
                >
                    <source src="/5.mp4" type="video/mp4" />
                </video>
            </div>
            



            <div className="absolute inset-0 z-[10] pointer-events-none p-4 md:p-10 overflow-hidden">
                <div className="w-full h-full border border-white/5 rounded-[2rem] md:rounded-[3rem] relative opacity-50">
                    <div className="absolute top-0 left-10 w-20 h-px bg-white/20"></div>
                    <div className="absolute bottom-0 right-10 w-20 h-px bg-white/20"></div>
                    <div className="absolute top-10 left-0 h-20 w-px bg-white/20"></div>
                    <div className="absolute bottom-10 right-0 h-20 w-px bg-white/20"></div>
                </div>
            </div>

            {/* Cinematic Scroll Indicator */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                transition={{ delay: 1, duration: 2 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 pointer-events-none z-20"
            >
                <div className="flex flex-col items-center gap-4">
                    <div className="w-px h-16 md:h-24 bg-gradient-to-b from-white/20 to-transparent relative overflow-hidden">
                        <motion.div 
                            animate={{ y: [0, 96] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                            className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-transparent via-white/50 to-transparent"
                        />
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
