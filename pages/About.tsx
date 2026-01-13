import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Award, Heart, Shield, Target, ArrowRight, Sparkles } from 'lucide-react';
import CountUp from '../components/CountUp.tsx';
import InteractiveCard from '../components/InteractiveCard.tsx';
import GlassImage from '../components/GlassImage.tsx';

const About: React.FC = () => {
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

  return (
    <div className="pt-56 pb-32 bg-white text-brand-navy min-h-screen">
      <div className="container mx-auto px-6">
        {/* Editorial Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-start mb-64">
          <div className="sticky top-40">
            <span className="text-[10px] font-black text-brand-accent uppercase tracking-[0.5em] block mb-12">OUR PHILOSOPHY</span>
            <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-[0.9] mb-16 text-apple drop-shadow-sm">Hospitality <br />at Scale.</h1>
            <div className="space-y-12 text-xl text-brand-slate font-medium leading-relaxed">
              <p>
                Staycierge wasn't built to be another management company. 
                We were built to be the operating system for high-end hospitality.
              </p>
              <p>
                We believe that true luxury isn't just about the property—it's about the precision of every invisible variable that makes a house a home.
              </p>
              <p className="text-brand-navy font-display font-bold text-4xl leading-tight">
                "Care is our primary technology."
              </p>
            </div>
          </div>
          <div className="space-y-20">
            <div className="relative">
              <GlassImage 
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&q=80&w=1200" 
                alt="Minimalist Architecture"
                aspect="aspect-[3/4]"
              />
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="p-10 bg-white rounded-[40px] shadow-sm border border-slate-100">
                <h3 className="text-5xl font-display font-black text-brand-navy mb-2 tracking-tighter">
                  <CountUp end={2021} duration={1500} />
                </h3>
                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-slate">Inception</p>
              </div>
              <div className="p-10 bg-brand-navy text-white rounded-[40px] shadow-sm">
                <h3 className="text-5xl font-display font-black mb-2 tracking-tighter">
                  <CountUp end={550} suffix="+" />
                </h3>
                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-white/40">Homes Nurtured</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <section ref={addRevealRef} className="reveal py-48 border-y border-brand-navy/5 mb-64">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
            {[
              { icon: <Sparkles size={32} />, title: "UNCOMPROMISING QUALITY", desc: "We nurture only the top properties, ensuring every detail is pristine." },
              { icon: <Shield size={32} />, title: "SECURE STEWARDSHIP", desc: "Comprehensive risk management for your property and its legacy." },
              { icon: <Target size={32} />, title: "REVENUE GROWTH", desc: "Maximizing yield while maintaining the integrity of your brand." },
              { icon: <Heart size={32} />, title: "HUMAN TOUCH", desc: "The mind of a strategist, the warmth of a world-class host." }
            ].map((v, idx) => (
              <div key={idx} className="group">
                <div className="text-brand-accent mb-8 group-hover:scale-110 transition-transform origin-left">{v.icon}</div>
                <h4 className="font-black text-[10px] uppercase tracking-[0.4em] mb-6">{v.title}</h4>
                <p className="text-brand-slate text-sm leading-relaxed font-medium">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Closing Vision */}
        <div ref={addRevealRef} className="reveal max-w-6xl mx-auto space-y-48 mb-64">
           <div className="text-center max-w-4xl mx-auto">
             <h2 className="text-5xl md:text-8xl font-display font-black tracking-tighter mb-12 text-apple drop-shadow-sm">Our Intent.</h2>
             <p className="text-2xl text-brand-slate leading-relaxed font-medium mb-16 italic opacity-80">
               "We observed a massive gap in the market. You had technology companies with no soul, and property managers with no technology. Staycierge is the bridge."
             </p>
             <div className="h-px w-24 bg-brand-accent mx-auto opacity-30"></div>
           </div>
           
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-12">
                <h3 className="text-5xl font-display font-black tracking-tighter text-brand-navy">Beyond the Key Exchange.</h3>
                <p className="text-xl text-brand-slate font-medium leading-relaxed">
                  While our tools are world-class, our real advantage is our people. 
                  Every account manager is a seasoned hospitality veteran who treats your home with the reverence it deserves.
                </p>
                <Link to="/contact" className="group flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.5em] text-brand-navy hover:text-brand-accent transition-colors">
                  Join the Collective <ArrowRight className="group-hover:translate-x-2 transition-transform" size={16} />
                </Link>
              </div>
              <div className="relative">
                <GlassImage 
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200" 
                  aspect="aspect-square"
                  alt="Innovation"
                />
              </div>
           </div>
        </div>

        {/* The Gallery Archive - Updated with 4 verified high-quality IDs */}
        <div ref={addRevealRef} className="reveal grid grid-cols-2 md:grid-cols-4 gap-8 mb-32">
            <GlassImage 
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800" 
              alt="Luxury Living Detail" 
              aspect="aspect-square" 
            />
            <GlassImage 
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800" 
              alt="Modern Facade" 
              aspect="aspect-square" 
              className="mt-12" 
            />
            <GlassImage 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800" 
              alt="Sophisticated Interior" 
              aspect="aspect-square" 
            />
            <GlassImage 
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800" 
              alt="Minimalist Suite" 
              aspect="aspect-square" 
              className="mt-12" 
            />
        </div>
      </div>
    </div>
  );
};

export default About;