import React from 'react';
import GlassImage from '../components/GlassImage.tsx';

const FAQs: React.FC = () => {
  const items = [
    { 
      q: "What defines Staycierge co-hosting?", 
      a: "Staycierge is a boutique remote management partnership. We handle the digital and hospitality aspects—guest care, booking management, platform curation, and expert coordination—while you maintain local artisans (cleaners and repair vendors). It's the most sophisticated way to host." 
    },
    { 
      q: "How do you protect my home's integrity?", 
      a: "We act as your home's dedicated guardian. From rigorous guest screening to real-time incident troubleshooting, our team treats your property with the same reverence we would our own." 
    },
    { 
      q: "Is there a long-term commitment?", 
      a: "We believe in our performance. We offer flexible arrangements after an initial onboarding phase. Our goal is to build a partnership based on trust, not contracts." 
    }
  ];

  return (
    <div className="pt-48 pb-32 bg-white text-brand-navy min-h-screen">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32 items-end">
          <div className="max-w-4xl">
            <span className="text-[10px] font-black text-brand-accent uppercase tracking-[0.5em] block mb-4">SUPPORT CENTER</span>
            <h1 className="text-6xl md:text-9xl font-display font-black tracking-tighter mb-8 text-apple italic">Q&A.</h1>
            <p className="text-xl text-brand-slate leading-relaxed font-medium max-w-2xl">
              Everything you need to know about partnering with the Staycierge collective.
            </p>
          </div>
          <div className="hidden lg:block">
            <GlassImage 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
              alt="Hospitality Intelligence" 
              aspect="aspect-[16/6]" 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-16">
          {items.map((item, i) => (
            <div key={i} className="group">
              <div className="border-t border-slate-100 pt-12">
                <span className="text-[10px] font-black text-brand-accent mb-6 block">0{i+1}</span>
                <h3 className="text-2xl font-display font-black text-brand-navy mb-6 tracking-tight">{item.q}</h3>
                <p className="text-lg text-brand-slate leading-relaxed font-medium italic opacity-80">{item.a}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-48 p-16 lg:p-32 liquid-glass text-center rounded-[60px] border-white shadow-2xl overflow-hidden relative">
          <div className="absolute inset-0 opacity-[0.1] grayscale pointer-events-none">
            <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=60&w=1200" className="w-full h-full object-cover" alt="Background" />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl font-display font-black mb-8 tracking-tighter text-brand-navy">Still curious?</h2>
            <p className="text-brand-slate mb-12 max-w-xl mx-auto font-medium">Our specialists are available for a private consultation to see if your property is a fit for our collective.</p>
            <a href="/#/contact" className="inline-block bg-brand-navy text-white px-16 py-6 font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-brand-accent transition-all">
              Request a Consultation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQs;