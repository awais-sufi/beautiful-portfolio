import React, { useEffect, useRef } from 'react';
import { 
    Scene, 
    PerspectiveCamera, 
    WebGLRenderer, 
    BufferGeometry, 
    BufferAttribute, 
    PointsMaterial, 
    Color, 
    AdditiveBlending, 
    Points, 
    Clock, 
    Vector2, 
    Raycaster, 
    Plane, 
    Vector3 
} from 'three';

interface AuroraBackgroundProps {
    color: string;
}

const AuroraBackground: React.FC<AuroraBackgroundProps> = ({ color }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const materialRef = useRef<PointsMaterial | null>(null);
    const mouse = useRef(new Vector2(-100, -100));

    useEffect(() => {
        if (!containerRef.current) return;
        
        const scene = new Scene();
        const camera = new PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.z = 25;
        camera.position.y = 8;
        camera.lookAt(0, 0, 0);

        const renderer = new WebGLRenderer({ 
            alpha: true, 
            antialias: false, 
            powerPreference: 'high-performance' 
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        
        // Performance Fix: Scale resolution down on smaller screens
        const isMobile = window.innerWidth < 768;
        renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2));
        
        containerRef.current.appendChild(renderer.domElement);

        const raycaster = new Raycaster();
        const plane = new Plane(new Vector3(0, 0, 1), 0);
        const target = new Vector3();

        // Optimized particle count based on device capability
        const count = isMobile ? 350 : 600; 
        const geometry = new BufferGeometry();
        const positions = new Float32Array(count * 3);
        const originalPositions = new Float32Array(count * 3);

        for(let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 50;
            const y = (Math.random() - 0.5) * 25;
            const z = (Math.random() - 0.5) * 20;
            
            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;

            originalPositions[i * 3] = x;
            originalPositions[i * 3 + 1] = y;
            originalPositions[i * 3 + 2] = z;
        }

        geometry.setAttribute('position', new BufferAttribute(positions, 3));

        const material = new PointsMaterial({
            size: isMobile ? 0.25 : 0.18,
            color: new Color(color),
            transparent: true,
            opacity: 0.6,
            sizeAttenuation: true,
            blending: AdditiveBlending,
            depthWrite: false,
        });
        
        materialRef.current = material;
        const points = new Points(geometry, material);
        scene.add(points);

        const clock = new Clock();
        let frameId: number;
        let isVisible = true;

        const observer = new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
                // Restart animation loop if it was stopped
                cancelAnimationFrame(frameId);
                frameId = requestAnimationFrame(animate);
            }
        }, { threshold: 0 });

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        const animate = () => {
            if (!isVisible) return;
            const t = clock.getElapsedTime();
            
            // Raycaster is expensive, skip if mouse is not defined yet or outside
            if (mouse.current.x !== -100) {
                raycaster.setFromCamera(mouse.current, camera);
                raycaster.ray.intersectPlane(plane, target);
            }

            const rotY = -t * 0.015;
            const cosR = Math.cos(rotY);
            const sinR = Math.sin(rotY);
            const localTargetX = target.x * cosR - target.z * sinR;
            const localTargetZ = target.x * sinR + target.z * cosR;

            const posArray = geometry.attributes.position.array as Float32Array;
            const influenceRadius = isMobile ? 30 : 60;
            const pushDist = 8;

            for(let i = 0; i < count; i++) {
                const i3 = i * 3;
                const x = originalPositions[i3];
                const z = originalPositions[i3 + 2];
                
                // Sinusoidal aurora wave motion
                let y = Math.sin(x * 0.1 + t * 0.2) * 2.5 + Math.cos(z * 0.1 + t * 0.15) * 1.5;
                
                // Cursor interaction
                const dx = x - localTargetX;
                const dz = z - localTargetZ;
                const distSq = dx*dx + dz*dz;

                if (distSq < influenceRadius) {
                    const dist = Math.sqrt(distSq);
                    const force = (pushDist - dist) / pushDist;
                    y += Math.sin(dist * 1.2 - t * 4) * force * 1.5;
                }
                
                // Only update Y coordinate
                posArray[i3 + 1] = originalPositions[i3 + 1] + y;
            }
            geometry.attributes.position.needsUpdate = true;
            points.rotation.y = rotY;

            renderer.render(scene, camera);
            frameId = requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
        };
        
        const handleMouseMove = (event: MouseEvent) => {
            mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            cancelAnimationFrame(frameId);
            observer.disconnect();
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            if (containerRef.current && containerRef.current.contains(renderer.domElement)) {
                containerRef.current.removeChild(renderer.domElement);
            }
            geometry.dispose();
            material.dispose();
            renderer.dispose();
        };
    }, []); 

    useEffect(() => {
        if (materialRef.current) {
            materialRef.current.color.set(color);
        }
    }, [color]);

    return <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden" />;
};

export default AuroraBackground;