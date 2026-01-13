import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'dark' | 'light';
}

const Logo: React.FC<LogoProps> = ({ className = "", variant = 'dark' }) => {
  const isLight = variant === 'light';
  
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {/* Icon Orb */}
      <div className={`relative w-12 h-12 rounded-xl flex items-center justify-center liquid-glass ${isLight ? 'bg-white/10 border-white/20' : ''}`}>
        <img 
          src="https://i.postimg.cc/dVB9ymkg/logo2.png" 
          alt="ST" 
          className="w-8 h-8 relative z-10 object-contain"
        />
      </div>
      
      {/* Type */}
      <div className="flex flex-col">
        <h1 className={`text-lg font-logo font-black uppercase tracking-[0.2em] leading-none transition-colors duration-500 ${isLight ? 'text-white' : 'text-brand-navy'}`}>
          Stay<span className="text-brand-accent">cierge</span>
        </h1>
        <p className={`text-[7px] font-bold uppercase tracking-[0.5em] mt-1 transition-opacity duration-500 ${isLight ? 'text-white/60' : 'text-brand-slate opacity-60'}`}>
          Hospitality Collective
        </p>
      </div>
    </div>
  );
};

export default Logo;