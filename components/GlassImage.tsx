import React, { useState } from 'react';

interface GlassImageProps {
  src: string;
  alt: string;
  className?: string;
  aspect?: string;
}

const GlassImage: React.FC<GlassImageProps> = ({ src, alt, className = "", aspect = "aspect-square" }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Append Unsplash optimization parameters if not already present
  const optimizedSrc = src.includes('unsplash.com') && !src.includes('&w=') 
    ? `${src}&w=1200&q=75&auto=format` 
    : src;

  return (
    <div className={`relative ${aspect} ${className} group overflow-hidden rounded-[40px]`}>
      {/* Thin Crystal Frame */}
      <div className="absolute -inset-1 liquid-glass rounded-[42px] z-0 opacity-80 group-hover:opacity-100 transition-opacity" />
      
      {/* Sharp Image Container */}
      <div className="w-full h-full rounded-[40px] overflow-hidden relative z-10 bg-slate-50 shadow-sm">
        <img 
          src={optimizedSrc} 
          alt={alt} 
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700 ease-out will-change-transform ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>
      
      {/* Precision Corner Highlight */}
      <div className="absolute inset-0 border border-white/60 pointer-events-none rounded-[40px] z-20" />
    </div>
  );
};

export default GlassImage;