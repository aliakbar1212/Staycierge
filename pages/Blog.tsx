import React from 'react';
import GlassImage from '../components/GlassImage.tsx';

const Blog: React.FC = () => {
  const posts = [
    { 
      date: "Oct 24", 
      title: "The Art of the Welcome Note", 
      cat: "Hospitality", 
      excerpt: "Why the first 5 minutes of a guest's stay define the entire review.",
      img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200"
    },
    { 
      date: "Oct 12", 
      title: "Curating Luxury for Short-Term Stays", 
      cat: "Interior", 
      excerpt: "The small design choices that lead to high-yield bookings.",
      img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1200"
    },
    { 
      date: "Oct 05", 
      title: "Remote Maintenance Without Compromise", 
      cat: "Operations", 
      excerpt: "Building a trusted network of artisans from thousands of miles away.",
      img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200"
    }
  ];

  return (
    <div className="pt-48 pb-32 bg-white text-brand-navy">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-32">
          <span className="text-[10px] font-black text-brand-accent uppercase tracking-[0.5em] block mb-4">THE JOURNAL</span>
          <h1 className="text-6xl md:text-9xl font-display font-black tracking-tighter mb-8">
            <span className="text-apple">Stay</span> <br />
            <span 
              className="italic font-light"
              style={{ color: '#fbbf24', textShadow: '0 2px 20px rgba(251,191,36,0.2)' }}
            >
              Insights.
            </span>
          </h1>
          <p className="text-xl text-brand-slate leading-relaxed font-medium max-w-2xl opacity-80">
            Reflections on the evolving landscape of global boutique hospitality.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-24 gap-y-32">
          {posts.map((post, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="mb-8">
                <GlassImage 
                  src={post.img} 
                  alt={post.title}
                  aspect="aspect-[16/9]"
                />
              </div>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-accent">{post.date}</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-slate">— {post.cat}</span>
              </div>
              <h2 className="text-4xl font-display font-black text-brand-navy group-hover:text-brand-accent transition-colors mb-6 tracking-tight">
                {post.title}
              </h2>
              <p className="text-brand-slate leading-relaxed font-medium mb-8 max-w-lg">{post.excerpt}</p>
              <div className="h-px w-24 bg-brand-navy group-hover:w-full transition-all duration-700 opacity-10"></div>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <section className="mt-48 py-32 border-y border-slate-100 text-center max-w-3xl mx-auto">
          <h3 className="text-5xl font-display font-black mb-8 tracking-tighter text-apple">Stay informed.</h3>
          <p className="text-brand-slate mb-12 font-medium">Get our monthly digest on hospitality trends and operational care.</p>
          <form className="flex flex-col sm:flex-row gap-6" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Email Address" className="flex-grow bg-transparent border-b border-slate-200 py-4 outline-none focus:border-brand-navy transition-colors text-lg font-medium" />
            <button className="bg-brand-navy text-white px-12 py-5 font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-brand-accent transition-all shadow-xl">Subscribe</button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Blog;