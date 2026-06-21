import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { XIcon, ShieldCheckIcon, TrashIcon, PlusIcon, CodeIcon, NewspaperIcon, MessageCircleIcon, BriefcaseIcon, UserIcon, RefreshIcon, ZapIcon } from './icons';

const AdminPanel: React.FC = () => {
    const { 
        config, updateConfig, projects, setProjects, publications, setPublications, 
        experiences, setExperiences, testimonials, setTestimonials, isLoggedIn, login, closeAdmin 
    } = useStore();
    
    const [password, setPassword] = useState('');
    const [activeTab, setActiveTab] = useState<'config' | 'projects' | 'timeline' | 'subjects'>('config');

    if (!isLoggedIn) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-6 sm:p-8 space-y-12 bg-background-primary overflow-hidden">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[2rem] sm:rounded-[2.5rem] bg-accent/10 flex items-center justify-center text-accent animate-pulse border border-accent/20 shadow-[0_0_60px_hsla(var(--accent-hsl)/0.3)]">
                    <ShieldCheckIcon size={40} className="sm:w-[50px] sm:h-[50px]" />
                </div>
                <div className="text-center space-y-3">
                    <h2 className="text-3xl sm:text-6xl font-black uppercase tracking-tighter text-text-primary leading-tight glitch-text" data-text="SYSTEM AUTH">SYSTEM AUTH</h2>
                    <p className="text-text-secondary text-[8px] sm:text-xs uppercase tracking-[0.4em] sm:tracking-[0.6em] font-black opacity-60">Level 8 Neural Clearance Required</p>
                </div>
                <div className="w-full max-w-sm space-y-6 sm:space-y-8">
                    <input 
                        type="password" 
                        placeholder="••••" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && login(password)}
                        className="w-full bg-background-secondary border border-glass-border rounded-2xl sm:rounded-3xl px-6 py-4 sm:px-8 sm:py-6 text-center text-2xl sm:text-3xl tracking-[0.4em] sm:tracking-[0.8em] text-accent focus:outline-none focus:ring-2 focus:ring-accent transition-all placeholder:opacity-20 font-mono"
                        autoFocus
                    />
                    <button 
                        onClick={() => login(password)}
                        className="btn-neuro w-full py-5 sm:py-6 text-[10px] sm:text-sm font-black shadow-2xl tracking-[0.3em] sm:tracking-[0.4em]"
                    >
                        UNSEAL KERNEL
                    </button>
                    <p className="text-center text-[7px] sm:text-[9px] font-bold text-text-secondary/40 uppercase tracking-widest">Awais Admin Protocol v1.0</p>
                </div>
            </div>
        );
    }

    const handleConfigChange = (field: string, value: any) => {
        if (!config) return;
        updateConfig({ ...config, [field]: value });
    };

    const handleFeatureChange = (id: string, field: 'title' | 'description', value: string) => {
        if (!config) return;

        updateConfig({
            ...config,
            features: config.features.map(feature => (
                feature.id === id ? { ...feature, [field]: value } : feature
            ))
        });
    };

    const tabs = [
        { id: 'config', label: 'IDENTITY', icon: <UserIcon size={14}/> },
        { id: 'projects', label: 'ARCHIVE', icon: <CodeIcon size={14}/> },
        { id: 'timeline', label: 'ORIGIN', icon: <BriefcaseIcon size={14}/> },
        { id: 'subjects', label: 'TOOLKIT', icon: <ZapIcon size={14}/> }
    ];

    return (
        <div className="flex flex-col h-full overflow-hidden bg-background-primary">
            {/* High-End Admin Header */}
            <div className="flex flex-col lg:flex-row items-center justify-between px-6 sm:px-10 py-6 sm:py-8 border-b border-glass-border bg-background-secondary/30 backdrop-blur-3xl sticky top-0 z-50 gap-6 sm:gap-8">
                <div className="flex items-center gap-4 sm:gap-6 self-start lg:self-auto">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-accent flex items-center justify-center text-white shadow-2xl shadow-accent/40 border border-white/20 group"><ShieldCheckIcon size={24} className="sm:w-7 sm:h-7 group-hover:scale-110 transition-transform"/></div>
                    <div>
                        <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tighter leading-none">Intelligence Hub</h2>
                        <span className="text-[8px] sm:text-[10px] font-mono text-accent font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] flex items-center gap-2 mt-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> LIVE_SYNC
                        </span>
                    </div>
                </div>
                <div className="flex gap-2 sm:gap-3 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 no-scrollbar">
                    {tabs.map((tab) => (
                        <button 
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-[8px] sm:text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${activeTab === tab.id ? 'bg-accent text-white border-accent shadow-2xl shadow-accent/30' : 'text-text-secondary border-glass-border hover:bg-background-tertiary hover:text-text-primary'}`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-grow overflow-y-auto p-6 sm:p-12 custom-scrollbar relative">
                <div className="max-w-6xl mx-auto">
                    {activeTab === 'config' && config && (
                        <div className="space-y-12 sm:space-y-16 animate-fade-in-up">
                            <section className="space-y-8 sm:space-y-10">
                                <div className="flex items-center gap-4">
                                    <h3 className="text-[10px] sm:text-xs font-black text-accent uppercase tracking-[0.4em] sm:tracking-[0.6em]">Core Identity</h3>
                                    <div className="h-px flex-grow bg-accent/20"></div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
                                    <div className="space-y-2 sm:space-y-4">
                                        <label className="text-[9px] sm:text-[10px] font-black text-text-secondary uppercase tracking-[0.3em]">Site Brand Name</label>
                                        <input value={config.siteName} onChange={(e) => handleConfigChange('siteName', e.target.value)} className="w-full bg-background-secondary border border-glass-border p-4 sm:p-5 rounded-xl sm:rounded-2xl text-base sm:text-lg font-black focus:ring-2 focus:ring-accent outline-none transition-all uppercase" />
                                    </div>
                                    <div className="space-y-2 sm:space-y-4">
                                        <label className="text-[9px] sm:text-[10px] font-black text-text-secondary uppercase tracking-[0.3em]">Hero Narrative Title</label>
                                        <input value={config.heroTitle} onChange={(e) => handleConfigChange('heroTitle', e.target.value)} className="w-full bg-background-secondary border border-glass-border p-4 sm:p-5 rounded-xl sm:rounded-2xl text-base sm:text-lg font-black uppercase" />
                                    </div>
                                    <div className="space-y-2 sm:space-y-4 md:col-span-2">
                                        <label className="text-[9px] sm:text-[10px] font-black text-text-secondary uppercase tracking-[0.3em]">Executive Bio Synthesis</label>
                                        <textarea value={config.heroBio} onChange={(e) => handleConfigChange('heroBio', e.target.value)} rows={4} className="w-full bg-background-secondary border border-glass-border p-5 sm:p-6 rounded-2xl sm:rounded-3xl text-base sm:text-lg leading-relaxed resize-none outline-none focus:ring-2 focus:ring-accent" />
                                    </div>
                                </div>
                            </section>
                        </div>
                    )}

                    {activeTab === 'projects' && (
                        <div className="space-y-8 sm:space-y-12 animate-fade-in-up">
                            <div className="flex flex-col sm:flex-row items-center justify-between border-b border-glass-border pb-8 sm:pb-10 gap-6">
                                 <div className="text-center sm:text-left">
                                    <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter">Active Archive</h3>
                                    <p className="text-xs text-text-secondary font-medium mt-2 opacity-60 uppercase tracking-widest">Update project nodes in real-time.</p>
                                 </div>
                                 <button onClick={() => setProjects([{ id: crypto.randomUUID(), title: 'NEW NEURAL NODE', description: 'Briefing...', tags: ['AI'], imageUrl: 'https://images.unsplash.com/photo-1639322537278-d71bd2631ba1', category: 'Fullstack' }, ...projects])} className="btn-neuro flex items-center gap-3 py-4 sm:py-5 shadow-accent/20">
                                    <PlusIcon size={18}/> <span>INITIALIZE NODE</span>
                                 </button>
                            </div>
                            <div className="grid gap-6 sm:gap-10">
                                {projects.map((p) => (
                                    <div key={p.id} className="p-6 sm:p-10 bg-background-secondary border border-glass-border rounded-[2rem] sm:rounded-[3rem] flex flex-col md:flex-row gap-6 sm:gap-10 items-start relative group hover:shadow-2xl transition-all overflow-hidden">
                                        <div className="w-full md:w-48 lg:w-64 aspect-square rounded-2xl sm:rounded-[2rem] overflow-hidden bg-black/40 border border-glass-border relative shrink-0 shadow-2xl mx-auto md:mx-0">
                                            <img src={p.imageUrl} className="w-full h-full object-cover" alt="" />
                                        </div>
                                        <div className="flex-grow space-y-4 sm:space-y-6 w-full">
                                            <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
                                                <input value={p.title} onChange={(e) => setProjects(projects.map(proj => proj.id === p.id ? {...proj, title: e.target.value} : proj))} className="flex-grow bg-transparent text-xl sm:text-3xl font-black uppercase outline-none border-b border-accent/20 focus:border-accent transition-colors" />
                                                <select 
                                                    value={p.category} 
                                                    onChange={(e) => setProjects(projects.map(proj => proj.id === p.id ? {...proj, category: e.target.value as any} : proj))}
                                                    className="bg-black/50 border border-glass-border rounded-xl px-4 py-2 text-[10px] text-accent font-black uppercase tracking-widest outline-none"
                                                >
                                                    <option value="UI/UX Design">UI/UX Design</option>
                                                    <option value="Books">Books</option>
                                                    <option value="Fullstack">Fullstack</option>
                                                    <option value="Problem Solving">Problem Solving</option>
                                                    <option value="Deployed Website">Deployed Website</option>
                                                </select>
                                            </div>
                                            <textarea value={p.description} onChange={(e) => setProjects(projects.map(proj => proj.id === p.id ? {...proj, description: e.target.value} : proj))} rows={3} className="w-full bg-transparent text-sm sm:text-lg text-text-secondary leading-relaxed resize-none outline-none border-b border-accent/10 focus:border-accent font-medium" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'timeline' && (
                        <div className="space-y-12 animate-fade-in-up">
                            <div className="flex flex-col sm:flex-row items-center justify-between border-b border-glass-border pb-8 gap-6">
                                <div className="text-center sm:text-left">
                                    <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter">Origin Timeline</h3>
                                    <p className="text-xs text-text-secondary font-medium mt-2 opacity-60 uppercase tracking-widest">Edit education, research, and social proof.</p>
                                </div>
                                <button
                                    onClick={() => setExperiences([{ id: crypto.randomUUID(), type: 'research', title: 'NEW ORIGIN NODE', organization: 'ORGANIZATION', date: '2026', description: 'Timeline description...' }, ...experiences])}
                                    className="btn-neuro flex items-center gap-3 py-4 sm:py-5"
                                >
                                    <PlusIcon size={18}/> <span>ADD ORIGIN</span>
                                </button>
                            </div>

                            <section className="space-y-6">
                                {experiences.map((item) => (
                                    <div key={item.id} className="p-6 sm:p-8 bg-background-secondary border border-glass-border rounded-[2rem] space-y-5">
                                        <div className="grid grid-cols-1 md:grid-cols-[1fr_180px] gap-4">
                                            <input
                                                value={item.title}
                                                onChange={(e) => setExperiences(experiences.map(exp => exp.id === item.id ? { ...exp, title: e.target.value } : exp))}
                                                className="bg-transparent text-xl sm:text-2xl font-black uppercase outline-none border-b border-accent/20 focus:border-accent transition-colors"
                                            />
                                            <select
                                                value={item.type}
                                                onChange={(e) => setExperiences(experiences.map(exp => exp.id === item.id ? { ...exp, type: e.target.value as 'education' | 'research' } : exp))}
                                                className="bg-black/50 border border-glass-border rounded-xl px-4 py-3 text-[10px] text-accent font-black uppercase tracking-widest outline-none"
                                            >
                                                <option value="education">Education</option>
                                                <option value="research">Research</option>
                                            </select>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <input
                                                value={item.organization}
                                                onChange={(e) => setExperiences(experiences.map(exp => exp.id === item.id ? { ...exp, organization: e.target.value } : exp))}
                                                className="bg-black/20 border border-glass-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-accent"
                                                placeholder="Organization"
                                            />
                                            <input
                                                value={item.date}
                                                onChange={(e) => setExperiences(experiences.map(exp => exp.id === item.id ? { ...exp, date: e.target.value } : exp))}
                                                className="bg-black/20 border border-glass-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-accent"
                                                placeholder="Date"
                                            />
                                        </div>
                                        <textarea
                                            value={item.description}
                                            onChange={(e) => setExperiences(experiences.map(exp => exp.id === item.id ? { ...exp, description: e.target.value } : exp))}
                                            rows={3}
                                            className="w-full bg-transparent text-sm sm:text-base text-text-secondary leading-relaxed resize-none outline-none border-b border-accent/10 focus:border-accent"
                                        />
                                        <button
                                            onClick={() => setExperiences(experiences.filter(exp => exp.id !== item.id))}
                                            className="text-[9px] font-black uppercase tracking-[0.3em] text-red-400/60 hover:text-red-400 transition-colors"
                                        >
                                            Remove Origin Node
                                        </button>
                                    </div>
                                ))}
                            </section>

                            <section className="space-y-6 pt-8 border-t border-glass-border">
                                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                                    <div>
                                        <h4 className="text-xl sm:text-2xl font-black uppercase tracking-tighter">Testimonials</h4>
                                        <p className="text-[10px] text-text-secondary uppercase tracking-widest mt-1">Edit social proof entries.</p>
                                    </div>
                                    <button
                                        onClick={() => setTestimonials([{ id: crypto.randomUUID(), name: 'New Reference', role: 'Role', company: 'Company', text: 'Testimonial text...' }, ...testimonials])}
                                        className="px-6 py-3 rounded-full bg-accent text-white text-[9px] font-black uppercase tracking-[0.3em]"
                                    >
                                        Add Testimonial
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    {testimonials.map((item) => (
                                        <div key={item.id} className="p-6 bg-background-secondary border border-glass-border rounded-[1.5rem] space-y-4">
                                            <input value={item.name} onChange={(e) => setTestimonials(testimonials.map(test => test.id === item.id ? { ...test, name: e.target.value } : test))} className="w-full bg-transparent text-lg font-black outline-none border-b border-accent/20" />
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                <input value={item.role} onChange={(e) => setTestimonials(testimonials.map(test => test.id === item.id ? { ...test, role: e.target.value } : test))} className="bg-black/20 border border-glass-border rounded-xl px-4 py-3 text-sm outline-none" />
                                                <input value={item.company} onChange={(e) => setTestimonials(testimonials.map(test => test.id === item.id ? { ...test, company: e.target.value } : test))} className="bg-black/20 border border-glass-border rounded-xl px-4 py-3 text-sm outline-none" />
                                            </div>
                                            <textarea value={item.text} onChange={(e) => setTestimonials(testimonials.map(test => test.id === item.id ? { ...test, text: e.target.value } : test))} rows={3} className="w-full bg-transparent text-sm text-text-secondary resize-none outline-none border-b border-accent/10" />
                                            <button onClick={() => setTestimonials(testimonials.filter(test => test.id !== item.id))} className="text-[9px] font-black uppercase tracking-[0.3em] text-red-400/60 hover:text-red-400 transition-colors">Remove Testimonial</button>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                    )}

                    {activeTab === 'subjects' && config && (
                        <div className="space-y-8 sm:space-y-12 animate-fade-in-up">
                            <div className="flex flex-col sm:flex-row items-center justify-between border-b border-glass-border pb-8 gap-6">
                                <div className="text-center sm:text-left">
                                    <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter">Toolkit</h3>
                                    <p className="text-xs text-text-secondary font-medium mt-2 opacity-60 uppercase tracking-widest">Edit the feature cards shown in the identity/about sections.</p>
                                </div>
                                <button
                                    onClick={() => updateConfig({ ...config, features: [{ id: crypto.randomUUID(), title: 'New Capability', description: 'Describe this capability...' }, ...config.features] })}
                                    className="btn-neuro flex items-center gap-3 py-4 sm:py-5"
                                >
                                    <PlusIcon size={18}/> <span>ADD TOOL</span>
                                </button>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {config.features.map((feature) => (
                                    <div key={feature.id} className="p-6 sm:p-8 bg-background-secondary border border-glass-border rounded-[2rem] space-y-5">
                                        <input
                                            value={feature.title}
                                            onChange={(e) => handleFeatureChange(feature.id, 'title', e.target.value)}
                                            className="w-full bg-transparent text-xl font-black uppercase outline-none border-b border-accent/20 focus:border-accent transition-colors"
                                        />
                                        <textarea
                                            value={feature.description}
                                            onChange={(e) => handleFeatureChange(feature.id, 'description', e.target.value)}
                                            rows={6}
                                            className="w-full bg-transparent text-sm text-text-secondary leading-relaxed resize-none outline-none border-b border-accent/10 focus:border-accent"
                                        />
                                        <button
                                            onClick={() => updateConfig({ ...config, features: config.features.filter(item => item.id !== feature.id) })}
                                            className="text-[9px] font-black uppercase tracking-[0.3em] text-red-400/60 hover:text-red-400 transition-colors"
                                        >
                                            Remove Tool
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="p-6 sm:p-10 border-t border-glass-border bg-background-secondary/30 backdrop-blur-xl flex justify-center">
                <button onClick={closeAdmin} className="w-full sm:w-80 px-10 py-5 rounded-full bg-accent text-white font-black uppercase tracking-[0.3em] text-[10px] hover:scale-105 transition-all shadow-2xl">CLOSE HUB</button>
            </div>
        </div>
    );
};

export default AdminPanel;
