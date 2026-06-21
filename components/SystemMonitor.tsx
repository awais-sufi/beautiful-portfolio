import React, { useEffect, useState, useRef } from 'react';
import { analytics, SystemMetrics } from '../services/analytics';
import { MonitorIcon, MinimizeIcon, DragIcon } from './icons';

const SystemMonitor: React.FC = () => {
    const [metrics, setMetrics] = useState<SystemMetrics | null>(null);
    const [isCollapsed, setIsCollapsed] = useState(true);
    const monitorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        return analytics.subscribe(setMetrics);
    }, []);

    if (!metrics) return null;

    return (
        <div 
            ref={monitorRef}
            className={`fixed top-24 left-6 z-[150] hidden md:block transition-all duration-700 ${isCollapsed ? 'w-10 h-10' : 'w-56'}`}
        >
            <div className="bg-black/60 backdrop-blur-3xl border border-white/5 rounded-[1.5rem] shadow-2xl overflow-hidden h-full">
                <button 
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="w-full h-10 flex items-center justify-center text-white/40 hover:bg-white/5 hover:text-white transition-all"
                >
                    {isCollapsed ? <MonitorIcon size={18} /> : (
                        <div className="flex justify-between w-full px-5 items-center">
                            <span className="text-[8px] font-display font-medium tracking-[0.3em] text-white/40 uppercase">LIVE_TELEMETRY</span>
                            <MinimizeIcon size={10} />
                        </div>
                    )}
                </button>

                {!isCollapsed && (
                    <div className="p-5 space-y-4 font-display text-[9px] animate-in slide-in-from-top-2">
                        <div className="space-y-2">
                            <div className="flex justify-between items-center opacity-40">
                                <span>LATENCY</span>
                                <span>{metrics.latency.toFixed(0)}MS</span>
                            </div>
                            <div className="w-full h-[1px] bg-white/5">
                                <div className="h-full bg-white/40 transition-all duration-700" style={{ width: `${Math.min(metrics.latency, 100)}%` }}></div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center opacity-40">
                                <span>SYSTEM_LOAD</span>
                                <span>{metrics.cpu.toFixed(1)}%</span>
                            </div>
                            <div className="w-full h-[1px] bg-white/5">
                                <div className="h-full bg-white/40 transition-all duration-700" style={{ width: `${metrics.cpu}%` }}></div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SystemMonitor;