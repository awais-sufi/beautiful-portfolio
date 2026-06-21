import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
    XIcon, MenuIcon, CodeIcon, TerminalIcon, ChevronRightIcon, 
    LayersIcon, GlobeIcon, CpuIcon, RefreshIcon, WindIcon, 
    ShieldCheckIcon, BookOpenIcon, ZapIcon, CheckCircleIcon, SparklesIcon,
    ArrowUpIcon, MonitorIcon, ClipboardListIcon, PlayIcon, DownloadIcon,
    TrophyIcon, BriefcaseIcon, PlusIcon, TrashIcon, CopyIcon
} from './icons';
import Loader from './Loader';
import { useSoundEffects } from '../hooks/useSoundEffects';
import Confetti from './Confetti';
import ButterflyCanvas from './ButterflyCanvas';
import { LiquidButton } from './ui/liquid-glass-button';

// --- Extensive Academy Curriculum Database ---
const academyContent: Record<string, any> = {
    'WTS Course': {
        title: 'Web Technology Synthesis (WTS)',
        difficulty: 'Master',
        duration: '60 Hours',
        reward: 500,
        track: [
            { 
                id: 'wts1', 
                title: 'High-Performance DOM Synthesis', 
                type: 'Theory',
                content: 'Exploring the reconciliation algorithms of modern virtual DOMs. Analysis of O(n) heuristic updates versus fine-grained reactivity. Master the core cycles of neural rendering.',
                code: '// Reactive Proxy Implementation\nconst state = new Proxy({ val: 0 }, {\n  set(target, key, value) {\n    target[key] = value;\n    triggerUpdate();\n    return true;\n  }\n});'
            },
            { 
                id: 'wts2', 
                title: 'WebAssembly & SIMD', 
                type: 'Exercise',
                content: 'Compiling Rust modules into the browser for heavy computational tasks. Optimizing matrix math with SIMD instructions for photorealistic neural simulations.',
                code: '// WASM Bridge\nimport init, { process_frames } from "./pkg/vision_core.js";\nawait init();\nconst output = process_frames(videoData);'
            },
            { 
                id: 'wts3', 
                title: 'Tactical CSS Orchestration', 
                type: 'Code',
                content: 'Building a custom design system engine using CSS Variables and HSL color-space manipulation. Engineering luxury aesthetics through mathematics.',
                code: ':root {\n  --accent: 215 100% 60%;\n  --glass: hsla(var(--accent) / 0.1);\n}\n.panel { backdrop-filter: blur(20px); }'
            }
        ],
        stats: { rating: '2800', rank: 'Architect', solveCount: '1.2k' }
    },
    'Codeforces': {
        title: 'Competitive Programming Lab',
        difficulty: 'Grandmaster',
        duration: 'Infinite',
        reward: 1000,
        track: [
            { 
                id: 'cf1', 
                title: 'Segment Tree Optimization', 
                type: 'Problem',
                content: 'Problem 459D: Solve the range frequency query within O(log N) using a segment tree with fractional cascading. Optimize for near-instantaneous neural lookup.',
                code: 'void update(int node, int start, int end, int idx, int val) {\n  if(start == end) tree[node] += val;\n  else {\n    int mid = (start+end)/2;\n    if(idx <= mid) update(2*node, start, mid, idx, val);\n    else update(2*node+1, mid+1, end, idx, val);\n    tree[node] = tree[2*node] + tree[2*node+1];\n  }\n}'
            },
            { 
                id: 'cf2', 
                title: 'Max Flow Min Cut', 
                type: 'Problem',
                content: 'Edmonds-Karp vs Dinics. Implementing a bipartite matching system for large-scale resource allocation in neural clusters.',
                code: 'long long dinic() {\n  long long flow = 0;\n  while(bfs()) {\n    memset(ptr, 0, sizeof(ptr));\n    while(long long pushed = dfs(s, INF)) flow += pushed;\n  }\n  return flow;\n}'
            }
        ],
        stats: { rating: '3100', rank: 'LGM', solveCount: '4.5k' }
    },
    'AI Research Phase': {
        title: 'Neural Core Mastery',
        difficulty: 'Level 8',
        duration: '40 Hours',
        reward: 450,
        track: [
            { 
                id: 't1', 
                title: 'Attention Architectures', 
                type: 'Theory',
                content: 'Deep dive into Self-Attention mechanisms. Understanding how transformer models weight input significance dynamically across temporal dimensions.',
                code: 'def scaled_dot_product_attention(q, k, v):\n  matmul_qk = tf.matmul(q, k, transpose_b=True)\n  dk = tf.cast(tf.shape(k)[-1], tf.float32)\n  scaled_attention_logits = matmul_qk / tf.math.sqrt(dk)\n  return tf.nn.softmax(scaled_attention_logits, axis=-1)'
            }
        ],
        stats: { rating: '2400', rank: 'Master', solveCount: '450+' }
    }
};

