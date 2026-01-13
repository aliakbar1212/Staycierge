import React from 'react';
import { LucideIcon } from 'lucide-react';

interface GlassIconProps {
  icon: LucideIcon;
  size?: number;
  className?: string;
}

const GlassIcon: React.FC<GlassIconProps> = ({ icon: Icon, size = 24, className = "" }) => {
  return (
    <div className={`relative flex items-center justify-center w-14 h-14 rounded-2xl group ${className}`}>
      {/* Crystal Base */}
      <div className="absolute inset-0 liquid-glass rounded-2xl transition-all duration-500 group-hover:bg-white group-hover:shadow-2xl" />
      
      {/* Specular Edge */}
      <div className="absolute inset-0 border border-white opacity-40 rounded-2xl" />
      
      {/* The Icon */}
      <Icon 
        size={size} 
        className="relative z-10 text-brand-navy group-hover:text-brand-accent transition-colors duration-500" 
      />
    </div>
  );
};

export default GlassIcon;