
import React, { useState, useEffect } from 'react';
import { ShieldCheck, LogOut, Trash2, Mail, User, Home as HomeIcon, Clock, AlertCircle } from 'lucide-react';
import CountUp from '../components/CountUp.tsx';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  units: string;
  message: string;
  timestamp: number;
}

const Admin: React.FC = () => {
  const [passcode, setPasscode] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (isAuthorized) {
      const stored = localStorage.getItem('staycierge_inquiries');
      if (stored) {
        setInquiries(JSON.parse(stored).sort((a: Inquiry, b: Inquiry) => b.timestamp - a.timestamp));
      }
    }
  }, [isAuthorized]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === '1199') {
      setIsAuthorized(true);
      setError(false);
    } else {
      setError(true);
      setPasscode('');
      setTimeout(() => setError(false), 2000);
    }
  };

  const deleteInquiry = (id: string) => {
    const updated = inquiries.filter(i => i.id !== id);
    setInquiries(updated);
    localStorage.setItem('staycierge_inquiries', JSON.stringify(updated));
  };

  const clearAll = () => {
    if (window.confirm('Are you sure you want to purge all inquiry data?')) {
      setInquiries([]);
      localStorage.removeItem('staycierge_inquiries');
    }
  };

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-brand-navy flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="mb-12 inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-blue-600 shadow-[0_0_50px_rgba(37,99,235,0.3)]">
            <ShieldCheck className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-display font-black text-white tracking-tighter mb-4">Vault Access</h1>
          <p className="text-blue-400 text-[10px] font-black mb-12 uppercase tracking-[0.5em]">Identity Verification Required</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="••••"
              className={`w-full bg-white/10 border ${error ? 'border-red-500 animate-shake' : 'border-white/20'} rounded-2xl py-6 text-center text-4xl font-black tracking-[0.5em] text-blue-400 outline-none focus:border-blue-500 focus:bg-white/20 transition-all placeholder:text-white/10`}
              autoFocus
            />
            {error && <p className="text-red-400 text-[10px] font-black uppercase tracking-widest mt-4">Invalid Credential</p>}
            <button className="hidden" type="submit">Unlock</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-32 bg-slate-50 min-h-screen text-brand-navy">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <div>
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.5em] block mb-4 underline decoration-2 underline-offset-8">ADMINISTRATIVE OVERWATCH</span>
            <h1 className="text-6xl font-display font-black tracking-tighter text-slate-900">Portfolio Data</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={clearAll}
              className="px-6 py-3 rounded-xl border-2 border-red-100 text-red-600 text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all flex items-center gap-3"
            >
              <Trash2 size={14} /> Clear Database
            </button>
            <button 
              onClick={() => setIsAuthorized(false)}
              className="px-8 py-3 rounded-xl bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 transition-all flex items-center gap-3 shadow-[0_10px_30px_rgba(37,99,235,0.3)]"
            >
              <LogOut size={14} /> Terminate Session
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-12 rounded-[40px] shadow-xl border-b-8 border-blue-600">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-6">Total Conversions</p>
            <h3 className="text-8xl font-display font-black tracking-tighter text-blue-600">
              <CountUp end={inquiries.length} />
            </h3>
          </div>
          <div className="bg-white p-12 rounded-[40px] shadow-xl border-b-8 border-indigo-600">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-6">Aggregate Units</p>
            <h3 className="text-8xl font-display font-black tracking-tighter text-indigo-600">
              <CountUp end={inquiries.reduce((acc, curr) => acc + (parseInt(curr.units) || 1), 0)} />
            </h3>
          </div>
          <div className="bg-slate-900 p-12 rounded-[40px] shadow-2xl flex flex-col justify-between">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400/50 mb-4">Core Frequency</p>
            <div className="flex items-center gap-4">
              <div className="w-4 h-4 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_20px_rgba(52,211,153,0.5)]" />
              <h3 className="text-5xl font-display font-black tracking-tighter uppercase text-emerald-400">Live</h3>
            </div>
            <p className="text-[9px] text-white/20 mt-8 font-black uppercase tracking-[0.3em]">Syncing with global clusters...</p>
          </div>
        </div>

        {/* List Table */}
        <div className="space-y-8">
          {inquiries.length === 0 ? (
            <div className="text-center py-40 bg-white rounded-[40px] border-4 border-dashed border-slate-100">
               <AlertCircle className="mx-auto text-blue-200 mb-6" size={64} />
               <p className="text-slate-400 font-black text-2xl tracking-tighter uppercase">Waiting for First Transmission</p>
            </div>
          ) : (
            inquiries.map((item) => (
              <div key={item.id} className="group relative bg-white rounded-[40px] p-12 shadow-md hover:shadow-2xl transition-all duration-500 border-l-[12px] border-blue-600">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-6 mb-8">
                        <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 font-black text-2xl">
                            {item.name.charAt(0)}
                        </div>
                        <div>
                           <h4 className="font-display font-black text-3xl tracking-tighter text-slate-900">{item.name}</h4>
                           <p className="text-blue-600 font-bold text-sm tracking-tight">{item.email}</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-4">
                        <span className="px-4 py-2 bg-slate-100 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                           <HomeIcon size={12} /> {item.units} Units
                        </span>
                        <span className="px-4 py-2 bg-slate-100 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                           <Clock size={12} /> {new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                    </div>
                  </div>
                  <div className="lg:col-span-7">
                    <div className="p-10 bg-blue-50/50 rounded-[32px] border-2 border-blue-100/50">
                      <p className="text-xl text-slate-800 font-bold leading-relaxed">
                        <span className="text-blue-600 opacity-20 text-6xl font-serif absolute -translate-x-6 -translate-y-4">“</span>
                        {item.message}
                      </p>
                    </div>
                  </div>
                  <div className="lg:col-span-1 flex lg:justify-end">
                    <button 
                      onClick={() => deleteInquiry(item.id)}
                      className="w-16 h-16 rounded-2xl bg-slate-50 text-slate-300 hover:bg-red-600 hover:text-white transition-all flex items-center justify-center shadow-inner group-hover:bg-white"
                      title="Expunge Entry"
                    >
                      <Trash2 size={24} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.2s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>
    </div>
  );
};

export default Admin;
