
import React, { useState } from 'react';
import { Insight } from '../types';
import { v4 as uuidv4 } from 'uuid';
import Loader from './Loader';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { GoogleGenAI } from '@google/genai';
import { SparklesIcon, BrainCircuitIcon } from './icons';

interface InsightFormProps {
    insight?: Insight | null;
    onClose: () => void;
    onSubmit: (insight: Insight) => void;
}

const InsightForm: React.FC<InsightFormProps> = ({ insight, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        title: insight?.title || '',
        content: insight?.content || '',
        tags: insight?.tags || [],
    });
    const [tagInput, setTagInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isDrafting, setIsDrafting] = useState(false);
    const { playClick, playOpen } = useSoundEffects();
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.key === ',' || e.key === 'Enter') && tagInput.trim()) {
            e.preventDefault();
            const newTag = tagInput.trim();
            if (!formData.tags.includes(newTag)) {
                setFormData(prev => ({ ...prev, tags: [...prev.tags, newTag] }));
            }
            setTagInput('');
        }
    };
    
    const removeTag = (tagToRemove: string) => {
        setFormData(prev => ({
            ...prev,
            tags: prev.tags.filter(tag => tag !== tagToRemove),
        }));
    };

    const handleDraftWithAI = async () => {
        if (!formData.title) return;
        setIsDrafting(true);
        playClick();
        
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const prompt = `
                Role: You are Awais Ali, a software engineering learner and developer.
                Task: Write a concise, professional insight (approx 50-70 words) for your portfolio blog.
                Topic: "${formData.title}"
                Tone: Technical, forward-looking, and ethical.
            `;
            
            // Update: Using gemini-3-flash-preview for creative text generation
            const response = await ai.models.generateContent({
                model: 'gemini-3-flash-preview',
                contents: prompt
            });
            
            setFormData(prev => ({ ...prev, content: response.text || prev.content }));
            playOpen();
        } catch (error: any) {
            console.error(error);
            if (error.status === 403 || JSON.stringify(error).includes('PERMISSION_DENIED')) {
                console.warn("AI Drafting failed due to permission denied (403).");
            }
        } finally {
            setIsDrafting(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        await new Promise(res => setTimeout(res, 1000));
        const newInsight: Insight = {
            id: insight?.id || uuidv4(),
            title: formData.title,
            content: formData.content,
            tags: formData.tags,
            date: insight?.date || new Date().toISOString(),
        };
        onSubmit(newInsight);
        setIsLoading(false);
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-bold text-text-primary flex items-center gap-3">
                <BrainCircuitIcon size={28} className="text-accent" />
                {insight ? 'Edit Insight' : 'Add New Insight'}
            </h2>
            
            <div className="space-y-1">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Topic / Title</label>
                <input 
                    type="text" 
                    name="title" 
                    value={formData.title} 
                    onChange={handleChange} 
                    placeholder="e.g., The Ethics of Generative Video" 
                    required 
                    className="w-full bg-background-secondary border border-glass-border rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent transition-all" 
                />
            </div>

            <div className="space-y-1 relative">
                <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Content</label>
                    <button
                        type="button"
                        onClick={handleDraftWithAI}
                        disabled={isDrafting || !formData.title}
                        className="text-xs flex items-center gap-1.5 text-accent hover:text-white bg-accent/10 hover:bg-accent px-2 py-1 rounded transition-all disabled:opacity-50"
                    >
                        {isDrafting ? <Loader size="sm" /> : <SparklesIcon size={12} />}
                        {isDrafting ? 'Drafting...' : 'Auto-Draft with AI'}
                    </button>
                </div>
                <textarea 
                    name="content" 
                    value={formData.content} 
                    onChange={handleChange} 
                    placeholder="Write your insight here..." 
                    required 
                    rows={5} 
                    className="w-full bg-background-secondary border border-glass-border rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent transition-all leading-relaxed"
                ></textarea>
            </div>

            <div className="space-y-1">
                <label htmlFor="tags" className="text-xs font-bold text-text-secondary uppercase tracking-wider">Tags (comma-separated)</label>
                <div className="flex flex-wrap gap-2 mb-2">
                    {formData.tags.map(tag => (
                        <span key={tag} className="flex items-center gap-1 bg-background-tertiary text-text-primary text-xs font-semibold px-2.5 py-1 rounded-full border border-glass-border">
                            {tag}
                            <button type="button" onClick={() => removeTag(tag)} className="text-text-secondary hover:text-red-500 transition-colors ml-1">&times;</button>
                        </span>
                    ))}
                </div>
                <input 
                    type="text" 
                    name="tags" 
                    id="tags" 
                    value={tagInput} 
                    onChange={(e) => setTagInput(e.target.value)} 
                    onKeyDown={handleTagKeyDown} 
                    className="w-full bg-background-secondary border border-glass-border rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent transition-all" 
                    placeholder="Type and press Enter..." 
                />
            </div>

            <div className="flex justify-end gap-4 pt-6 border-t border-glass-border">
                <button type="button" onClick={(e) => { playClick(e); onClose(); }} className="px-5 py-2.5 rounded-lg text-text-secondary hover:bg-background-tertiary transition-colors font-medium">Cancel</button>
                <button type="submit" onClick={(e) => playClick(e)} disabled={isLoading} className="px-6 py-2.5 rounded-lg bg-accent text-white font-bold hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
                    {isLoading ? <Loader size="sm" /> : null}
                    {insight ? 'Save Changes' : 'Publish Insight'}
                </button>
            </div>
        </form>
    );
};

export default InsightForm;
