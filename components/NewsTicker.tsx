
import React from 'react';
import { NewspaperIcon } from './icons';

const newsItems = [
    "Gemini 1.5 Pro shows breakthrough reasoning capabilities in coding benchmarks.",
    "New Transformer architecture reduces inference cost by 40% using sparse attention.",
    "OpenAI releases improved safety guidelines for autonomous agents.",
    "Federated Learning adoption grows in healthcare for privacy-preserving AI.",
    "Generative Video models reach photorealistic consistency.",
    "Ethical AI Framework adopted by major tech consortium."
];

const NewsTicker: React.FC = () => {
    return (
        <div className="relative w-full overflow-hidden bg-background-secondary/50 border-y border-glass-border py-6 group cursor-default">
            <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="flex w-max animate-ticker hover:[animation-play-state:paused]">
                {/* Triple duplication for seamless loop */}
                {[...newsItems, ...newsItems, ...newsItems].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 mx-8 text-lg font-medium text-text-secondary whitespace-nowrap">
                        <NewspaperIcon size={16} className="text-accent" />
                        <span className="group-hover:text-text-primary transition-colors">{item}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-accent/30"></span>
                    </div>
                ))}
            </div>
            
            <style>{`
                @keyframes ticker {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.33%); }
                }
                .animate-ticker {
                    animation: ticker 40s linear infinite;
                }
            `}</style>
        </div>
    );
};

export default NewsTicker;
