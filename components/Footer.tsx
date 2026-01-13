import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo.tsx';

const Footer: React.FC = () => {
  return (
    <footer className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 liquid-glass rounded-t-[100px] border-none pointer-events-none opacity-50" />
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          <div className="md:col-span-6">
            <Logo className="mb-10 items-start" />
            <p className="text-xl text-brand-navy/40 font-bold tracking-tight max-w-sm">
              Cultivating the gold standard of virtual co-hosting for elite portfolios.
            </p>
          </div>
          
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-navy mb-8">Navigation</h4>
            {['Services', 'About', 'Journal', 'FAQs'].map((item) => (
              <Link key={item} to={`/${item.toLowerCase()}`} className="block text-xs font-bold text-brand-navy/50 hover:text-brand-accent transition-colors">
                {item}
              </Link>
            ))}
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-navy mb-8">Newsletter</h4>
            <div className="flex gap-4 p-2 liquid-glass rounded-full px-6">
              <input type="email" placeholder="Your Agency Email" className="bg-transparent py-3 outline-none flex-grow text-xs font-bold text-brand-navy placeholder:text-brand-navy/30" />
              <button className="text-[10px] font-black uppercase tracking-widest text-brand-accent">Join</button>
            </div>
            <p className="mt-8 text-[9px] text-brand-navy/20 font-medium leading-relaxed uppercase tracking-widest">
              Staycierge is a invitation-only hospitality collective.
            </p>
          </div>
        </div>
        
        <div className="pt-12 border-t border-black/5 flex flex-col md:flex-row justify-between gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-brand-navy/30">
          <p>© 2025 Staycierge Hospitality. All rights reserved.</p>
          <div className="flex gap-12 items-center">
            <a href="#" className="hover:text-brand-navy transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-navy transition-colors">Terms</a>
            <Link 
              to="/admin" 
              className="hover:text-brand-navy transition-colors opacity-30 hover:opacity-100"
            >
              Control
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;