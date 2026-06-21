import React, { useState, useEffect, useRef } from 'react';
import { 
    SearchIcon, 
    CommandIcon, 
    SunIcon, 
    MoonIcon,
    BriefcaseIcon,
    CodeIcon,
    DownloadIcon,
    GithubIcon,
    EyeIcon,
    ShieldCheckIcon
} from './icons';
import { useTheme } from '../hooks/useTheme';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { useStore } from '../store/useStore';

interface Action {
    id: string;
    label: string;
    icon: React.ReactNode;
    shortcut?: string[];
    perform: () => void;
}

const CommandPalette: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const { theme, setTheme } = useTheme();
    const { playClick, playOpen, playClose } = useSoundEffects();
    const { openResume, openAdmin } = useStore();
    const inputRef = useRef<HTMLInputElement>(null);

    const actions: Action[] = [
        {
            id: 'admin',
            label: 'Open Admin Control',
            icon: <ShieldCheckIcon size={18} />,
            shortcut: ['A'],
            perform: () => openAdmin()
        },
        {
            id: 'home',
            label: 'Go to Home',
            icon: <CommandIcon size={18} />,
            perform: () => { window.scrollTo({ top: 0, behavior: 'smooth' }); }
        },
        {
            id: 'about',
            label: 'Go to Intel',
            icon: <CommandIcon size={18} />,
            perform: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        },
        {
            id: 'projects',
            label: 'View Archive',
            icon: <CodeIcon size={18} />,
            perform: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
        },
        {
            id: 'experience',
            label: 'View Origin',
            icon: <BriefcaseIcon size={18} />,
            perform: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
        },
        {
            id: 'theme',
            label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
            icon: theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />,
            shortcut: ['T'],
            perform: () => setTheme(theme === 'dark' ? 'light' : 'dark')
        },
        {
            id: 'view-resume',
            label: 'View Holographic Resume',
            icon: <EyeIcon size={18} />,
            perform: () => openResume()
        },
        {
            id: 'download-resume',
            label: 'Download Resume',
            icon: <DownloadIcon size={18} />,
            perform: () => window.open('/resume.html', '_blank')
        }
    ];

    const filteredActions = actions.filter(action => 
        action.label.toLowerCase().includes(query.toLowerCase())
    );

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsOpen(prev => !prev);
            }
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        if (isOpen) {
            playOpen();
            setTimeout(() => inputRef.current?.focus(), 50);
        } else {
            playClose();
            setQuery('');
            setSelectedIndex(0);
        }
    }, [isOpen]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => (prev + 1) % filteredActions.length);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => (prev - 1 + filteredActions.length) % filteredActions.length);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            const action = filteredActions[selectedIndex];
            if (action) {
                playClick();
                action.perform();
                setIsOpen(false);
            }
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[20vh] px-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
            
            <div className="relative w-full max-w-xl bg-glass-bg backdrop-blur-xl border border-glass-border rounded-2xl shadow-2xl overflow-hidden animate-fast-up">
                <div className="flex items-center px-4 border-b border-glass-border">
                    <SearchIcon size={16} className="text-text-secondary" />
                    <input 
                        ref={inputRef}
                        type="text" 
                        placeholder="Neural Query..." 
                        className="w-full bg-transparent border-none py-3 px-4 text-sm text-text-primary focus:outline-none placeholder:text-text-secondary/50 font-black uppercase tracking-tighter"
                        value={query}
                        onChange={e => { setQuery(e.target.value); setSelectedIndex(0); }}
                        onKeyDown={handleKeyDown}
                    />
                </div>

                <div className="max-h-[50vh] overflow-y-auto py-1">
                    {filteredActions.map((action, index) => (
                        <button
                            key={action.id}
                            onClick={() => {
                                playClick();
                                action.perform();
                                setIsOpen(false);
                            }}
                            onMouseEnter={() => setSelectedIndex(index)}
                            className={`w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors ${
                                index === selectedIndex 
                                    ? 'bg-accent/10 text-accent border-l-2 border-accent' 
                                    : 'text-text-secondary border-l-2 border-transparent'
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                <span className={index === selectedIndex ? 'text-accent' : 'text-text-secondary opacity-50'}>
                                    {action.icon}
                                </span>
                                <span className={`text-[10px] font-black uppercase tracking-widest ${index === selectedIndex ? 'text-text-primary' : ''}`}>
                                    {action.label}
                                </span>
                            </div>
                            {action.shortcut && (
                                <div className="flex gap-1">
                                    {action.shortcut.map(key => (
                                        <kbd key={key} className="hidden md:inline-block px-1.5 py-0.5 bg-background-tertiary border border-glass-border rounded text-[8px] font-mono text-text-secondary">
                                            {key}
                                        </kbd>
                                    ))}
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CommandPalette;