import React, { useRef, useState } from 'react';

interface Text3DProps {
    text: string;
    className?: string;
    as?: React.ElementType;
}

const Text3D: React.FC<Text3DProps> = ({ text, className = '', as: Component = 'span' }) => {
    const [transform, setTransform] = useState('');
    const ref = useRef<HTMLSpanElement>(null);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        
        // Tilt effect
        setTransform(`perspective(1000px) rotateX(${y * 10}deg) rotateY(${x * -10}deg) translateZ(10px)`);
    };

    const handleMouseLeave = () => {
        setTransform('');
    };

    return (
        <Component
            ref={ref}
            className={`inline-block transition-transform duration-200 ease-out will-change-transform ${className}`}
            style={{ transform }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {text}
        </Component>
    );
};

export default Text3D;