import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    units: '1-5 Units',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create inquiry object
    const newInquiry = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now()
    };

    // Store in localStorage
    const existing = JSON.parse(localStorage.getItem('staycierge_inquiries') || '[]');
    localStorage.setItem('staycierge_inquiries', JSON.stringify([...existing, newInquiry]));

    setSubmitted(true);
    // Reset form
    setFormData({ name: '', email: '', units: '1-5 Units', message: '' });
  };

  return (
    <div className="pt-56 pb-32 bg-white text-brand-navy min-h-screen relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 mb-48">
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-accent mb-8 block">ENGAGE</span>
            <h1 className="text-6xl md:text-8xl font-display font-black mb-10 leading-[0.9] tracking-tighter text-apple">Start the <br />Conversation.</h1>
            <p className="text-xl text-brand-slate mb-16 leading-relaxed max-w-md font-medium opacity-80">
              Whether you're ready to onboard today or exploring your options for the future, we're here to help you navigate the landscape of modern hospitality.
            </p>
            
            <div className="space-y-10">
              <div className="flex gap-6 items-center">
                <div className="w-12 h-12 liquid-glass rounded-2xl flex items-center justify-center text-brand-navy">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-brand-slate opacity-40">Email Us</p>
                  <p className="font-bold">hello@staycierge.io</p>
                </div>
              </div>
              <div className="flex gap-6 items-center">
                <div className="w-12 h-12 liquid-glass rounded-2xl flex items-center justify-center text-brand-navy">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-brand-slate opacity-40">Call Us</p>
                  <p className="font-bold">+1 (512) 593-2182</p>
                </div>
              </div>
              <div className="flex gap-6 items-center">
                <div className="w-12 h-12 liquid-glass rounded-2xl flex items-center justify-center text-brand-navy">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-brand-slate opacity-40">Headquarters</p>
                  <p className="font-bold">Austin, Texas, USA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="liquid-glass p-12 lg:p-20 rounded-[48px] border-white shadow-2xl relative">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-20 animate-in fade-in zoom-in duration-700">
                <div className="w-24 h-24 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent mb-8">
                    <CheckCircle size={48} />
                </div>
                <h3 className="text-3xl font-display font-black mb-4 tracking-tight">Inquiry Received.</h3>
                <p className="text-brand-slate font-medium mb-10 max-w-xs">Our strategy team will review your portfolio and reach out within 24 hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-navy border-b border-brand-navy pb-1"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-3xl font-display font-black mb-10 tracking-tight">Strategy Request</h3>
                <form className="space-y-10" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate opacity-40">Full Name</label>
                      <input 
                        required
                        className="w-full bg-transparent border-b border-slate-200 py-4 outline-none focus:border-brand-navy transition-colors font-medium" 
                        placeholder="e.g. Julian Wright"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate opacity-40">Email Address</label>
                      <input 
                        required
                        type="email"
                        className="w-full bg-transparent border-b border-slate-200 py-4 outline-none focus:border-brand-navy transition-colors font-medium" 
                        placeholder="e.g. julian@work.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate opacity-40">Number of Units</label>
                    <select 
                      className="w-full bg-transparent border-b border-slate-200 py-4 outline-none focus:border-brand-navy transition-colors cursor-pointer font-medium"
                      value={formData.units}
                      onChange={(e) => setFormData({...formData, units: e.target.value})}
                    >
                      <option>1-5 Units</option>
                      <option>6-15 Units</option>
                      <option>16-50 Units</option>
                      <option>50+ Units</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate opacity-40">Your Message</label>
                    <textarea 
                      required
                      rows={4} 
                      className="w-full bg-transparent border-b border-slate-200 py-4 outline-none focus:border-brand-navy transition-colors resize-none font-medium" 
                      placeholder="Tell us about your portfolio..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    />
                  </div>
                  <button className="bg-brand-navy text-white px-12 py-5 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-brand-accent transition-all duration-500 w-full md:w-auto rounded-2xl shadow-xl">
                    Submit Inquiry
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

        {/* Process Roadmap */}
        <section className="py-32 border-t border-slate-100">
          <div className="max-w-2xl">
            <h2 className="text-5xl font-display font-black mb-16 tracking-tighter text-apple">The Path Forward.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div>
              <h4 className="font-black text-[10px] uppercase tracking-widest text-brand-accent mb-6">Step 01</h4>
              <h3 className="text-xl font-display font-black mb-4 tracking-tight">Initial Assessment</h3>
              <p className="text-brand-slate text-sm leading-relaxed font-medium">Our team reviews your submission to see if your properties fit the Staycierge quality profile.</p>
            </div>
            <div>
              <h4 className="font-black text-[10px] uppercase tracking-widest text-brand-accent mb-6">Step 02</h4>
              <h3 className="text-xl font-display font-black mb-4 tracking-tight">Discovery Call</h3>
              <p className="text-brand-slate text-sm leading-relaxed font-medium">We schedule a private consultation to discuss your revenue goals and operational needs.</p>
            </div>
            <div>
              <h4 className="font-black text-[10px] uppercase tracking-widest text-brand-accent mb-6">Step 03</h4>
              <h3 className="text-xl font-display font-black mb-4 tracking-tight">Custom Proposal</h3>
              <p className="text-brand-slate text-sm leading-relaxed font-medium">Receive a detailed breakdown of our management strategy and a projected revenue forecast.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;