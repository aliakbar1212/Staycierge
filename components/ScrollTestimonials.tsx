
import React, { useEffect, useRef, useState } from 'react';
import { Quote, Zap, Star, ShieldCheck, Globe } from 'lucide-react';

const slides = [
  {
    type: 'metric',
    value: '4.98',
    label: 'GUEST RATING',
    desc: 'The highest sustained average in the luxury STR sector.',
    bg: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2400',
    icon: Star
  },
  { 
    type: 'quote',
    name: "Julian Vance", 
    role: "Estate Owner", 
    loc: "Austin, TX", 
    text: "The transition from standard management to Staycierge was like moving from coach to private. The attention to detail is surgical.",
    bg: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&q=80&w=2400'
  },
  {
    type: 'metric',
    value: '10m',
    label: 'RESPONSE TIME',
    desc: 'Human-led intelligence, active 24/7 across every time zone.',
    bg: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=2400',
    icon: Zap
  },
  { 
    type: 'quote',
    name: "Elena Rossi", 
    role: "Investor", 
    loc: "Florence, IT", 
    text: "Managing my portfolio from across the Atlantic was a nightmare. Staycierge turned my properties into a truly passive, high-yield asset class.",
    bg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2400'
  },
  {
    type: 'metric',
    value: '42%',
    label: 'YIELD GROWTH',
    desc: 'Average revenue increase for assets within our first 180 days.',
    bg: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&q=80&w=2400',
    icon: ShieldCheck
  },
  { 
    type: 'quote',
    name: "Marcus Thorne", 
    role: "Architect", 
    loc: "London, UK", 
    text: "They understand the design language of luxury. They don't just manage bookings; they curate the guest experience to match the architecture.",
    bg: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2400'
  }
];

const ScrollTestimonials: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || !horizontalRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const containerHeight = rect.height;
      const windowHeight = window.innerHeight;
      
      // Calculate how far through the sticky section we are (0 to 1)
      let progress = -rect.top / (containerHeight - windowHeight);
      progress = Math.min(Math.max(progress, 0), 1);
      
      setScrollProgress(progress);
      
      // Translate the horizontal section
      const xTranslate = progress * (horizontalRef.current.scrollWidth - window.innerWidth);
      horizontalRef.current.style.transform = `translateX(-${xTranslate}px)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative h-[600vh] bg-brand-navy overflow-visible">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-64 h-px bg-white/10 z-50">
          <div 
            className="h-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)] transition-all duration-300"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>

        {/* Horizontal Slides Wrapper */}
        <div 
          ref={horizontalRef} 
          className="flex h-full w-fit will-change-transform"
          style={{ transition: 'transform 0.1s linear' }}
        >
          {slides.map((slide, i) => (
            <div 
              key={i} 
              className="relative w-screen h-full flex items-center justify-center flex-shrink-0 px-6 md:px-24 overflow-hidden"
            >
              {/* Parallax Background */}
              <div className="absolute inset-0 z-0 scale-110">
                <div 
                  className="absolute inset-0 bg-cover bg-center grayscale-[0.5] brightness-[0.3]"
                  style={{ backgroundImage: `url('${slide.bg}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-transparent to-brand-navy opacity-80" />
              </div>

              {/* Content Card */}
              <div className="relative z-10 max-w-5xl w-full">
                {slide.type === 'metric' ? (
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-8 w-20 h-20 rounded-full border border-amber-400/20 flex items-center justify-center bg-amber-400/5">
                      {slide.icon && <slide.icon className="text-amber-400" size={32} />}
                    </div>
                    <span className="text-amber-400 font-black text-sm uppercase tracking-[0.5em] mb-4">{slide.label}</span>
                    <h2 className="text-8xl md:text-[14rem] font-black tracking-tighter text-white mb-6 drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                      {slide.value}
                    </h2>
                    <p className="text-xl md:text-2xl text-white/50 font-medium max-w-lg leading-relaxed">
                      {slide.desc}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-start text-left">
                    <Quote className="text-amber-400 mb-12 opacity-50" size={64} />
                    <p className="text-3xl md:text-5xl font-display font-medium text-white italic leading-tight tracking-tight mb-16">
                      "{slide.text}"
                    </p>
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-px bg-amber-400/40" />
                      <div>
                        <span className="text-amber-400 font-black text-xs uppercase tracking-[0.3em] block mb-1">{slide.name}</span>
                        <span className="text-white/30 text-[9px] font-bold uppercase tracking-widest">{slide.role} — {slide.loc}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScrollTestimonials;
