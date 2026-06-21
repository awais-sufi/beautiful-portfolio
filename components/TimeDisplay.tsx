
import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../hooks/useTheme';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { SunIcon, MoonIcon, CloudIcon, CloudRainIcon, WindIcon, DropletIcon } from './icons';

interface WeatherData {
    temp: number;
    condition: 'Sunny' | 'Cloudy' | 'Rain' | 'Clear';
    humidity: number;
    windSpeed: number;
}

const getLocalLocation = () => {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    const label = timezone.split('/').pop()?.replace(/_/g, ' ').toUpperCase() || 'LOCAL';

    return { label, timezone };
};

const TimeDisplay: React.FC = () => {
    const [time, setTime] = useState<Date | null>(null);
    const [uptime, setUptime] = useState(0);
    const [isExpanded, setIsExpanded] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [localLocation] = useState(() => getLocalLocation());
    
    const { theme, setTheme, accentColor } = useTheme();
    const { playHover, playClick } = useSoundEffects();
    
    const startTimeRef = useRef<number>(Date.now());

    useEffect(() => {
        setMounted(true);
        
        const update = () => {
            const now = new Date();
            setTime(now);
            // Calculate uptime in seconds
            setUptime(Math.floor((Date.now() - startTimeRef.current) / 1000));
        };
        
        update();
        const interval = setInterval(update, 1000);
        
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });

        generateWeather();

        return () => {
            clearInterval(interval);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const toggleTheme = (e: React.MouseEvent) => {
        playClick(e);
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const generateWeather = () => {
        const hour = new Date().getHours();
        const isNight = hour < 6 || hour > 18;
        const baseTemp = isNight ? 15 : 22;

        setWeather({
            temp: Math.floor(baseTemp + 3),
            condition: isNight ? 'Clear' : 'Sunny',
            humidity: 58,
            windSpeed: 12
        });
    };

    if (!mounted || !time) return null;

    // Formatters
    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    const formatUptime = (totalSeconds: number) => {
        const hrs = Math.floor(totalSeconds / 3600);
        const mins = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;
        return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const location = localLocation.label;
    const utcTime = time.toISOString().split('T')[1].split('.')[0];
    
    // Visual Calculations
    const secondsPct = (time.getSeconds() / 60) * 100;
    const dayProgress = ((time.getHours() * 60 + time.getMinutes()) / (24 * 60)) * 100;

    const getWeatherIcon = () => {
        if (!weather) return <div className="w-4 h-4 rounded-full border-2 border-t-accent border-r-transparent animate-spin"></div>;
        switch (weather.condition) {
            case 'Sunny': return <SunIcon size={16} className="text-yellow-400" />;
            case 'Clear': return <MoonIcon size={16} className="text-blue-300" />;
            case 'Cloudy': return <CloudIcon size={16} className="text-gray-400" />;
            case 'Rain': return <CloudRainIcon size={16} className="text-blue-400" />;
            default: return <SunIcon size={16} />;
        }
    };

    return (
        <div 
            className={`fixed bottom-6 left-6 z-[60] font-mono hidden md:flex items-end transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer ${isScrolled && !isExpanded ? 'opacity-40 hover:opacity-100' : 'opacity-100'}`}
            onMouseEnter={() => { setIsExpanded(true); playHover(); }}
            onMouseLeave={() => setIsExpanded(false)}
            onClick={toggleTheme}
        >
            <style>{`
                .temporal-node {
                    background: hsla(var(--background-secondary-hsl) / 0.4);
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                    border: 1px solid hsla(var(--glass-border) / 0.3);
                    box-shadow: 
                        0 4px 6px -1px rgba(0, 0, 0, 0.1), 
                        0 2px 4px -1px rgba(0, 0, 0, 0.06),
                        inset 0 1px 0 0 rgba(255, 255, 255, 0.1);
                    border-radius: 16px;
                    transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
                    min-width: 180px;
                }
                
                .temporal-node:hover {
                    background: hsla(var(--background-secondary-hsl) / 0.6);
                    border-color: hsla(var(--accent-hsl) / 0.3);
                    box-shadow: 
                        0 10px 15px -3px rgba(0, 0, 0, 0.1), 
                        0 4px 6px -2px rgba(0, 0, 0, 0.05),
                        0 0 20px hsla(var(--accent-hsl) / 0.1);
                }

                .scan-line {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(to bottom, transparent, hsla(var(--accent-hsl) / 0.03), transparent);
                    transform: translateY(-100%);
                    animation: scan 6s linear infinite;
                    pointer-events: none;
                }

                @keyframes scan {
                    0% { transform: translateY(-100%); }
                    100% { transform: translateY(100%); }
                }

                .binary-dot {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .binary-dot.active {
                    background-color: hsla(var(--accent-hsl));
                    box-shadow: 0 0 8px hsla(var(--accent-hsl));
                    transform: scale(1.2);
                }
            `}</style>

            {/* Main HUD */}
            <div className={`temporal-node relative overflow-hidden group`}>
                <div className="scan-line"></div>
                
                <div className="flex flex-col p-4">
                    {/* Header Row */}
                    <div className="flex items-center gap-4">
                        {/* Radial Seconds Indicator */}
                        <div className="relative w-10 h-10 flex-shrink-0 flex items-center justify-center">
                            <svg className="w-full h-full -rotate-90 transform">
                                <circle cx="20" cy="20" r="18" className="stroke-text-secondary/20" strokeWidth="2" fill="none" />
                                <circle 
                                    cx="20" cy="20" r="18" 
                                    stroke={accentColor} 
                                    strokeWidth="2" 
                                    fill="none" 
                                    strokeDasharray="113" 
                                    strokeDashoffset={113 - (113 * secondsPct) / 100}
                                    strokeLinecap="round"
                                    className="transition-all duration-1000 linear opacity-90"
                                />
                            </svg>
                            <div className="absolute w-1.5 h-1.5 bg-accent rounded-full animate-pulse shadow-[0_0_10px_currentColor]"></div>
                        </div>

                        {/* Primary Time Display */}
                        <div className="flex flex-col">
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-text-primary tracking-widest tabular-nums drop-shadow-sm">
                                    {formatTime(time)}
                                </span>
                            </div>
                            <span className="text-[10px] font-bold text-accent uppercase tracking-[0.2em]">
                                {location}
                            </span>
                        </div>
                    </div>
                    
                    {/* Expanded Data Panel */}
                    <div 
                        className={`grid overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                            isExpanded ? 'grid-rows-[1fr] opacity-100 mt-4 border-t border-glass-border pt-3' : 'grid-rows-[0fr] opacity-0 mt-0 border-t-0 pt-0'
                        }`}
                    >
                        <div className="min-h-0">
                            <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-[10px] text-text-secondary uppercase tracking-wider">
                                
                                {/* Row 1 */}
                                <div className="flex flex-col gap-0.5">
                                    <span className="opacity-70">UTC Sync</span>
                                    <span className="text-text-primary tabular-nums font-medium">{utcTime}</span>
                                </div>
                                <div className="flex flex-col gap-0.5 text-right">
                                    <span className="opacity-70">Session</span>
                                    <span className="text-accent tabular-nums font-medium">{formatUptime(uptime)}</span>
                                </div>

                                {/* Row 2 */}
                                <div className="flex flex-col gap-0.5">
                                    <span className="opacity-70">Latency</span>
                                    <span className="text-green-500 font-medium flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                        24ms
                                    </span>
                                </div>
                                <div className="flex flex-col gap-1 text-right">
                                    <span className="opacity-70">Day Cycle</span>
                                    <div className="w-full h-1 bg-background-tertiary rounded-full overflow-hidden ml-auto max-w-[60px]">
                                        <div className="h-full bg-yellow-500 transition-all duration-1000" style={{ width: `${dayProgress}%` }}></div>
                                    </div>
                                </div>
                                
                                {/* Divider */}
                                <div className="col-span-2 h-px bg-glass-border opacity-50 my-1"></div>
                                
                                {/* Weather Row 1 */}
                                <div className="flex items-center justify-between col-span-2">
                                    <div className="flex items-center gap-2">
                                        {getWeatherIcon()}
                                        <span className="text-text-primary font-bold text-sm">
                                            {weather ? `${weather.temp}°C` : '...'}
                                        </span>
                                    </div>
                                    <span className="text-text-primary font-medium">
                                        {weather ? weather.condition.toUpperCase() : ''}
                                    </span>
                                </div>

                                {/* Weather Row 2 */}
                                <div className="flex justify-between items-center col-span-2 opacity-80">
                                    <div className="flex items-center gap-1.5" title="Humidity">
                                        <DropletIcon size={12} className="text-blue-400" />
                                        <span className="tabular-nums font-medium text-text-primary">{weather ? `${weather.humidity}%` : '--'}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5" title="Wind Speed">
                                        <WindIcon size={12} className="text-gray-400" />
                                        <span className="tabular-nums font-medium text-text-primary">{weather ? `${weather.windSpeed} km/h` : '--'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative Corners */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-tl-md"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-br-md"></div>
            </div>

            {/* Binary Side Decoration */}
            <div className={`flex flex-col gap-1.5 ml-3 pb-4 transition-all duration-500 ${isExpanded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                {[...Array(6)].map((_, i) => (
                    <div 
                        key={i} 
                        className={`w-1.5 h-1.5 rounded-full binary-dot ${i % 2 === 0 ? 'active' : 'bg-text-secondary/20'}`} 
                    />
                ))}
            </div>
        </div>
    );
};

export default TimeDisplay;
