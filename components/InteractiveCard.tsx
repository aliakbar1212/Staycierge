import React, { useRef, useState } from 'react';

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
}

const InteractiveCard: React.FC<InteractiveCardProps> = ({ children, className = "" }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Very subtle premium tilt
    const rotX = (y - centerY) / 40; 
    const rotY = (centerX - x) / 40;
    
    setRotate({ x: rotX, y: rotY });
    setMousePos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isHovered 
          ? `perspective(2000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) translateY(-8px)` 
          : 'perspective(2000px) rotateX(0deg) rotateY(0deg) translateY(0)',
        transition: isHovered ? 'transform 0.1s ease-out' : 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`relative overflow-hidden rounded-[48px] bg-white border border-slate-100 transition-shadow duration-500 ${isHovered ? 'shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)]' : 'shadow-sm'} ${className}`}
    >
      {/* Crystal Sheen */}
      <div 
        className={`absolute inset-0 pointer-events-none transition-opacity duration-700 z-20 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
        style={{
          background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(197, 160, 126, 0.05) 0%, transparent 60%)`
        }}
      />
      
      {/* Precision Frame */}
      <div className={`absolute inset-0 border border-white/80 rounded-[48px] z-30 pointer-events-none`} />
      
      {/* Content */}
      <div className="relative z-10 h-full p-8">{children}</div>
    </div>
  );
};

export default InteractiveCard;