const defaultSubject = {
    title: 'Neural Specialization Path',
    difficulty: 'Advanced',
    duration: '20 Hours',
    reward: 200,
    track: [
        {
            id: 'def1',
            title: 'Foundational Synthesis',
            type: 'Theory',
            content: 'Integrating core intelligence parameters into a unified architectural framework. Preparing your neural signature for advanced modules.',
            code: '// Initializing Kernel\nconst kernel = new NeuralKernel();\nkernel.boot();'
        }
    ],
    stats: { rating: '1500', rank: 'Adept', solveCount: '100+' }
};

interface ToolkitModalProps {
    isOpen: boolean;
    onClose: () => void;
    skill: string;
}

const CourseCreator: React.FC = () => {
    const [courseTitle, setCourseTitle] = useState('');
    const [modules, setModules] = useState([{ id: Date.now(), title: '', type: 'Theory', content: '', code: '' }]);
    const { playClick } = useSoundEffects();

    const addModule = () => {
        playClick();
        setModules([...modules, { id: Date.now(), title: '', type: 'Theory', content: '', code: '' }]);
    };

    const removeModule = (id: number) => {
        playClick();
        setModules(modules.filter(m => m.id !== id));
    };

    const handleSave = () => {
        playClick();
        alert('Course Metadata Synthesized. Earnings potential activated in your local cluster.');
    };

    return (
        <div className="space-y-16 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="space-y-2">
                    <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">Course Architect</h3>
                    <p className="text-accent text-[10px] font-black uppercase tracking-[0.5em] opacity-60">Curriculum_Synthesis_Engine v2.0</p>
                </div>
                <LiquidButton size="lg" onClick={handleSave} className="py-5 px-12 text-[11px] shadow-accent/30">Publish Master Node</LiquidButton>
            </div>
            
            <div className="space-y-10">
                <div className="space-y-4">
                     <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.4em] ml-2">Master Directive</label>
                     <input 
                        placeholder="Neural Science: Phase 1..." 
                        value={courseTitle}
                        onChange={(e) => setCourseTitle(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-[2rem] p-8 text-2xl font-black uppercase tracking-widest text-accent outline-none focus:border-accent shadow-2xl transition-all"
                    />
                </div>
                
                <div className="space-y-6">
                    {modules.map((m, i) => (
                        <div key={m.id} className="p-10 bg-background-secondary/40 border border-white/5 rounded-[3rem] relative group hover:border-accent/20 transition-all">
                            <button onClick={() => removeModule(m.id)} className="absolute top-8 right-8 text-red-500/20 group-hover:text-red-500 transition-colors p-3 bg-red-500/5 rounded-2xl"><TrashIcon size={20}/></button>
                            
                            <div className="flex items-center gap-4 mb-10">
                                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent font-black text-xs">{i+1}</div>
                                <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white opacity-40">Module Config</h4>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                                <input placeholder="Module Objective Title" className="md:col-span-2 bg-black/40 border border-white/10 rounded-2xl p-5 text-sm font-bold text-white outline-none focus:border-accent transition-all" />
                                <select className="bg-black/40 border border-white/10 rounded-2xl p-5 text-[10px] font-black uppercase tracking-widest text-accent outline-none cursor-pointer">
                                    <option>Theory</option>
                                    <option>Exercise</option>
                                    <option>Code</option>
                                    <option>Problem</option>
                                </select>
                            </div>
                            <textarea placeholder="Instructional Neural Material..." rows={4} className="w-full bg-black/40 border border-white/10 rounded-2xl p-6 text-sm text-text-secondary outline-none mb-6 resize-none focus:border-accent transition-all font-medium leading-relaxed" />
                            <textarea placeholder="// Initialize Source Component..." rows={3} className="w-full bg-black/60 border border-white/10 rounded-2xl p-6 text-xs font-mono text-green-400 outline-none resize-none shadow-inner" />
                        </div>
                    ))}
                    <button onClick={addModule} className="w-full py-10 border-2 border-dashed border-white/5 rounded-[3rem] text-text-secondary/30 hover:text-accent hover:border-accent/40 hover:bg-accent/5 transition-all flex items-center justify-center gap-4 font-black text-sm uppercase tracking-[0.4em]">
                        <PlusIcon size={24}/> Add Curriculum Node
                    </button>
                </div>
            </div>
        </div>
    );
};

export default function ToolkitModal({ isOpen, onClose, skill: initialSkill }: ToolkitModalProps) {
    const [skill, setSkill] = useState(initialSkill);
    const [activeModule, setActiveModule] = useState(0);
    const [completedModules, setCompletedModules] = useState<string[]>([]);
    const [activeTab, setActiveTab] = useState<'content' | 'bench' | 'solutions' | 'creator'>('content');
    const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 768);
    const { playClick, playOpen, playClose } = useSoundEffects();
    
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768 && sidebarOpen) {
                setSidebarOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [sidebarOpen]);
    const [showConfetti, setShowConfetti] = useState(false);
    
    // Gamification state
    const [xp, setXP] = useState(1420);
    const [credits, setCredits] = useState(850);

    const subjectData = useMemo(() => {
        // Robust resolution to fix "broken link" errors - hardened for deployment
        if (!skill) return defaultSubject;
        
        // Exact match check
        const exactMatch = academyContent[skill];
        if (exactMatch) return exactMatch;

        // Normalize string for fuzzy matching to avoid broken links
        const normalizedSkill = skill.toLowerCase().trim();
        const fuzzyMatchKey = Object.keys(academyContent).find(k => 
            normalizedSkill.includes(k.toLowerCase()) || 
            k.toLowerCase().includes(normalizedSkill)
        );
        
        if (fuzzyMatchKey) return academyContent[fuzzyMatchKey];

        return defaultSubject;
    }, [skill]);

    // Secure boundary checking for module indexing
    const trackLength = subjectData.track?.length || 1;
    const safeActiveModule = Math.min(Math.max(0, activeModule), trackLength - 1);
    const activeLesson = subjectData.track?.[safeActiveModule] || subjectData.track?.[0];
    const totalProgress = (completedModules.length / trackLength) * 100;

    useEffect(() => {
        if (isOpen) {
            playOpen();
            setActiveModule(0);
            setActiveTab('content');
            setSkill(initialSkill);
        }
    }, [isOpen, initialSkill]);

    const markAsComplete = () => {
        if (!activeLesson) return;
        if (!completedModules.includes(activeLesson.id)) {
            setCompletedModules([...completedModules, activeLesson.id]);
            setXP(prev => prev + 75);
            setCredits(prev => prev + 15);
            playClick();
            if (activeModule < trackLength - 1) {
                setActiveModule(activeModule + 1);
            } else {
                setShowConfetti(true);
                setCredits(prev => prev + (subjectData.reward || 100));
            }
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/98 backdrop-blur-3xl animate-in fade-in duration-700">
            <div className="absolute inset-0 z-0">
                <ButterflyCanvas />
            </div>
            <div className="crt-overlay opacity-25"></div>
            <Confetti trigger={showConfetti} onComplete={() => setShowConfetti(false)} />
            
            <div className="relative w-full h-full md:w-[98vw] md:h-[96vh] bg-background-primary md:rounded-[4rem] border border-white/10 flex flex-col overflow-hidden shadow-[0_0_200px_rgba(0,0,0,1)] z-10">
                
                {/* Pro Academy Navbar - Now Responsive */}
                <header className="h-auto md:h-28 bg-background-secondary/80 border-b border-white/5 flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-6 md:py-0 shrink-0 backdrop-blur-3xl z-50 gap-6">
                    <div className="flex items-center gap-4 md:gap-10 w-full md:w-auto">
                        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-3 md:p-4 hover:bg-white/5 rounded-2xl text-text-secondary transition-all"><MenuIcon size={24}/></button>
                        <div className="flex items-center gap-4 md:gap-6 overflow-hidden">
                            <div className="w-10 h-10 md:w-14 md:h-14 rounded-2xl bg-accent flex items-center justify-center text-white shadow-[0_0_40px_hsla(var(--accent-hsl)/0.4)] border border-white/20 shrink-0"><SparklesIcon size={20}/></div>
                            <div className="overflow-hidden">
                                <span className="text-[8px] md:text-[11px] font-black uppercase tracking-[0.3em] md:tracking-[0.5em] text-accent/60 block mb-1">FS ACADEMY v9.2.4</span>
                                <h2 className="text-lg md:text-2xl font-black uppercase tracking-tighter text-white leading-none truncate">{activeTab === 'creator' ? 'Module Synthesis' : subjectData.title}</h2>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex xl:flex items-center gap-2 md:gap-4 bg-black/40 p-2 rounded-[2rem] md:rounded-[2.5rem] border border-white/5 shadow-inner overflow-x-auto w-full md:w-auto no-scrollbar">
                        {[
                            { id: 'content', label: 'Curriculum', icon: <BookOpenIcon size={16}/> },
                            { id: 'bench', label: 'Tactical Lab', icon: <MonitorIcon size={16}/> },
                            { id: 'creator', label: 'Creator', icon: <PlusIcon size={16}/> },
                            { id: 'solutions', label: 'Solutions', icon: <ClipboardListIcon size={16}/> }
                        ].map(t => (
                            <button
                                key={t.id}
                                onClick={() => { playClick(); setActiveTab(t.id as any); }}
                                className={`flex items-center gap-2 md:gap-3 px-6 md:px-10 py-3 md:py-4 rounded-[1.5rem] md:rounded-[1.8rem] text-[9px] md:text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === t.id ? 'bg-accent text-white shadow-2xl shadow-accent/40 scale-105' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
                            >
                                <span className="shrink-0">{t.icon}</span>
                                <span className={activeTab === t.id ? 'block' : 'hidden md:block'}>{t.label}</span>
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center justify-between w-full md:w-auto gap-4 md:gap-10">
                        <div className="flex items-center gap-4 md:gap-10 border-r border-white/10 pr-4 md:pr-10">
                            <div className="text-right">
                                <p className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-accent/60 mb-0.5">Balance</p>
                                <p className="text-sm md:text-xl font-black text-white font-mono tracking-tight">${credits}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-accent/60 mb-0.5">Neural Exp</p>
                                <p className="text-sm md:text-xl font-black text-accent font-mono tracking-tight">{xp} XP</p>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-3 md:p-5 hover:bg-red-500/10 hover:text-red-500 text-text-secondary rounded-2xl md:rounded-3xl transition-all"><XIcon size={24}/></button>
                    </div>
                </header>

                <div className="flex-grow flex overflow-hidden relative">
                    {/* Dynamic Sidebar - Responsive Overlay */}
                    <aside className={`${sidebarOpen ? 'w-full md:w-96 translate-x-0' : 'w-0 -translate-x-full md:translate-x-0'} absolute md:relative inset-y-0 left-0 bg-background-primary md:bg-background-secondary/20 border-r border-white/5 transition-all duration-700 overflow-hidden flex flex-col shrink-0 z-[60]`}>
                        <div className="p-8 md:p-12 space-y-12 academy-sidebar overflow-y-auto h-full custom-scrollbar">
                            <section>
                                <div className="flex items-center justify-between mb-8">
                                    <h4 className="text-[11px] font-black text-accent uppercase tracking-[0.6em]">Skill Matrix</h4>
                                    <button onClick={() => setSidebarOpen(false)} className="md:hidden p-2 text-text-secondary"><XIcon size={20}/></button>
                                </div>
                                <div className="space-y-3 mb-16">
                                    {Object.keys(academyContent).map(s => (
                                        <button 
                                            key={s} 
                                            onClick={() => { playClick(); setSkill(s); setActiveTab('content'); setActiveModule(0); }}
                                            className={`w-full text-left px-6 py-5 rounded-2xl border text-[11px] font-black uppercase tracking-widest transition-all ${skill === s ? 'bg-accent/10 border-accent/40 text-white shadow-xl translate-x-2' : 'bg-black/20 border-transparent text-text-secondary hover:bg-white/5 hover:translate-x-1'}`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>

                                <h4 className="text-[11px] font-black text-accent uppercase tracking-[0.6em] mb-8">Curriculum Node</h4>
                                <div className="space-y-4">
                                    {subjectData.track.map((mod: any, i: number) => {
                                        const isCompleted = completedModules.includes(mod.id);
                                        const isActive = safeActiveModule === i;
                                        return (
                                            <button 
                                                key={mod.id} 
                                                onClick={() => { playClick(); setActiveModule(i); setActiveTab('content'); }}
                                                className={`w-full text-left p-6 rounded-2xl border transition-all flex items-center justify-between group ${isActive ? 'bg-accent/10 border-accent/40 text-white shadow-[0_20px_40px_rgba(0,0,0,0.5)]' : 'bg-black/20 border-transparent text-text-secondary hover:border-white/10 hover:text-text-primary'}`}
                                            >
                                                <div className="flex items-center gap-6">
                                                    <span className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono text-[12px] font-black transition-all ${isActive ? 'bg-accent text-white shadow-[0_0_25px_hsla(var(--accent-hsl)/0.5)]' : 'bg-white/5 text-white/30 group-hover:bg-white/10'}`}>
                                                        {i + 1}
                                                    </span>
                                                    <div className="flex flex-col">
                                                        <span className="text-[12px] font-black uppercase tracking-widest leading-none mb-2">{mod.title}</span>
                                                        <span className="text-[10px] font-bold opacity-40 uppercase tracking-tighter">{mod.type}</span>
                                                    </div>
                                                </div>
                                                {isCompleted && <CheckCircleIcon size={20} className="text-accent" />}
                                            </button>
                                        );
                                    })}
                                </div>
                            </section>

                            <section className="p-10 bg-accent/5 rounded-[3rem] border border-accent/10 space-y-6 shadow-2xl">
                                <div className="flex items-center gap-4 text-accent">
                                    <TrophyIcon size={24}/>
                                    <span className="text-[11px] font-black uppercase tracking-widest">Rewards Unlocked</span>
                                </div>
                                <p className="text-[11px] text-text-secondary font-medium leading-relaxed">Complete this neural path to unseal your <b>${subjectData.reward || 0}</b> credit node.</p>
                                <button className="w-full py-5 bg-accent/20 text-accent rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed" disabled={totalProgress < 100}>UNSEAL_VAULT</button>
                            </section>
                        </div>
                    </aside>

                    {/* Main High-Performance Content Area */}
                    <main className="flex-grow flex flex-col overflow-hidden relative">
                        <div className="absolute inset-0 neural-grid opacity-[0.06] pointer-events-none"></div>

                        <div className="flex-grow overflow-y-auto p-8 md:p-16 lg:p-24 xl:p-32 custom-scrollbar relative z-10 w-full overflow-x-hidden">
                            {activeTab === 'creator' ? (
                                <div className="max-w-5xl mx-auto">
                                    <CourseCreator />
                                </div>
                            ) : activeTab === 'content' ? (
                                <div className="max-w-4xl mx-auto space-y-12 md:space-y-20 animate-in fade-in slide-in-from-bottom-10 duration-1000">
                                    <div className="space-y-8 md:space-y-10">
                                        <div className="flex flex-wrap items-center gap-4 md:gap-6">
                                            <span className="px-5 py-2 bg-accent/10 border border-accent/20 rounded-xl text-accent text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em] md:tracking-[0.5em]">{activeLesson.type}</span>
                                            <span className="hidden sm:block h-px w-20 bg-white/10"></span>
                                            <span className="text-text-secondary text-[10px] md:text-[12px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] opacity-60">Module {safeActiveModule + 1} of {trackLength}</span>
                                        </div>
                                        <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-white uppercase tracking-tighter leading-[1] md:leading-[0.8] drop-shadow-2xl">{activeLesson.title}</h1>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-16 py-6 md:py-10 border-y border-white/5">
                                            <div className="flex flex-col gap-1 md:gap-2">
                                                <span className="text-[9px] md:text-[10px] font-black text-accent uppercase tracking-[0.3em] md:tracking-[0.5em] mb-1">Challenge Level</span>
                                                <span className="text-sm md:text-base font-black text-white uppercase tracking-widest">{subjectData.difficulty}</span>
                                            </div>
                                            <div className="flex flex-col gap-1 md:gap-2">
                                                <span className="text-[9px] md:text-[10px] font-black text-accent uppercase tracking-[0.3em] md:tracking-[0.5em] mb-1">Contract Value</span>
                                                <span className="text-sm md:text-base font-black text-green-500 uppercase tracking-widest">${subjectData.reward || 0} Credits</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="course-content space-y-10">
                                        <p className="text-base sm:text-lg md:text-2xl leading-relaxed md:leading-[1.85] text-text-secondary font-medium tracking-tight">{activeLesson.content}</p>
                                        
                                        {activeLesson.code && (
                                            <div className="space-y-4 md:space-y-6 mt-10 md:mt-16">
                                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-2">
                                                    <h4 className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] text-accent/60">Source Implementation</h4>
                                                    <button onClick={() => {navigator.clipboard.writeText(activeLesson.code); playClick();}} className="text-[9px] md:text-[11px] font-black uppercase tracking-widest text-text-secondary hover:text-white transition-colors flex items-center gap-2">
                                                        <CopyIcon size={12}/> Copy Code
                                                    </button>
                                                </div>
                                                <div className="code-snippet-wrapper max-w-full overflow-hidden">
                                                    <pre className="code-snippet group relative overflow-x-auto ring-1 ring-white/5 p-4 md:p-8 rounded-2xl md:rounded-3xl bg-black/40">
                                                        <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                                                        <code className="relative z-10 leading-relaxed block text-[10px] md:text-sm whitespace-pre">{activeLesson.code}</code>
                                                    </pre>
                                                </div>
                                            </div>
                                        )}
                                        
                                        <div className="mt-12 md:mt-20 p-8 md:p-12 bg-background-secondary/60 rounded-[3rem] md:rounded-[4rem] border border-white/5 space-y-6 md:space-y-10 shadow-[0_40px_100px_rgba(0,0,0,0.8)] border-accent/10 relative overflow-hidden">
                                            <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-accent/5 blur-[80px] md:blur-[100px] pointer-events-none"></div>
                                            <div className="flex items-center gap-4 md:gap-5">
                                                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-accent animate-ping"></div>
                                                <h4 className="text-[10px] md:text-[12px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] text-white/40">Technical Objective</h4>
                                            </div>
                                            <p className="text-sm md:text-lg text-text-secondary leading-relaxed mb-0 font-medium">{trackLength > 0 ? `Verify the above logic in the Tactical Playground to synchronize weights and acquire 75 XP. System integrity checks must pass for credit allocation to your global balance.` : `Strategic node unsealed. Explore the neural matrix to find new objectives.`}</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-10 pt-12 md:pt-20 border-t border-white/5">
                                        <LiquidButton 
                                            size="xl"
                                            onClick={markAsComplete}
                                            className={`w-full sm:w-auto flex items-center justify-center gap-4 md:gap-6 py-6 md:py-8 px-12 md:px-20 text-sm md:text-base shadow-2xl ${completedModules.includes(activeLesson.id) ? 'bg-green-600 shadow-green-600/40 border-green-400' : ''}`}
                                        >
                                            <CheckCircleIcon size={24} className={completedModules.includes(activeLesson.id) ? 'animate-bounce' : ''} />
                                            <span>{completedModules.includes(activeLesson.id) ? 'NODE_VERIFIED' : 'SYNCHRONIZE_NODE'}</span>
                                        </LiquidButton>
                                        {activeModule < trackLength - 1 && (
                                            <LiquidButton 
                                                size="xl"
                                                onClick={() => setActiveModule(activeModule + 1)}
                                                className="w-full sm:w-auto px-10 md:px-16 py-6 md:py-8 border border-white/10 rounded-full text-[10px] md:text-[12px] shadow-xl"
                                            >
                                                Advance Sequence
                                            </LiquidButton>
                                        )}
                                    </div>
                                </div>
                            ) : activeTab === 'bench' ? (
                                <div className="max-w-5xl mx-auto h-auto md:h-full space-y-12 md:space-y-16 flex flex-col">
                                    <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
                                        <div className="space-y-2 md:space-y-3">
                                            <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">Tactical Laboratory</h3>
                                            <p className="text-[9px] md:text-[11px] font-black text-accent uppercase tracking-[0.4em] md:tracking-[0.7em] opacity-60">Kernel_Synthesis_Compiler_v9.6_Live</p>
                                        </div>
                                        <button onClick={playClick} className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-[9px] md:text-[11px] font-black uppercase tracking-widest text-text-secondary hover:text-accent transition-all hover:border-accent/40 shadow-2xl">
                                            <RefreshIcon size={16}/> Purge Active Buffer
                                        </button>
                                    </div>
                                    
                                    <div className="flex-grow flex flex-col gap-8 md:gap-12 min-h-[400px]">
                                        <div className="flex-grow bg-black/80 border border-white/5 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-16 relative overflow-hidden group shadow-[0_50px_150px_rgba(0,0,0,0.9)] border-accent/20">
                                            <div className="absolute top-6 md:top-10 right-8 md:right-16 text-[9px] md:text-[11px] font-black text-accent/40 uppercase tracking-[0.4em] md:tracking-[0.6em]">NEURAL_SANDBOX_ID_0x4F8</div>
                                            <textarea
                                                placeholder="// Initializing Tactical Link... Start implementation here to earn XP."
                                                className="w-full h-full bg-transparent text-accent font-mono text-lg md:text-2xl outline-none resize-none leading-relaxed placeholder:opacity-10 caret-accent"
                                            />
                                            <div className="absolute bottom-10 md:bottom-16 right-8 md:right-16 flex gap-8">
                                                <LiquidButton onClick={markAsComplete} className="px-10 md:px-14 py-4 md:py-6 text-accent flex items-center gap-3 md:gap-5 shadow-[0_0_50px_hsla(var(--accent-hsl)/0.3)]">
                                                    <PlayIcon size={18}/> COMMIT_PAYLOAD
                                                </LiquidButton>
                                            </div>
                                        </div>
                                        <div className="h-40 md:h-56 bg-black/95 border border-white/10 rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 font-mono text-[10px] md:text-[12px] overflow-auto flex flex-col border-accent/10 shadow-inner">
                                            <div className="flex items-center gap-4 mb-4 md:mb-6 opacity-30 uppercase tracking-[0.4em] md:tracking-[0.5em] font-black">
                                                <TerminalIcon size={18} className="text-accent" />
                                                <span>Runtime_Feed</span>
                                            </div>
                                            <pre className="text-green-500 font-bold opacity-40 animate-pulse tracking-tight whitespace-pre-wrap">SYSTEM_READY: Waiting for code ingress protocol...</pre>
                                            <pre className="text-accent font-bold opacity-20 text-[8px] md:text-[10px] mt-2 whitespace-pre-wrap">LINK_STABLE: 12ms | KERNEL: ACTIVE | NODES: 42/42</pre>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="max-w-4xl mx-auto space-y-20 py-40 text-center animate-in fade-in zoom-in-95 duration-1000">
                                    <div className="w-32 h-32 bg-accent/10 rounded-[3.5rem] flex items-center justify-center text-accent mx-auto mb-14 shadow-[0_0_100px_hsla(var(--accent-hsl)/0.4)] border border-accent/20 animate-pulse">
                                        <ShieldCheckIcon size={64}/>
                                    </div>
                                    <div className="space-y-8">
                                        <h3 className="text-7xl font-black uppercase tracking-tighter text-white leading-none">Security Vector <br/><span className="text-accent italic">Encrypted.</span></h3>
                                        <p className="text-text-secondary text-2xl max-w-2xl mx-auto leading-relaxed font-medium tracking-tight">Access Prohibited. Solutions are only unsealed after verified module execution in the Tactical Laboratory. All attempts are logged at the kernel level.</p>
                                    </div>
                                    <button onClick={() => setActiveTab('bench')} className="btn-neuro py-8 px-20 text-[12px] tracking-[0.5em] shadow-2xl">Initialize Bench Access</button>
                                </div>
                            )}
                        </div>
                    </main>
                </div>

                {/* Tactical Footer */}
                <footer className="h-20 bg-background-secondary border-t border-white/5 flex items-center justify-between px-16 shrink-0 text-[10px] font-black text-text-secondary uppercase tracking-[0.6em] opacity-40">
                    <div className="flex gap-16">
                        <span className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]"></div> System_Uplink_Optimal</span>
                        <span>Session_Uptime: 09:12:44</span>
                        <span className="text-accent">Earning_Mode: ACTIVE</span>
                    </div>
                    <div className="flex gap-16">
                        <span>Active_Node: {skill}</span>
                        <span>Node_Auth_ID: {Math.random().toString(16).substr(2, 10).toUpperCase()}</span>
                    </div>
                </footer>
            </div>
        </div>
    );
}