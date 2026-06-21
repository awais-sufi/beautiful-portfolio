"use client"
import React, { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, animate } from 'framer-motion'
import { cn } from '../../lib/utils';

export interface PricingPlan {
    name: string;
    monthlyPrice: number;
    yearlyPrice: number;
    features: string[];
    isPopular?: boolean;
    accent: string;
    rotation?: number;
}

interface PricingProps {
    title?: string;
    plans: PricingPlan[];
    className?: string;
}

// Counter Component
const Counter = ({ from, to }: { from: number; to: number }) => {
    const nodeRef = useRef<HTMLSpanElement>(null);
    React.useEffect(() => {
        const node = nodeRef.current;
        if (!node) return;
        const controls = animate(from, to, {
            duration: 1,
            onUpdate(value) {
                node.textContent = value.toFixed(0);
            },
        });
        return () => controls.stop();
    }, [from, to]);
    return <span ref={nodeRef} />;
};

// Header Component
const PricingHeader = ({ title }: { title: string }) => (
    <div className="text-center mb-16 sm:mb-24 relative z-10">
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block"
        >
            <span className="typography-caption mb-6 inline-block">Investment Architecture</span>
            <h1 className="typography-hero text-6xl sm:text-8xl lg:text-[10rem] text-white tracking-tighter leading-[0.8] mb-8">
                {title}
            </h1>
            <motion.div
                className="h-[2px] bg-white/20 mx-auto w-48"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 1.5 }}
            />
        </motion.div>
    </div>
);

// Toggle Component
const PricingToggle = ({ isYearly, onToggle }: { isYearly: boolean; onToggle: () => void }) => (
    <div className="flex justify-center items-center gap-12 mb-24 relative z-10">
        <button 
            onClick={() => !isYearly && onToggle()}
            className={`transition-all duration-700 font-display font-medium text-[10px] tracking-[0.4em] uppercase ${!isYearly ? 'text-white' : 'text-white/20 hover:text-white/40'}`}
        >
            Standard Term
        </button>
        <motion.button
            className="w-16 h-8 bg-white/[0.03] border border-white/5 rounded-full p-1.5 relative overflow-hidden group/toggle"
            onClick={onToggle}
        >
            <motion.div
                className="w-4 h-4 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                animate={{ x: isYearly ? 32 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />
        </motion.button>
        <button 
            onClick={() => isYearly && onToggle()}
            className={`transition-all duration-700 font-display font-medium text-[10px] tracking-[0.4em] uppercase ${isYearly ? 'text-white' : 'text-white/20 hover:text-white/40'}`}
        >
            Annual Protocol
        </button>
    </div>
);

// Background Effects Component
const BackgroundEffects = () => (
    <>
        <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-accent/30 rounded-full blur-[1px]"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: [0, -40, 0],
                        opacity: [0.1, 0.5, 0.1],
                        scale: [1, 1.5, 1],
                    }}
                    transition={{
                        duration: 4 + Math.random() * 3,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
            ))}
        </div>
        <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "24px 24px"
        }} />
    </>
);

import { GlowCard } from './spotlight-card';

// ... existing code ...

// Pricing Card Component
const PricingCard = ({
    plan,
    isYearly,
    index
}: {
    plan: PricingPlan;
    isYearly: boolean;
    index: number
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springConfig = { damping: 15, stiffness: 150 };
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), springConfig);

    const currentPrice = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
    const previousPrice = !isYearly ? plan.yearlyPrice : plan.monthlyPrice;

    // Filter features: remove 3rd feature as requested
    const filteredFeatures = plan.features.filter((_, i) => i !== 2);

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            style={{
                rotateX,
                rotateY,
                perspective: 1000,
            }}
            className="w-full h-full"
        >
            <GlowCard 
                customSize 
                className="w-full min-h-[450px] bg-black/40 border border-white/10 rounded-2xl shadow-none hover:border-white/30 transition-all duration-300"
                glowColor={plan.name === 'Pro' ? 'blue' : plan.name === 'Starter' ? 'red' : 'purple'}
            >
                <div className="relative z-10 p-4">
                    {/* Price Badge */}
                    <div className="flex items-baseline gap-2 mb-8">
                        <span className="text-5xl font-display font-bold text-white">$<Counter from={previousPrice} to={currentPrice} /></span>
                        <span className="text-white/40 font-mono text-sm uppercase tracking-widest">/{isYearly ? 'year' : 'month'}</span>
                    </div>

                    {/* Plan Name */}
                    <div className="mb-10">
                        <h3 className="text-3xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                            {plan.name}
                            {plan.isPopular && (
                                <span className="bg-accent text-[10px] font-mono px-2 py-0.5 rounded text-white tracking-tight uppercase">Best Value</span>
                            )}
                        </h3>
                    </div>

                    {/* Features List */}
                    <div className="space-y-4 mb-12">
                        {filteredFeatures.map((feature, i) => (
                            <motion.div
                                key={feature}
                                className="flex items-center gap-4 text-white/60 text-sm font-medium"
                            >
                                <span className="text-white font-bold opacity-30">•</span>
                                <span>{feature}</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <motion.button
                        className="w-full py-5 rounded-full bg-white text-black font-display font-bold text-sm hover:bg-black hover:text-white border border-white/10 transition-all duration-500 tracking-tight"
                    >
                        GET STARTED
                    </motion.button>
                </div>
            </GlowCard>
        </motion.div>
    );
};

// Main Container Component
export const PricingContainer = ({ title = "Pricing Plans", plans, className = "" }: PricingProps) => {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <div className={`min-h-screen bg-transparent p-4 sm:p-6 lg:p-8 relative overflow-hidden rounded-[12px] ${className}`}>
            <PricingHeader title={title} />
            <PricingToggle isYearly={isYearly} onToggle={() => setIsYearly(!isYearly)} />
            <BackgroundEffects />

            <div className="w-[100%] max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
                {plans.map((plan, index) => (
                    <PricingCard
                        key={plan.name}
                        plan={plan}
                        isYearly={isYearly}
                        index={index}
                    />
                ))}
            </div>
        </div>
    );
};
