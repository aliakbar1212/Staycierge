
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Bed, Search, Sparkles, MessageCircle, ShieldCheck, ArrowRight, Globe, Zap, Lock } from 'lucide-react';
import CountUp from '../components/CountUp.tsx';
import InteractiveCard from '../components/InteractiveCard.tsx';
import GlassImage from '../components/GlassImage.tsx';
import GlassIcon from '../components/GlassIcon.tsx';
import ScrollTestimonials from '../components/ScrollTestimonials.tsx';

const Home: React.FC = () => {
  const revealsRef = useRef<(HTMLDivElement | null)[]>([]);
  const heroRef = useRef<HTMLDivElement>(null);
  const scrollRaf = useRef<number>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      },
      { threshold: 0.05 }
    );
    revealsRef.current.forEach((el) => {el && observer.observe(el)});

    const handleScroll = () => {
      if (heroRef.current) {
        if (scrollRaf.current) cancelAnimationFrame(scrollRaf.current);
        scrollRaf.current = requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          if (scrolled < 1200) { 
            heroRef.current!.style.transform = `translateY(${scrolled * 0.3}px) scale(${1 + scrolled * 0.0001})`;
          }
        });
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      if (scrollRaf.current) cancelAnimationFrame(scrollRaf.current);
    };
  }, []);

  const addRevealRef = (el: HTMLDivElement | null) => {
    if (el && !revealsRef.current.includes(el)) revealsRef.current.push(el);
  };

  return (
    <div className="relative">
      
      {/* 1. HERO - Unified High-Impact Design */}
      <section className="relative min-h-[110vh] flex flex-col items-center justify-center px-6 overflow-hidden bg-brand-navy">
        {/* Unified Hero Image Layer */}
        <div 
          ref={heroRef}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat grayscale-[0.4] brightness-[0.65]"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2400')`,
            }}
          />
          {/* Layered masks to protect text legibility - Transitioning from dark to light page content */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/60 via-transparent to-white z-10" />
          <div className="absolute inset-0 bg-black/20 z-15" />
        </div>

        <div ref={addRevealRef} className="reveal text-center relative z-20 max-w-6xl mt-20">
          <div className="inline-flex items-center gap-3 px-6 py-2 liquid-glass rounded-full mb-10 border-white/20 shadow-xl bg-white/5">
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Accepting Q3 Portfolios</span>
          </div>

          <h1 className="text-6xl md:text-[9.5rem] font-black tracking-tighter leading-[0.85] mb-12 text-white">
            HOSTING.<br />
            <span 
              className="italic font-light text-amber-400 opacity-100 drop-shadow-[0_10px_50px_rgba(251,191,36,0.6)]"
              style={{ color: '#fbbf24' }}
            >
              REIMAGINED.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-xl md:text-2xl text-white/90 font-bold leading-relaxed mb-20 drop-shadow-2xl">
            Institutional-grade co-hosting for boutique short-term rentals. Precision meets hospitality.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
             <Link to="/contact" className="px-16 py-6 bg-white text-brand-navy rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-amber-400 hover:text-brand-navy transition-all shadow-2xl active:scale-95">
                Start Partnership
             </Link>
          </div>
        </div>
      </section>

      {/* 2. CORE FEATURES */}
      <section className="container mx-auto px-6 py-48 relative z-10">
        <div ref={addRevealRef} className="reveal text-center mb-32">
          <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-6">Designed to perform.</h2>
          <p className="text-brand-slate text-xl font-medium">We’ve perfected every touchpoint of the guest journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { 
              title: "Concierge IQ", 
              desc: "Proactive communication that handles everything before the guest even asks.",
              img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800",
              icon: MessageCircle
            },
            { 
              title: "Asset Shield", 
              desc: "Smart security and guest screening protocols that safeguard your legacy.",
              img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800",
              icon: ShieldCheck
            },
            { 
              title: "Yield Sprints", 
              desc: "Dynamic pricing engines that adjust to local demand in real-time.",
              img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
              icon: Sparkles
            }
          ].map((item, i) => (
            <InteractiveCard key={i} className="flex flex-col bg-white/50">
              <GlassImage 
                src={item.img} 
                alt={item.title} 
                className="mb-10"
                aspect="aspect-[4/3]"
              />
              <div className="flex items-center gap-4 mb-6">
                <GlassIcon icon={item.icon} size={20} />
                <h3 className="text-2xl font-black tracking-tight">{item.title}</h3>
              </div>
              <p className="text-brand-slate text-base leading-relaxed font-medium mb-8">{item.desc}</p>
              <div className="mt-auto pt-6 border-t border-slate-100">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-accent">Learn More &rarr;</span>
              </div>
            </InteractiveCard>
          ))}
        </div>
      </section>

      {/* 3. THE ARCHIVE */}
      <section className="bg-slate-50 py-48 overflow-hidden">
        <div className="container mx-auto px-6">
            <div ref={addRevealRef} className="reveal mb-32 flex flex-col md:flex-row justify-between items-end gap-12">
                <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-apple max-w-3xl">The Collective Portfolio.</h2>
                <div className="text-right">
                    <p className="text-brand-slate font-medium text-lg mb-6">Curated assets from across the globe.</p>
                    <Link to="/about" className="text-xs font-black uppercase tracking-widest text-brand-accent border-b border-brand-accent pb-2">View Philosophy</Link>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-8 items-start">
                <div className="col-span-12 md:col-span-7">
                    <GlassImage 
                        src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200" 
                        alt="Estate Exterior" 
                        aspect="aspect-[16/10]"
                        className="mb-8"
                    />
                    <div className="grid grid-cols-2 gap-8">
                        <GlassImage src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800" alt="Kitchen View" />
                        <GlassImage src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800" alt="Bedroom Suite" />
                    </div>
                </div>
                <div className="col-span-12 md:col-span-5 pt-0 md:pt-32">
                    <GlassImage 
                        src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&q=80&w=1200" 
                        alt="Minimalist Living" 
                        aspect="aspect-[3/4]"
                        className="mb-8"
                    />
                    <p className="text-brand-slate font-medium text-sm leading-relaxed max-w-xs italic opacity-60">
                        "Every home we manage is an architectural statement. We treat it as such."
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* CREDENTIAL SLIDES - Combined Proof & Performance */}
      <ScrollTestimonials />

      {/* FINAL CTA */}
      <section className="py-80 text-center px-6 bg-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] grayscale pointer-events-none" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600585154526-990dcea4db0d?auto=format&fit=crop&q=60&w=1600')`, backgroundSize: 'cover' }} />
        <div className="absolute inset-0 bg-white/80 pointer-events-none" />
        <div ref={addRevealRef} className="reveal relative z-10 flex flex-col items-center">
          <h2 className="text-7xl md:text-[12rem] font-black tracking-tighter mb-16 leading-[0.8] text-apple">
            TRUSTED BY<br />THE BEST.
          </h2>
          <Link to="/contact" className="px-20 py-8 bg-brand-navy text-white font-black text-sm uppercase tracking-[0.3em] rounded-3xl hover:bg-brand-accent hover:shadow-[0_20px_60px_-10px_rgba(197,160,126,0.5)] transition-all active:scale-95">
            Partner with the Collective
          </Link>
          
          <div className="mt-40 flex items-center gap-4 opacity-30">
             <div className="w-10 h-px bg-brand-navy" />
             <p className="text-[10px] font-black uppercase tracking-[0.6em]">Staycierge Hospitality 2025</p>
             <div className="w-10 h-px bg-brand-navy" />
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
