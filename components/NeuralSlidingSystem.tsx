import React, { useRef, useEffect } from 'react';
import { motion } from 'motion/react';

const NeuralSlidingSystem: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<any[]>([]);
    const mouseRef = useRef({ x: 0, y: 0, active: false });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let frameId: number;
        let isVisible = true;

        const observer = new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
                // Restart animation loop if it was stopped
                cancelAnimationFrame(frameId);
                frameId = requestAnimationFrame(draw);
            }
        }, { threshold: 0 });

        observer.observe(canvas);

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };

        const initParticles = () => {
            const count = Math.floor((window.innerWidth * window.innerHeight) / 20000);
            particlesRef.current = [];

            for (let i = 0; i < count; i++) {
                particlesRef.current.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    size: Math.random() * 1.5 + 0.5,
                    vx: (Math.random() - 0.5) * 0.4,
                    vy: (Math.random() - 0.5) * 0.4,
                    life: Math.random() * 0.5 + 0.5,
                    color: Math.random() > 0.5 ? 'hsla(215, 100%, 60%, ' : 'hsla(215, 100%, 80%, ',
                    lane: Math.floor(Math.random() * 4), // 0: horiz+, 1: horiz-, 2: vert+, 3: vert-
                    speed: Math.random() * 0.8 + 0.2
                });
            }
        };

        const draw = () => {
            if (!ctx || !isVisible) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw Sliding "Lanes" (Subtle Grid) - Draw with low alpha to minimize impact
            ctx.beginPath();
            ctx.strokeStyle = 'hsla(215, 100%, 60%, 0.02)';
            ctx.lineWidth = 0.5;
            const step = 80; // Larger step for fewer lines
            for(let x = 0; x < canvas.width; x += step) {
                ctx.moveTo(x, 0);
                ctx.lineTo(x, canvas.height);
            }
            for(let y = 0; y < canvas.height; y += step) {
                ctx.moveTo(0, y);
                ctx.lineTo(canvas.width, y);
            }
            ctx.stroke();

            // Draw particles
            particlesRef.current.forEach(p => {
                // Determine movement based on lane
                switch(p.lane) {
                    case 0: p.x += p.speed; break;
                    case 1: p.x -= p.speed; break;
                    case 2: p.y += p.speed; break;
                    case 3: p.y -= p.speed; break;
                }

                // Wrap around
                if (p.x < -10) p.x = canvas.width + 10;
                if (p.x > canvas.width + 10) p.x = -10;
                if (p.y < -10) p.y = canvas.height + 10;
                if (p.y > canvas.height + 10) p.y = -10;

                // Mouse influence
                if (mouseRef.current.active) {
                    const dx = p.x - mouseRef.current.x;
                    const dy = p.y - mouseRef.current.y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < 22500) {
                        const dist = Math.sqrt(distSq);
                        const force = (150 - dist) / 150;
                        const angle = Math.atan2(dy, dx);
                        p.x += Math.cos(angle) * force * 1.5;
                        p.y += Math.sin(angle) * force * 1.5;
                    }
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color + '0.25)';
                ctx.fill();
            });

            if (Math.random() > 0.99) {
                const idx = Math.floor(Math.random() * particlesRef.current.length);
                const p = particlesRef.current[idx];
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                if (p.lane < 2) {
                    ctx.lineTo(p.x + (p.lane === 0 ? 150 : -150), p.y);
                } else {
                    ctx.lineTo(p.x, p.y + (p.lane === 2 ? 150 : -150));
                }
                ctx.strokeStyle = 'hsla(215, 100%, 60%, 0.08)';
                ctx.stroke();
            }

            frameId = requestAnimationFrame(draw);
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current.x = e.clientX;
            mouseRef.current.y = e.clientY;
            mouseRef.current.active = true;
        };

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', handleMouseMove);
        
        resize();
        draw();

        return () => {
            cancelAnimationFrame(frameId);
            observer.disconnect();
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 pointer-events-none z-0"
        >
            <canvas ref={canvasRef} className="w-full h-full opacity-60 mix-blend-screen" />
            <div className="absolute inset-0 bg-gradient-to-b from-background-primary via-transparent to-background-primary opacity-40" />
        </motion.div>
    );
};

export default NeuralSlidingSystem;
