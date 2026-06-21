
import React, { useEffect, useState } from 'react';
import Lottie from 'lottie-react';

interface LottieAnimationProps {
    url: string;
    className?: string;
}

const LottieAnimation: React.FC<LottieAnimationProps> = ({ url, className }) => {
    const [animationData, setAnimationData] = useState<any>(null);

    useEffect(() => {
        let isMounted = true;
        
        const loadLottie = async () => {
            try {
                const res = await fetch(url);
                if (!res.ok) {
                    // Silently fail or log a warning instead of an error to keep console clean
                    console.warn(`Lottie failed to load from ${url}: ${res.status}`);
                    return;
                }
                const data = await res.json();
                if (isMounted) setAnimationData(data);
            } catch (err) {
                console.warn("Failed to load Lottie animation", err);
            }
        };

        loadLottie();
        
        return () => { isMounted = false; };
    }, [url]);

    if (!animationData) return null;

    return <Lottie animationData={animationData} className={className} loop={true} />;
};

export default LottieAnimation;
