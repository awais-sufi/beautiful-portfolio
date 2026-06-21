import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const stats = [
    { label: 'Years Experience', value: 5, suffix: '+' },
    { label: 'Projects Completed', value: 30, suffix: '+' },
    { label: 'Research Papers', value: 4, suffix: '' },
    { label: 'Contributions', value: 500, suffix: '+' }
];

const Counter: React.FC<{ target: number; suffix: string; duration?: number }> = ({ target, suffix, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const [ref, isVisible] = useScrollAnimation({ triggerOnce: true });
    
    useEffect(() => {
        if (!isVisible) return;

        let startTime: number | null = null;
        
        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);
            
            // Ease out quart
            const ease = 1 - Math.pow(1 - percentage, 4);
            
            setCount(Math.floor(target * ease));

            if (progress < duration) {
                requestAnimationFrame(animate);
            } else {
                setCount(target);
            }
        };
        
        requestAnimationFrame(animate);
    }, [isVisible, target, duration]);

    return (
        <span ref={ref as React.RefObject<HTMLSpanElement>} className="font-mono">
            {count}{suffix}
        </span>
    );
};

const Stats: React.FC = () => {
    return (
        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 my-16 py-12 px-8 border-y border-glass-border/30 bg-background-secondary/10 relative overflow-hidden group rounded-[2rem]"
        >
            <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
                <video 
                    autoPlay 
                    muted 
                    loop 
                    playsInline 
                    className="w-full h-full object-cover scale-[1.2]"
                >
                    <source src="/4.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/60" />
            </div>
            
            {/* Background luxury detail */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/[0.03] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[3000ms] pointer-events-none" />
            
            {stats.map((stat, idx) => (
                <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.8 }}
                    className="text-center relative z-10"
                >
                    <div className="text-4xl md:text-5xl font-display text-white mb-3 tracking-tight">
                        <Counter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-[10px] text-text-secondary uppercase tracking-[0.3em] font-black opacity-60">
                        {stat.label}
                    </div>
                </motion.div>
            ))}
        </motion.div>
    );
};

export default Stats;