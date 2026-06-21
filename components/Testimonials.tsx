import React from 'react';
import Section from './Section';
import { QuoteIcon } from './icons';
import { useStore } from '../store/useStore';
import { Testimonial } from '../types';

const TestimonialCard: React.FC<{ item: Testimonial }> = ({ item }) => (
    <div className="bg-white/[0.02] backdrop-blur-md border border-white/5 p-6 rounded-[2rem] w-[260px] md:w-[320px] flex-shrink-0 mx-3 relative overflow-hidden group hover:border-white/20 transition-all duration-700">
        <QuoteIcon size={24} className="absolute top-4 right-4 text-white/5 group-hover:text-white/10 transition-colors" />
        <p className="text-white/40 text-xs italic mb-4 relative z-10 leading-relaxed line-clamp-4">"{item.text}"</p>
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 font-display font-medium text-[10px]">
                {item.name.charAt(0)}
            </div>
            <div>
                <h4 className="text-white/80 font-display font-medium text-[9px] uppercase tracking-wider">{item.name}</h4>
                <p className="text-white/20 text-[7px] font-display uppercase tracking-[0.2em]">{item.role}, {item.company}</p>
            </div>
        </div>
    </div>
);

const Testimonials: React.FC = () => {
    const { testimonials } = useStore();

    if (testimonials.length === 0) return null;

    return (
        <div className="py-12 overflow-hidden bg-background-primary relative">
             <div className="container neuro-container mb-8">
                <h2 className="text-2xl font-black text-center text-text-primary uppercase tracking-tighter">Echoes of Collaboration</h2>
            </div>
            
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background-primary to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background-primary to-transparent z-10"></div>

            <div className="flex animate-scroll hover:pause-animation">
                {/* Loop enough times to fill screen width */}
                {[...testimonials, ...testimonials, ...testimonials, ...testimonials].map((t, i) => (
                    <TestimonialCard key={`${t.id}-${i}`} item={t} />
                ))}
            </div>

            <style>{`
                @keyframes scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-scroll {
                    display: flex;
                    width: max-content;
                    animation: scroll 30s linear infinite;
                }
                .hover\\:pause-animation:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </div>
    );
};

export default Testimonials;