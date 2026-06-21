import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { use3dCardEffect } from '../hooks/use3dCardEffect';
import { GithubIcon, ExternalLinkIcon, CubeIcon, PlayIcon, ZapIcon } from './icons';
import { useStore } from '../store/useStore';
import { useSoundEffects } from '../hooks/useSoundEffects';

interface ProjectCardProps {
  project: Project;
  staggerIndex?: number;
  onViewDetails?: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, staggerIndex = 0, onViewDetails }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);
  const openModelViewer = useStore((state) => state.openModelViewer);
  const { playClick, playHover } = useSoundEffects();
  const [isDemoActive, setIsDemoActive] = useState(false);

  // Responsive 3D Orchestration: Disabled on touch devices via config
  use3dCardEffect(cardRef, {
    image: { ref: imageRef, translateZ: 60 },
    title: { ref: titleRef, translateZ: 100 },
    description: { ref: descriptionRef, translateZ: 80 },
    tags: { ref: tagsRef, translateZ: 90 },
  }, !isDemoActive, { maxRotation: 12, perspective: 1800, scale: 1.03 });
  
  const handleView3D = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    playClick(e);
    if(project.modelUrl) openModelViewer(project.modelUrl);
  };

  const handleToggleDemo = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    playClick(e);
    setIsDemoActive(!isDemoActive);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: staggerIndex * 0.1, ease: [0.16, 1, 0.3, 1] }}
      tabIndex={0}
      onClick={() => !isDemoActive && onViewDetails?.(project)}
      onMouseEnter={(e) => !isDemoActive && playHover(e)}
      className={`group relative bg-background-secondary/40 border border-white/5 rounded-[2rem] p-5 sm:p-7 shadow-2xl transition-all duration-1000 hover:shadow-white/5 hover:border-white/10 ${isDemoActive ? 'z-50 cursor-default sm:scale-105' : 'cursor-pointer sm:hover:-translate-y-4'}`}
      style={{ transformStyle: 'preserve-3d' } as React.CSSProperties}
    >
      <div className="absolute top-5 left-5 z-20 text-[5px] font-mono tracking-[0.4em] opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity">
        NODE.0x{staggerIndex + 1}
      </div>

      <div className="relative z-10 flex flex-col h-full pointer-events-none">
        {/* Cinematic Media Hub */}
        <div 
            className={`mb-4 md:mb-8 overflow-hidden rounded-[1.5rem] relative transition-all duration-1000 ${isDemoActive ? 'aspect-video w-full' : 'h-40 sm:h-48 md:h-56'} shadow-2xl border border-white/5`} 
            style={{ transform: 'translate3d(0,0,60px)', transformStyle: 'preserve-3d' }}
        >
          {isDemoActive && project.liveUrl ? (
              <iframe 
                src={project.liveUrl} 
                className="w-full h-full border-0 pointer-events-auto sm:scale-105" 
                title={`${project.title} Preview`}
              />
          ) : (
            <>
                <img
                    ref={imageRef}
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
                
                {project.liveUrl && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-auto bg-black/0 hover:bg-black/60 transition-all duration-700 group/overlay">
                        <button
                            onClick={handleToggleDemo}
                            className="opacity-0 group-hover:opacity-100 transform translate-y-6 group-hover:translate-y-0 transition-all duration-700 bg-white text-black px-8 py-3 rounded-full flex items-center gap-3 shadow-2xl font-display font-medium uppercase tracking-[0.3em] text-[9px]"
                        >
                            <PlayIcon size={12} />
                            <span>LAUNCH_CONTEXT</span>
                        </button>
                    </div>
                )}
            </>
          )}
        </div>

        {/* Narrative Section */}
        <div className="space-y-4 flex-grow">
            <h3 ref={titleRef} className="typography-title text-2xl sm:text-3xl text-white group-hover:text-white transition-colors duration-700 tracking-tight" style={{ transform: 'translate3d(0,0,100px)' }}>
                {project.title}
            </h3>
            
            <p ref={descriptionRef} className="text-white/30 text-[10px] sm:text-xs leading-relaxed font-light tracking-tight group-hover:text-white/60 transition-all duration-700 max-w-[95%]" style={{ transform: 'translate3d(0,0,80px)' }}>
                {project.description}
            </p>
            
            <div ref={tagsRef} className="flex flex-wrap gap-2 pt-2" style={{ transform: 'translate3d(0,0,90px)' }}>
            {project.tags.map(tag => (
                <span key={tag} className="text-white/20 text-[6px] font-display uppercase tracking-[0.4em] px-4 py-2 rounded-full border border-white/5 group-hover:border-white/20 transition-all duration-700">
                {tag}
                </span>
            ))}
            </div>
        </div>

        {/* Tactical Egress */}
        <div className="mt-6 flex justify-between items-center pointer-events-auto border-t border-white/5 pt-4" style={{ transform: 'translate3d(0,0,60px)' }}>
            <div className="flex gap-5">
                {project.sourceUrl && (
                    <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-white/20 hover:text-white transition-all duration-500 transform hover:scale-110">
                        <GithubIcon size={16} />
                    </a>
                )}
                {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-white/20 hover:text-white transition-all duration-500 transform hover:scale-110">
                        <ExternalLinkIcon size={16} />
                    </a>
                )}
            </div>
            {project.modelUrl && (
                <button
                    onClick={handleView3D}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:bg-white hover:text-black transition-all duration-500 shadow-xl"
                >
                    <CubeIcon size={16} />
                </button>
            )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;