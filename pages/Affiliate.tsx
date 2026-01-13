
import React from 'react';
import { Link } from 'react-router-dom';
import { Handshake, TrendingUp, ShieldCheck } from 'lucide-react';

const Affiliate: React.FC = () => {
  return (
    <div className="pt-48 pb-32 bg-brand-cream text-brand-navy">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-24 items-center">
          <div className="lg:w-1/2">
            <span className="text-[10px] font-bold text-brand-sand uppercase tracking-[0.4em] block mb-6">PARTNERSHIPS</span>
            <h1 className="text-6xl md:text-8xl font-serif font-bold mb-10 tracking-tight">Grow with <br />Staycierge.</h1>
            <p className="text-xl text-brand-navy/60 mb-12 leading-relaxed font-light italic">
              Our partner program is designed for real estate agents, photographers, and property investors who want to offer their clients the highest standard of boutique hosting.
            </p>
            
            <div className="space-y-12">
              <div className="border-l-2 border-brand-sand pl-8 py-2">
                <h3 className="text-2xl font-serif font-bold mb-2">Sustainable Commissions</h3>
                <p className="text-brand-navy/60 font-light">Earn a recurring percentage of the management fee for every property you introduce to the collective.</p>
              </div>
              <div className="border-l-2 border-brand-sand pl-8 py-2">
                <h3 className="text-2xl font-serif font-bold mb-2">Curated Support</h3>
                <p className="text-brand-navy/60 font-light">We provide you with a dedicated dashboard and professional, high-end marketing materials.</p>
              </div>
              <div className="border-l-2 border-brand-sand pl-8 py-2">
                <h3 className="text-2xl font-serif font-bold mb-2">Priority Selection</h3>
                <p className="text-brand-navy/60 font-light">Referrals from our partners are fast-tracked through our vetting and onboarding process.</p>
              </div>
            </div>

            <div className="mt-16">
              <Link to="/contact" className="bg-brand-navy text-white px-12 py-5 font-bold text-xs uppercase tracking-[0.2em] rounded-full hover:bg-brand-sand transition-all shadow-xl inline-block">
                Inquire About Joining
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=1200" 
              className="w-full h-full object-cover grayscale brightness-95 opacity-80" 
              alt="Partner meeting" 
              loading="lazy"
            />
          </div>
        </div>

        <section className="mt-48 pt-24 border-t border-brand-navy/5">
          <h2 className="text-5xl font-serif font-bold mb-16 tracking-tight italic">Partner Tiers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-12 bg-white rounded-[40px] shadow-sm">
              <h4 className="font-bold text-[10px] uppercase tracking-widest mb-4 text-brand-sand">Silver</h4>
              <p className="text-4xl font-serif font-bold mb-6">1-5 Units</p>
              <p className="text-brand-navy/50 text-sm font-light leading-relaxed">5% Commission on monthly fees. Access to standard digital kit.</p>
            </div>
            <div className="p-12 bg-brand-navy text-brand-cream rounded-[40px] shadow-2xl transform scale-105">
              <h4 className="font-bold text-[10px] uppercase tracking-widest mb-4 text-brand-sand">Gold</h4>
              <p className="text-4xl font-serif font-bold mb-6">6-15 Units</p>
              <p className="text-brand-cream/50 text-sm font-light leading-relaxed">8% Commission on monthly fees. Custom co-branded materials.</p>
            </div>
            <div className="p-12 bg-white rounded-[40px] shadow-sm">
              <h4 className="font-bold text-[10px] uppercase tracking-widest mb-4 text-brand-sand">Platinum</h4>
              <p className="text-4xl font-serif font-bold mb-6">16+ Units</p>
              <p className="text-brand-navy/50 text-sm font-light leading-relaxed">12% Commission on monthly fees. Dedicated account concierge.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Affiliate;
