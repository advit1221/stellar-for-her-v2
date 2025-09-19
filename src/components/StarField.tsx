import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  size: number;
  twinkleDelay: number;
}

interface StarFieldProps {
  starCount?: number;
  className?: string;
}

const StarField = ({ starCount = 100, className = "" }: StarFieldProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<Star[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    
    // Generate random stars
    starsRef.current = Array.from({ length: starCount }, () => ({
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
      size: Math.random() * 3 + 1,
      twinkleDelay: Math.random() * 2,
    }));

    // Create star elements
    starsRef.current.forEach((star, index) => {
      const starElement = document.createElement('div');
      starElement.className = `absolute rounded-full bg-starlight animate-twinkle glow-star`;
      starElement.style.left = `${star.x}px`;
      starElement.style.top = `${star.y}px`;
      starElement.style.width = `${star.size}px`;
      starElement.style.height = `${star.size}px`;
      starElement.style.animationDelay = `${star.twinkleDelay}s`;
      container.appendChild(starElement);
    });

    return () => {
      container.innerHTML = '';
    };
  }, [starCount]);

  return (
    <div 
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden ${className}`}
    />
  );
};

export default StarField;