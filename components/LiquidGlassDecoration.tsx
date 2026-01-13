import React from 'react';

const LiquidGlassDecoration: React.FC = () => {
  return (
    <div className="studio-bg">
      {/* Ghost Background Image - Updated to a lighter, more ethereal architectural shot */}
      <div 
        className="absolute inset-0 opacity-[0.025] grayscale pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1613545325278-f24b0cae1224?auto=format&fit=crop&q=80&w=2000')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />
      
      <div className="aura aura-1" />
      <div className="aura aura-2" />
      
      {/* Light Leak Overlays */}
      <div className="absolute top-0 right-0 w-1/2 h-screen bg-gradient-to-l from-brand-accent/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-screen bg-gradient-to-r from-slate-100/10 to-transparent pointer-events-none" />
      
      <div className="absolute inset-0 bg-white/60 pointer-events-none" />
    </div>
  );
};

export default LiquidGlassDecoration;