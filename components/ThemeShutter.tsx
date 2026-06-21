import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../hooks/useTheme';

const ThemeShutter: React.FC = () => {
    const { isTransitioning, accentColor } = useTheme();

    return (
        <AnimatePresence>
            {isTransitioning && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-[9999] pointer-events-none flex flex-col justify-center items-center"
                >
                    {/* Dark Shutter Panels */}
                    <motion.div 
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        exit={{ scaleX: 0 }}
                        transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
                        className="absolute inset-0 bg-background-primary opacity-90 origin-left"
                    />
                    
                    {/* Luxury Scanning Bar */}
                    <motion.div 
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="h-full w-20 absolute top-0 left-0 blur-xl"
                        style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }}
                    />

                    {/* Centered Neural Ring */}
                    <motion.div 
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 0] }}
                        transition={{ duration: 0.6, times: [0, 0.7, 1] }}
                        className="w-64 h-64 border border-accent/30 rounded-full flex items-center justify-center relative"
                    >
                        <div className="w-full h-full border-t-2 border-accent rounded-full animate-spin"></div>
                        <span className="absolute text-accent text-[10px] font-black tracking-[0.5em] uppercase">Calibration</span>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ThemeShutter;
