
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { BotIcon, UserIcon, SendIcon, XIcon, MessageCircleIcon, SparklesIcon } from './icons';
import { useSoundEffects } from '../hooks/useSoundEffects';
import Loader from './Loader';
import { mockProjects, mockInsights } from '../data/mockData';

interface Message {
    role: 'user' | 'model';
    text: string;
}

const PortfolioGPT: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: 'model', text: "Hello! I'm Awais Ali's portfolio assistant. Ask me anything about his work!" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const { playClick, playOpen, playClose } = useSoundEffects();

    const toggleOpen = () => {
        if (!isOpen) playOpen(); else playClose();
        setIsOpen(!isOpen);
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;
        const userMsg = input;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setIsLoading(true);
        playClick();

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
            const systemPrompt = `You are the portfolio assistant for Awais Ali, a software engineering learner and developer. Respond professionally. Projects: ${JSON.stringify(mockProjects)}.`;
            
            // Update: Using gemini-3-flash-preview for real-time conversational tasks
            const result = await ai.models.generateContent({
                model: 'gemini-3-flash-preview',
                config: { systemInstruction: systemPrompt },
                contents: [
                    ...messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
                    { role: 'user', parts: [{ text: userMsg }] }
                ]
            });

            setMessages(prev => [...prev, { role: 'model', text: result.text || "Neural link stable, but response empty." }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'model', text: "I'm currently recalibrating my neural net. Please try again in a moment." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-[200]">
            {/* Float Trigger */}
            {!isOpen && (
                <button
                    onClick={toggleOpen}
                    className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-all duration-500 group"
                >
                    <BotIcon size={24} className="relative z-10" />
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="w-[90vw] md:w-[350px] h-[450px] bg-black/60 backdrop-blur-3xl border border-white/5 rounded-[2rem] shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4">
                    <div className="p-5 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                        <div className="flex items-center gap-3">
                            <SparklesIcon size={14} className="text-white/40" />
                            <span className="text-[10px] font-display font-medium uppercase tracking-[0.3em] text-white/80">NEURAL_DECODER</span>
                        </div>
                        <button onClick={toggleOpen} className="text-white/20 hover:text-white transition-colors"><XIcon size={16} /></button>
                    </div>
                    
                    <div className="flex-grow overflow-y-auto p-5 space-y-4 custom-scrollbar">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] p-4 rounded-[1.2rem] text-xs leading-relaxed font-light ${msg.role === 'user' ? 'bg-white text-black rounded-tr-none' : 'bg-white/5 border border-white/5 text-white/60 rounded-tl-none'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && <div className="text-white/20 text-[8px] font-display uppercase tracking-[0.3em] animate-pulse">Processing_Matrix...</div>}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="p-5 border-t border-white/5 bg-white/[0.01]">
                        <div className="flex gap-2">
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="QUERY_SYSTEM..."
                                className="flex-grow bg-white/[0.02] border border-white/5 rounded-full px-5 py-2.5 text-[11px] font-light text-white placeholder:text-white/10 focus:outline-none focus:border-white/20 transition-all"
                            />
                            <button onClick={handleSend} className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-all"><SendIcon size={14} /></button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PortfolioGPT;
