import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Utensils, Bed, Shield, Sparkles, MessageCircle } from 'lucide-react';
import CountUp from '../components/CountUp.tsx';
import InteractiveCard from '../components/InteractiveCard.tsx';
import GlassImage from '../components/GlassImage.tsx';

const Services: React.FC = () => {
  const revealsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    revealsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addRevealRef = (el: HTMLDivElement | null) => {
    if (el && !revealsRef.current.includes(el)) {
      revealsRef.current.push(el);
    }
  };

  const cares = [
    {
      title: "GUEST WELCOME",
      icon: <MessageCircle size={24} />,
      desc: "Warm, prompt communication that makes guests feel seen and cared for before they even arrive.",
      features: ["Personalized Responses", "Local Hidden Gems", "Digital Check-in Guide"],
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "HOME CURATION",
      icon: <Bed size={24} />,
      desc: "Thoughtful management of your space, from linen replenishment to professional housekeeping coordination.",
      features: ["Linen Audit", "Professional Cleaning", "Maintenance Dispatch"],
      img: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "OPTIMAL EARNING",
      icon: <Sparkles size={24} />,
      desc: "Dynamic pricing that respects your property's value while maximizing your nightly yield.",
      features: ["Seasonality Tuning", "Listing SEO Sprints", "Market Awareness"],
      img: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="pt-48 pb-32 bg-white text-brand-navy min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-40">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-accent mb-8 block opacity-70">OUR SERVICES</span>
          <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-[0.9] mb-12 text-apple">Hosting with <br />Precision.</h1>
          <p className="text-xl md:text-2xl text-brand-slate leading-relaxed font-medium max-w-2xl">
            Management shouldn't feel mechanical. We've crafted a service that prioritizes the warmth of a boutique hotel with the efficiency of high-end technology.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-48">
          {cares.map((mod, i) => (
            <InteractiveCard key={i} className="p-12 bg-white flex flex-col justify-between h-[650px] border border-slate-100">
              <div>
                <GlassImage src={mod.img} alt={mod.title} className="mb-10" aspect="aspect-[16/10]" />
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-brand-accent mb-6">
                  {mod.icon}
                </div>
                <h2 className="text-2xl font-display font-black mb-4 tracking-tight">{mod.title}</h2>
                <p className="text-brand-slate font-medium leading-relaxed mb-10 text-sm">
                  {mod.desc}
                </p>
              </div>
              <ul className="space-y-3">
                {mod.features.map((f, fi) => (
                  <li key={fi} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-brand-accent">
                    <div className="w-1 h-1 bg-brand-accent rounded-full"></div>
                    {f}
                  </li>
                ))}
              </ul>
            </InteractiveCard>
          ))}
        </div>

        {/* Atmosphere Breakout */}
        <div className="w-full mb-64 px-0 md:px-12">
            <div className="relative h-[600px] rounded-[60px] overflow-hidden group">
                <div className="absolute inset-0 bg-brand-navy/30 z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2000" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[10s]"
                  alt="Atmosphere"
                />
                <div className="absolute bottom-20 left-20 z-20 max-w-xl">
                    <h2 className="text-5xl font-display font-black text-white tracking-tighter mb-6">The Invisible Care.</h2>
                    <p className="text-white/80 font-medium text-lg italic">"We manage the details so you can manage the future of your investments."</p>
                </div>
            </div>
        </div>

        {/* Story Sections */}
        <section className="space-y-64">
           <div ref={addRevealRef} className="reveal grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="order-2 lg:order-1">
                <h2 className="text-5xl font-display font-black tracking-tighter mb-8 text-apple">Personalized Guest <br />Concierge.</h2>
                <p className="text-xl text-brand-slate font-medium leading-relaxed mb-10">
                  We don't just answer questions; we help guests build memories. Our team knows your home's unique quirks and your neighborhood's best-kept secrets.
                </p>
                <div className="grid grid-cols-2 gap-10">
                   <div>
                     <p className="text-4xl font-display font-black text-brand-navy mb-2 tracking-tighter"><CountUp end={10} suffix="min" /></p>
                     <p className="text-[10px] uppercase tracking-widest font-black text-brand-slate">Response Time</p>
                   </div>
                   <div>
                     <p className="text-4xl font-display font-black text-brand-navy mb-2 tracking-tighter"><CountUp end={98} suffix="%" /></p>
                     <p className="text-[10px] uppercase tracking-widest font-black text-brand-slate">Positive Sentiment</p>
                   </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                 <GlassImage src="https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?auto=format&fit=crop&q=80&w=1200" aspect="aspect-square" alt="Concierge Excellence" />
              </div>
           </div>
        </section>

        {/* Global CTA */}
        <section className="text-center max-w-3xl mx-auto py-48">
          <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter mb-10 text-apple">Invite us into <br />your home.</h2>
          <p className="text-xl text-brand-slate mb-16 font-medium">
            We are currently opening selective partnership slots for the 2025 season. 
            Let’s see if our heart-led hosting is the right fit for your property.
          </p>
          <Link to="/contact" className="px-16 py-6 bg-brand-navy text-white font-black text-sm uppercase tracking-widest rounded-3xl hover:bg-brand-accent transition-all shadow-xl">
            Request an Invitation
          </Link>
        </section>
      </div>
    </div>
  );
};

export default Services;