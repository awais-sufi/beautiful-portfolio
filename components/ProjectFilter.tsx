import React from 'react';
import { useSoundEffects } from '../hooks/useSoundEffects';

interface ProjectFilterProps {
  tags: string[];
  activeTag: string;
  onSelectTag: (tag: string) => void;
}

const ProjectFilter: React.FC<ProjectFilterProps> = ({ tags, activeTag, onSelectTag }) => {
    const { playClick } = useSoundEffects();

    const handleClick = (tag: string, e: React.MouseEvent) => {
        playClick(e);
        onSelectTag(tag);
    };

    return (
        <div className="flex flex-col gap-4 mb-16">
            <div className="flex items-center gap-4 mb-2">
                <span className="text-[7px] font-mono tracking-[0.5em] text-white/20 uppercase">Tactical_Stack.Filter</span>
                <div className="h-px flex-grow bg-white/[0.03]"></div>
            </div>
            <div className="flex flex-wrap gap-2 animate-in" style={{ animationDelay: '0.1s' }}>
                <button
                    onClick={(e) => handleClick('All', e)}
                    className={`px-6 py-2 rounded-lg text-[9px] font-display font-black uppercase tracking-[0.3em] transition-all duration-700 ${
                        activeTag === 'All'
                            ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.15)] scale-105'
                            : 'bg-white/[0.01] border border-white/5 text-white/20 hover:border-white/10 hover:text-white/40'
                    }`}
                >
                    ALL_MODULES
                </button>
                {tags.map(tag => (
                    <button
                        key={tag}
                        onClick={(e) => handleClick(tag, e)}
                        className={`px-6 py-2 rounded-lg text-[9px] font-display font-black uppercase tracking-[0.3em] transition-all duration-700 ${
                            activeTag === tag
                                ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.15)] scale-105'
                                : 'bg-white/[0.01] border border-white/5 text-white/20 hover:border-white/10 hover:text-white/40'
                        }`}
                    >
                        {tag.replace(' ', '_')}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ProjectFilter;