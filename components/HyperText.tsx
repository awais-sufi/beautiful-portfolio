import React, { useEffect, useState } from 'react';

interface HyperTextProps {
  text: string;
  className?: string;
  duration?: number;
  as?: React.ElementType;
}

const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

const HyperText: React.FC<HyperTextProps> = ({ text, className, duration = 800, as = 'span' }) => {
  const [displayText, setDisplayText] = useState(text);
  const [iterations, setIterations] = useState(0);
  const Component = as as any;

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    let iterationCount = 0;
    
    interval = setInterval(() => {
        setDisplayText(() => 
            text.split("")
            .map((letter, index) => {
                if (index < iterationCount) {
                    return text[index];
                }
                return alphabets[Math.floor(Math.random() * alphabets.length)];
            })
            .join("")
        );

        if (iterationCount >= text.length) {
            clearInterval(interval);
        }

        iterationCount += 1 / 3;
    }, duration / (text.length * 2));

    return () => clearInterval(interval);
  }, [text, duration]);

  const handleMouseEnter = () => {
    setDisplayText(text); // Reset visually
    // To restart animation properly, we might need another state or just keep it simple
    // For now, let's just make it stable.
  };

  return (
    <Component 
        className={`${className} cursor-default font-mono`}
        onMouseEnter={handleMouseEnter}
    >
      {displayText}
    </Component>
  );
};

export default HyperText;