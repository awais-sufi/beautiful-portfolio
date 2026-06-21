import React, { useRef, useState, useEffect } from 'react';
import { useTheme } from '../hooks/useTheme';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { useStore } from '../store/useStore';
import { 
    SunIcon, 
    MoonIcon, 
    PaletteIcon, 
    CommandIcon, 
    ArrowUpIcon,
    GithubIcon,
    EyeIcon,
    Volume2Icon,
    VolumeXIcon,
    HandIcon,
    ShieldCheckIcon
} from './icons';
import ColorPicker from './ColorPicker';

const Dock: React.FC = () => {
    const { theme, setTheme, accentColor, setAccentColor } = useTheme();
    const { openResume, isSoundEnabled, toggleSound, isHandScrollActive, toggleHandScroll, config, openAdmin } = useStore();
    const { playClick, playHover } = useSoundEffects();
    const [pickerOpen, setPickerOpen] = useState(false);
    const dockRef = useRef<HTMLDivElement>(null);
    const [mouseX, setMouseX] = useState<number | null>(null);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleThemeToggle = () => {
        playClick();
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const handleCommandPalette = () => {
        playClick();
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }));
    };

    const handleScrollTop = () => {
        playClick();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleResumeClick = () => {
        playClick();
        openResume();
    };
    
    const handleSoundToggle = () => {
        if (!isSoundEnabled) playClick(); 
        toggleSound();
    };

    const handleHandScrollToggle = () => {
        playClick();
        toggleHandScroll();
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        setMouseX(e.clientX);
    };

    const handleMouseLeave = () => {
        setMouseX(null);
    };

    const items = [
        { id: 'theme', icon: theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />, label: 'Theme', onClick: handleThemeToggle },
        { id: 'color', icon: <PaletteIcon size={18} />, label: 'Accent', onClick: () => setPickerOpen(!pickerOpen) },
        { id: 'cmd', icon: <CommandIcon size={18} />, label: 'Search', onClick: handleCommandPalette },
        { id: 'top', icon: <ArrowUpIcon size={18} />, label: 'Top', onClick: handleScrollTop },
        { id: 'resume', icon: <EyeIcon size={18} />, label: 'CV', onClick: handleResumeClick },
        { id: 'sound', icon: isSoundEnabled ? <Volume2Icon size={18} /> : <VolumeXIcon size={18} />, label: isSoundEnabled ? 'Mute' : 'Unmute', onClick: handleSoundToggle },
        { id: 'github', icon: <GithubIcon size={18} />, label: 'GitHub', onClick: () => window.open(config?.socialLinks?.github || 'https://github.com/awais-sufi', '_blank') },
    ];

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const baseWidth = isMobile ? 38 : 48;
    const distanceLimit = 120;

    return (
        <div className={`fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center transition-opacity duration-500 ease-in-out w-[95%] sm:w-auto ${isScrolled && mouseX === null ? 'opacity-50 hover:opacity-100' : 'opacity-100'}`}>
             {pickerOpen && (
                <div className="mb-4 sm:mb-6 animate-in">
                    <ColorPicker currentColor={accentColor} onColorChange={(c) => { setAccentColor(c); setPickerOpen(false); }} />
                </div>
            )}
            
            <div 
                ref={dockRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="flex items-end gap-1.5 sm:gap-2 px-2 py-2 sm:px-4 sm:py-3 bg-black/40 backdrop-blur-3xl border border-white/5 rounded-2xl sm:rounded-[2rem] shadow-2xl transition-all duration-700 hover:bg-black/60 w-full justify-center sm:w-auto overflow-x-auto no-scrollbar"
            >
                {items.map((item) => {
                    let width = baseWidth;
                    
                    if (!isMobile && mouseX !== null && dockRef.current) {
                        const rect = dockRef.current.getBoundingClientRect();
                        const itemIdx = items.indexOf(item);
                        const itemX = rect.left + itemIdx * (baseWidth + 8) + baseWidth / 2 + 16; 
                        const distance = Math.abs(mouseX - itemX);
                        
                        if (distance < distanceLimit) {
                            const scale = 1 + 0.3 * Math.cos((Math.PI * distance) / (distanceLimit * 1.2)); 
                            width = baseWidth * scale;
                        }
                    }

                    return (
                        <button
                            key={item.id}
                            onClick={item.onClick}
                            onMouseEnter={() => playHover()}
                            className={`relative group flex-shrink-0 flex items-center justify-center rounded-xl sm:rounded-2xl border transition-all duration-300 shadow-xl bg-white/[0.02] border-white/5 text-white/40 hover:bg-white hover:text-black hover:border-white`}
                            style={{ 
                                width: `${width}px`, 
                                height: `${width}px` 
                            }}
                            aria-label={item.label}
                        >
                            <div className="pointer-events-none transform transition-transform duration-300 group-hover:scale-110">
                                {item.icon}
                            </div>
                            
                            {!isMobile && (
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-white text-black text-[7px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap backdrop-blur-md shadow-2xl font-display font-medium uppercase tracking-[0.3em]">
                                    {item.label}
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default Dock;
