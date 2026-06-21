import React from 'react';
import { motion } from 'motion/react';
import { Publication } from '../types';
import { useSoundEffects } from '../hooks/useSoundEffects';

interface PublicationCardProps {
  publication: Publication;
}

const PublicationCard: React.FC<PublicationCardProps> = ({ publication }) => {
  const { playClick, playHover } = useSoundEffects();
  return (
    <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        viewport={{ once: true }}
        className="relative group py-10 border-t border-white/5"
        onMouseEnter={(e) => playHover(e)}
    >
        <div className="flex flex-col md:grid md:grid-cols-[1.5fr_3fr] gap-12 md:gap-24 items-start relative z-10 transition-all duration-1000">
          <div className="space-y-12">
               <div className="flex items-center gap-6">
                  <div className="flex -space-x-2">
                       {publication.authors.map((_, i) => (
                           <div key={i} className="w-8 h-8 rounded-full border border-black bg-white/[0.03] flex items-center justify-center text-[8px] font-mono text-white/40">
                               {publication.authors[i].charAt(0)}
                           </div>
                       ))}
                  </div>
                  <div className="h-px w-12 bg-white/10 group-hover:w-20 transition-all duration-1000"></div>
                  <span className="text-[10px] font-mono tracking-[0.4em] text-white/30">{publication.year}</span>
              </div>
              <div className="space-y-4">
                  <h3 className="text-[11px] font-display font-black tracking-[0.4em] text-accent uppercase leading-tight">
                      {publication.journal}
                  </h3>
                  <div className="text-[7px] font-mono tracking-[0.2em] text-white/10 uppercase">Index: ARCH_{publication.id.slice(0,6).toUpperCase()}</div>
              </div>
          </div>
          
          <div className="space-y-10 group/content">
              <div className="space-y-6">
                  <h4 className="typography-hero text-4xl md:text-7xl text-white tracking-tighter leading-[0.9] lowercase mix-blend-difference">
                      {publication.title}
                  </h4>
                  <p className="text-sm md:text-base text-white/30 font-light tracking-tight group-hover:text-white/60 transition-all duration-1000 max-w-3xl leading-relaxed">
                      {publication.summary}
                  </p>
              </div>
              
              <div className="flex items-center gap-12 pt-4">
                  <a
                    href={publication.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => playClick(e)}
                    className="btn-neuro group/btn !px-10 !py-4"
                  >
                    <span className="relative z-10 flex items-center gap-4">
                        Open_Manuscript <span className="text-sm">→</span>
                    </span>
                  </a>
                  
                  <div className="hidden sm:flex flex-col">
                      <span className="text-[7px] text-white/10 uppercase tracking-widest mb-1">Status</span>
                      <span className="text-[9px] text-white/30 font-mono tracking-widest uppercase">Verified Protocol</span>
                  </div>
              </div>
          </div>
        </div>
    </motion.div>
  );
};

export default PublicationCard;