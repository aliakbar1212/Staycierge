import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo.tsx';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === '/';
  const useLightVariant = isHomePage && !scrolled;

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when the route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Handle body scroll locking for mobile overlay
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const navLinks = [
    { name: 'Services', path: '/services' },
    { name: 'Philosophy', path: '/about' },
    { name: 'The Journal', path: '/blog' },
    { name: 'Intelligence', path: '/faqs' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'py-4' : 'py-8'}`}>
        <div 
          className={`container mx-auto max-w-6xl transition-all duration-500 ease-out ${
            scrolled 
              ? 'bg-white/95 backdrop-blur-md rounded-2xl px-6 py-3 mx-4 lg:mx-auto shadow-xl border border-slate-200' 
              : 'bg-transparent px-6'
          }`}
        >
          <div className="flex justify-between items-center">
            <Link to="/" className="hover:opacity-80 transition-all active:scale-95 flex items-center">
              <Logo 
                variant={useLightVariant ? 'light' : 'dark'}
                className={`transition-all duration-500 origin-left ${scrolled ? 'scale-90' : 'scale-100'}`} 
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-[10px] font-black uppercase tracking-[0.25em] transition-all relative group py-2 ${
                    useLightVariant 
                      ? (location.pathname === link.path ? 'text-white' : 'text-white/60 hover:text-white')
                      : (location.pathname === link.path ? 'text-brand-navy' : 'text-brand-slate hover:text-brand-navy')
                  }`}
                >
                  {link.name}
                  <span className={`absolute bottom-0 left-0 h-px bg-brand-accent transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </Link>
              ))}
              <Link
                to="/contact"
                className={`px-8 py-3.5 text-[9px] font-black uppercase tracking-[0.2em] rounded-xl transition-all active:scale-95 shadow-lg ${
                  useLightVariant
                    ? 'bg-white text-brand-navy hover:bg-brand-accent hover:text-white'
                    : 'bg-brand-navy text-white hover:bg-brand-accent'
                }`}
              >
                Inquire
              </Link>
            </nav>

            {/* Mobile Toggle Button */}
            <button 
              className={`lg:hidden p-4 rounded-2xl transition-all active:scale-90 border shadow-sm ${
                useLightVariant 
                  ? 'bg-white/10 text-white border-white/20' 
                  : 'bg-white text-brand-navy border-slate-200'
              }`} 
              onClick={() => setIsOpen(true)}
              aria-label="Open Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Standard Minimal White Mobile Overlay */}
      <div 
        className={`fixed inset-0 z-[110] bg-white transition-all duration-500 ease-in-out flex flex-col ${
          isOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        {/* Mobile Overlay Header */}
        <div className="flex justify-between items-center p-8">
          <Logo variant="dark" className="scale-90" />
          <button 
            onClick={() => setIsOpen(false)} 
            className="flex items-center gap-3 text-brand-navy transition-colors p-2"
            aria-label="Close Menu"
          >
            <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Close</span>
            <X size={32} />
          </button>
        </div>

        {/* Mobile Nav Links */}
        <nav className="flex flex-col items-center justify-center flex-grow gap-10 px-6">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`text-5xl font-black tracking-tighter transition-colors duration-300 ${
                location.pathname === link.path ? 'text-brand-accent' : 'text-brand-navy'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          <Link 
            to="/contact" 
            className="mt-10 px-16 py-6 bg-brand-navy text-white font-black text-xs uppercase tracking-[0.3em] rounded-2xl shadow-2xl active:scale-95 transition-all"
          >
            Partner With Us
          </Link>
        </nav>

        {/* Mobile Footer */}
        <div className="p-12 text-center">
          <p className="text-[9px] font-bold uppercase tracking-[0.6em] text-brand-navy/20">
            Staycierge &copy; 2025
          </p>
        </div>
      </div>
    </>
  );
};

export default Header;