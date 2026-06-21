import React, { useEffect, useRef, useState } from 'react';
import { HandIcon, RefreshIcon } from './icons';
import Loader from './Loader';
import { useSoundEffects } from '../hooks/useSoundEffects';

const loadScript = (src: string) => new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
        if (existing.dataset.loaded === 'true') {
            resolve();
            return;
        }
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
        return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.crossOrigin = 'anonymous';
    script.async = true;
    script.onload = () => {
        script.dataset.loaded = 'true';
        resolve();
    };
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
});

const loadMediaPipeHands = async () => {
    (window as any).Module = (window as any).Module || {};
    (window as any).Module.arguments = (window as any).Module.arguments || [];

    await loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/hands.js');
    await loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/drawing_utils@0.4.1646424915/drawing_utils.js');
};

const HandScroll: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isInitialized, setIsInitialized] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const { playClick } = useSoundEffects();
    
    // Neural Interaction Engine State
    const lastY = useRef<number | null>(null);
    const isPinching = useRef(false);
    const pinchStartTime = useRef<number>(0);
    const handsRef = useRef<any>(null);
    const animationFrameRef = useRef<number | null>(null);
    const lastProcessTime = useRef<number>(0);

    useEffect(() => {
        let stream: MediaStream | null = null;

        const onResults = (results: any) => {
            const canvasCtx = canvasRef.current?.getContext('2d');
            if (!canvasCtx || !canvasRef.current) return;
            
            canvasCtx.save();
            canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
            
            if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
                const landmarks = results.multiHandLandmarks[0];
                const indexTip = landmarks[8];
                const thumbTip = landmarks[4];
                
                // Mirror mapping index finger to screen coordinates
                const screenX = (1 - indexTip.x) * window.innerWidth;
                const screenY = indexTip.y * window.innerHeight;

                // Neural Logic: Pinch Detection (Distance between Thumb and Index)
                const distance = Math.hypot(indexTip.x - thumbTip.x, indexTip.y - thumbTip.y);
                const isCurrentlyPinching = distance < 0.055;

                // Visual Skeleton Feedback - Simplified for performance
                const activeColor = isCurrentlyPinching ? '#ef4444' : '#2dd4bf';
                if ((window as any).drawConnectors) {
                    (window as any).drawConnectors(canvasCtx, landmarks, (window as any).HAND_CONNECTIONS, { color: activeColor, lineWidth: 2 });
                    (window as any).drawLandmarks(canvasCtx, [landmarks[8], landmarks[4]], { color: '#3b82f6', lineWidth: 1, radius: 2 });
                }

                // Interaction Dispatcher
                if (isCurrentlyPinching && !isPinching.current) {
                    isPinching.current = true;
                    pinchStartTime.current = Date.now();
                    lastY.current = indexTip.y;
                    triggerMouseEvent('mousedown', screenX, screenY);
                } else if (isCurrentlyPinching && isPinching.current) {
                    if (lastY.current !== null) {
                        const deltaY = (indexTip.y - lastY.current) * window.innerHeight * 1.5;
                        window.scrollBy({ top: deltaY, behavior: 'auto' });
                    }
                    lastY.current = indexTip.y;
                } else if (!isCurrentlyPinching && isPinching.current) {
                    triggerMouseEvent('mouseup', screenX, screenY);
                    const duration = Date.now() - pinchStartTime.current;
                    if (duration < 350) {
                        triggerMouseEvent('click', screenX, screenY);
                        playClick();
                    }
                    isPinching.current = false;
                    lastY.current = null;
                } else {
                    // Update global cursor position via simulated mousemove
                    window.dispatchEvent(new MouseEvent('mousemove', {
                        clientX: screenX,
                        clientY: screenY,
                        bubbles: true
                    }));
                }
            } else {
                if (isPinching.current) isPinching.current = false;
                lastY.current = null;
            }
            canvasCtx.restore();
        };

        const triggerMouseEvent = (type: string, x: number, y: number) => {
            const target = document.elementFromPoint(x, y);
            if (target) {
                target.dispatchEvent(new MouseEvent(type, {
                    clientX: x,
                    clientY: y,
                    bubbles: true,
                    cancelable: true,
                    view: window,
                    detail: 1
                }));
            }
        };

        const startNeuralEngine = async () => {
            try {
                await loadMediaPipeHands();
                if (!(window as any).Hands) throw new Error("Neural core scripts missing.");

                handsRef.current = new (window as any).Hands({
                    locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
                });

                handsRef.current.setOptions({
                    maxNumHands: 1,
                    modelComplexity: 0, // 0 is fastest, 1 is balanced. Using 0 for maximum responsiveness.
                    minDetectionConfidence: 0.6,
                    minTrackingConfidence: 0.6
                });

                handsRef.current.onResults(onResults);

                stream = await navigator.mediaDevices.getUserMedia({ 
                    video: { width: 320, height: 240, frameRate: { ideal: 30 } } 
                });

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.onloadedmetadata = () => {
                        videoRef.current?.play();
                        setIsInitialized(true);
                        runTrackingLoop();
                    };
                }
            } catch (err: any) {
                console.error("Neural init failed:", err);
                setErrorMessage(err.message || "Camera access denied.");
            }
        };

        const runTrackingLoop = async () => {
            const now = performance.now();
            // Throttle to ~25-30 FPS to save CPU for site animations
            if (now - lastProcessTime.current > 33) {
                if (videoRef.current && handsRef.current && videoRef.current.readyState >= 2) {
                    await handsRef.current.send({ image: videoRef.current });
                }
                lastProcessTime.current = now;
            }
            animationFrameRef.current = requestAnimationFrame(runTrackingLoop);
        };

        startNeuralEngine();

        return () => {
            if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
            if (stream) stream.getTracks().forEach(track => track.stop());
            if (handsRef.current) handsRef.current.close();
        };
    }, []);

    return (
        <div className={`fixed bottom-24 left-6 z-[200] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${isMinimized ? 'w-12 h-12' : 'w-72'}`}>
            <div className="bg-black/95 backdrop-blur-3xl border border-white/20 rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.6)] overflow-hidden ring-1 ring-white/10 group">
                {/* Header */}
                <div className="p-3 bg-accent/20 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-2">
                        <HandIcon size={16} className={`${isInitialized ? 'text-accent animate-pulse' : 'text-white/20'}`} />
                        {!isMinimized && <span className="text-[9px] font-black uppercase tracking-[0.3em] text-accent">Neural Engine v5.0</span>}
                    </div>
                    <button 
                        onClick={() => { setIsMinimized(!isMinimized); playClick(); }} 
                        className="text-white/50 hover:text-white transition-colors p-1"
                    >
                        <RefreshIcon size={14} />
                    </button>
                </div>

                {!isMinimized && (
                    <div className="p-4 space-y-4">
                        <div className="relative aspect-video rounded-xl overflow-hidden bg-black/60 border border-white/10 shadow-inner">
                            <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover scale-x-[-1]" playsInline muted />
                            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full scale-x-[-1]" width={320} height={240} />
                            
                            {!isInitialized && !errorMessage && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 gap-3">
                                    <Loader size="md" className="text-accent" />
                                    <span className="text-[9px] font-bold text-white/40 uppercase tracking-[0.2em]">Syncing Neural Hub...</span>
                                </div>
                            )}

                            {errorMessage && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-950/60 p-4 text-center">
                                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">{errorMessage}</span>
                                </div>
                            )}

                            <div className="absolute inset-0 pointer-events-none border border-accent/10">
                                <div className="w-full h-[1px] bg-accent/40 absolute top-0 animate-[handScan_3s_linear_infinite]" />
                            </div>
                        </div>

                        <div className="flex items-center justify-between px-1">
                            <div className="flex items-center gap-2">
                                <div className={`w-1.5 h-1.5 rounded-full ${isInitialized ? 'bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.8)]' : 'bg-red-500'}`} />
                                <span className="text-[8px] font-bold text-white/40 uppercase tracking-widest">Neural Link</span>
                            </div>
                            <span className="text-[8px] font-bold text-accent uppercase tracking-widest">{isInitialized ? 'Optimized' : 'Standby'}</span>
                        </div>

                        <div className="pt-3 border-t border-white/5">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="text-center">
                                    <p className="text-accent text-[9px] font-black uppercase tracking-tight">Pinch & Move</p>
                                    <p className="text-white/30 text-[8px] uppercase font-bold">Fast Scroll</p>
                                </div>
                                <div className="text-center border-l border-white/5">
                                    <p className="text-accent text-[9px] font-black uppercase tracking-tight">Quick Pinch</p>
                                    <p className="text-white/30 text-[8px] uppercase font-bold">Precision Click</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <style>{`
                @keyframes handScan {
                    0% { top: 0; opacity: 0; }
                    20% { opacity: 1; }
                    80% { opacity: 1; }
                    100% { top: 100%; opacity: 0; }
                }
            `}</style>
        </div>
    );
};

export default HandScroll;
