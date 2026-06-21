
import React from 'react';
import { NewspaperIcon } from './icons';

const newsItems = [
    "Associate Software Engineer with MERN, Next.js, NestJS, Supabase, PostgreSQL, and REST API experience.",
    "Built live client projects including ZAZPK and Asim Textile with responsive production-ready interfaces.",
    "GitHub portfolio includes authentication systems, task management apps, dashboards, APIs, and deployed frontend projects.",
    "Experienced with Git, GitHub/GitLab, Jira, Agile workflows, bug fixing, feature development, and performance improvements.",
    "Hands-on React Native practice for mobile screens, navigation, secure storage concepts, and API integration.",
    "Focused on practical full-stack engineering, clean UI, debugging, team collaboration, and task ownership."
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
