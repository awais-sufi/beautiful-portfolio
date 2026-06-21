
import React, { useState } from 'react';
import { Insight } from '../types';
import { GoogleGenAI } from '@google/genai';
import { BrainCircuitIcon, SparklesIcon } from './icons';
import Loader from './Loader';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { motion } from 'motion/react';

interface InsightCardProps {
  insight: Insight;
  staggerIndex?: number;
}

const InsightCard: React.FC<InsightCardProps> = ({ insight, staggerIndex = 0 }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { playClick, playHover, playOpen } = useSoundEffects();

  const handleAnalyze = async (e: React.MouseEvent<HTMLButtonElement>) => {
    playClick(e);
    setIsAnalyzing(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const prompt = `
        Context: You are the AI assistant for Awais Ali.
        Analyze: "${insight.title}" - "${insight.content}"
        Output: A single, premium, visionary sentence explaining the implication. Tone: Technical elegance.
      `;

      const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: prompt,
      });
      
      setAnalysis(response.text || null);
      playOpen();
    } catch (e: any) {
      console.error(e);
      setError('Analysis unavailable.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="h-full">
      <div 
        onMouseEnter={(e) => playHover(e)}
        className="h-[480px] bg-[#0A0A0A] border border-white/[0.03] rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden transition-all duration-1000 hover:border-white/20 group flex flex-col relative"
        style={{ '--stagger-index': staggerIndex } as React.CSSProperties}
      >
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none neural-grid"></div>
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/[0.02] filter blur-[80px] -z-10 group-hover:bg-white/[0.05] transition-all duration-1000"></div>
        
        <div className="p-10 flex-grow relative z-10 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></div>
              <p className="text-[7px] font-mono font-medium text-white/30 uppercase tracking-[0.5em]">{new Date(insight.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}</p>
            </div>
            <span className="text-[7px] font-mono text-white/10 tracking-widest">ID_PROTOCOL.0x{staggerIndex + 1}</span>
          </div>

          <h3 className="typography-title text-2xl md:text-3xl text-white mb-6 tracking-tight leading-none group-hover:text-accent transition-colors duration-700">{insight.title}</h3>
          
          <p className="text-white/30 text-sm leading-relaxed font-light tracking-tight group-hover:text-white/50 transition-all duration-1000 line-clamp-4">{insight.content}</p>
          
          <div className="flex flex-wrap gap-2 mt-8">
              {insight.tags.map(tag => (
                  <span key={tag} className="text-white/10 text-[7px] font-display font-medium uppercase tracking-[0.3em] px-4 py-2 rounded-full border border-white/5 group-hover:border-white/20 transition-all duration-700">
                    {tag}
                  </span>
              ))}
          </div>
        </div>
        
        {analysis && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-10 pb-8 relative z-10"
          >
              <div className="p-6 bg-white/[0.02] rounded-2xl border border-white/5 relative overflow-hidden backdrop-blur-3xl group-hover:border-white/10 transition-all duration-700">
                  <div className="flex items-start gap-4">
                      <SparklesIcon size={12} className="text-accent mt-0.5 flex-shrink-0 animate-pulse" />
                      <div>
                          <p className="text-[7px] font-display font-black text-white/20 uppercase tracking-[0.5em] mb-2">NEURAL_DECODE</p>
                          <p className="text-[12px] text-white/70 italic font-light leading-relaxed">
                              {analysis}
                          </p>
                      </div>
                  </div>
              </div>
          </motion.div>
        )}

        {error && <p className="text-red-400 text-[8px] font-mono uppercase tracking-[0.3em] px-10 pb-8">{error}</p>}
        
        <div className="p-10 pt-0 mt-auto relative z-10">
           <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className={`w-full flex items-center justify-center gap-4 py-5 text-[9px] font-display font-black uppercase tracking-[0.4em] rounded-full transition-all duration-1000 relative overflow-hidden ${
                  isAnalyzing 
                  ? 'bg-white/5 text-white/20 cursor-wait' 
                  : 'bg-white text-black hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(255,255,255,0.1)] active:scale-95'
              }`}
           >
              {isAnalyzing ? <Loader size="sm" /> : <BrainCircuitIcon size={14} />}
              <span>{isAnalyzing ? 'DECODING_PROTOCOL...' : 'PROBE_IMPACT'}</span>
           </button>
        </div>
      </div>
    </div>
  );
};

export default InsightCard;
