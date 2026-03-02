
import React, { useRef } from 'react';

const ARTISANS = [
  {
    name: "Sunita dadi",
    role: "Fine detailing & soft floral work",
    experience: "25+ years",
    bio: "Before joining Veethreads, Sunita dadi worked irregular hours with inconsistent pay. Now, she earns fair, stable wages from home, allowing her to support her grandchildren's education while continuing the craft she loves.",
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&h=1000&auto=format&fit=crop"
  },
  {
    name: "Lakshmi chachi",
    role: "Name embroidery & clean linework",
    experience: "18+ years",
    bio: "Lakshmi chachi used to take small stitching jobs that didn't value her precision. With Veethreads, she now works on personalized pieces where her skill truly shines, giving her a sense of pride and recognition.",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&h=1000&auto=format&fit=crop"
  },
  {
    name: "Anjali",
    role: "Minimal & modern motifs",
    experience: "12+ years",
    bio: "Anjali wanted flexible work to balance her household responsibilities. Veethreads allows her to work from home at her own pace, giving her financial independence without sacrificing family time.",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&h=1000&auto=format&fit=crop"
  },
  {
    name: "Rukhsar",
    role: "Traditional patterns & zari work",
    experience: "20+ years",
    bio: "Rukhsar learned embroidery from her grandmother. She now produces consistent work for Veethreads with steady income, hoping to pass down her skill to the next generation.",
    image: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=800&h=1000&auto=format&fit=crop"
  }
];

const ArtisanSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-[#fdfbff] font-['Inter',sans-serif]">
      {/* 1. Story & Artisan Grid - Sizing increased by 20% */}
      <section className="py-16 md:py-36 px-4 md:px-6 max-w-[1700px] mx-auto text-center group relative">
        <h2 className="text-[32px] md:text-[70px] font-bold text-gray-900 mb-4 md:mb-6 tracking-tight leading-tight md:leading-none">Every Stitch Has a Story.</h2>
        <p className="text-[#7c3aed] text-[18px] md:text-[26px] font-medium italic mb-8 md:mb-10">The women whose hands bring your story to life.</p>
        <p className="text-gray-500 text-[14px] md:text-[20px] max-w-4xl mx-auto leading-relaxed mb-12 md:mb-20 px-2 md:px-4">
          Every Veethreads piece is handcrafted by talented women artisans who use embroidery not just as a skill — 
          but as a source of independence, pride, and possibility. Their craft keeps traditions alive, empowers 
          families, and turns your custom designs into wearable art.
        </p>

        <div className="relative">
          <button onClick={() => scroll('left')} className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/90 shadow-xl rounded-full hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-gray-100 hover:scale-110 -left-6"><svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
          <button onClick={() => scroll('right')} className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/90 shadow-xl rounded-full hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-gray-100 hover:scale-110 -right-6"><svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
          
          <div ref={scrollRef} className="flex gap-6 md:gap-10 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-10 px-2 md:px-4">
            {ARTISANS.map((a, i) => (
              <div key={i} className="flex-none w-[calc(85%-16px)] sm:w-[calc(50%-20px)] lg:w-[calc(25%-30px)] bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-500 snap-start">
                <div className="aspect-[1/1] overflow-hidden">
                  <img src={a.image} alt={a.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 md:p-10 text-left flex-1 flex flex-col">
                  <h3 className="text-[20px] md:text-[29px] font-bold text-gray-800 mb-1">{a.name}</h3>
                  <p className="text-[#7c3aed] text-[13px] md:text-[17px] font-medium mb-1">{a.role}</p>
                  <p className="text-gray-400 text-[12px] md:text-[15px] mb-4 md:mb-5">{a.experience}</p>
                  <p className="text-gray-600 text-[14px] md:text-[18px] leading-relaxed line-clamp-6">
                    {a.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Rating Banner - Sizing increased by 20% */}
      <section className="py-16 md:py-32 px-4 md:px-6 text-center border-t border-gray-50 bg-white">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-center gap-6 md:gap-14">
          {/* Stylized Rating Pill */}
          <div className="bg-[#4285f4] rounded-full px-6 md:px-10 py-3 md:py-5 shadow-2xl flex items-center gap-2 md:gap-3 transform hover:scale-105 transition-transform shrink-0">
             {[...Array(5)].map((_, i) => (
               <svg key={i} className="w-6 h-6 md:w-12 md:h-12 text-yellow-400 drop-shadow-md" fill="currentColor" viewBox="0 0 20 20">
                 <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
               </svg>
             ))}
          </div>
          <div className="text-[24px] md:text-[58px] font-normal text-gray-800 leading-tight tracking-tight px-4">
            Rated <span className="font-bold">4.9/5</span> by <span className="font-bold">Thousands</span> of Happy Customers
          </div>
        </div>
      </section>

      {/* 3. Handcrafted Section - WITH BACKGROUND BANNER */}
      <section className="relative py-32 md:py-72 overflow-hidden text-center flex items-center justify-center bg-[#fdfbff]">
        {/* Full Background Banner (Blur Floral/Fabric) */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1520694478166-daaaaec95b69?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-[0.08] blur-[2px]" 
            alt="Banner background" 
          />
        </div>

        {/* Leaf Background Decoration - Left (FIXED) */}
        <div className="absolute left-[-40px] md:left-20 top-1/2 -translate-y-1/2 opacity-70 w-[150px] md:w-[450px] pointer-events-none z-10 transition-transform hover:-rotate-3 duration-1000">
          <img 
            src="https://images.unsplash.com/photo-1501004318641-72ee7f82aaa9?q=80&w=600&auto=format&fit=crop" 
            className="w-full brightness-95 rotate-[15deg] drop-shadow-2xl" 
            alt="Leaf left" 
          />
        </div>

        {/* Main Text - Size increased by 20% */}
        <h1 className="text-[48px] md:text-[172px] font-bold text-black tracking-tighter logo-font relative z-20 drop-shadow-sm select-none">
          Handcrafted
        </h1>

        {/* Leaf Background Decoration - Right (FIXED) */}
        <div className="absolute right-[-40px] md:right-20 top-1/2 -translate-y-1/2 opacity-70 w-[150px] md:w-[450px] pointer-events-none z-10 transition-transform hover:rotate-3 duration-1000">
          <img 
            src="https://images.unsplash.com/photo-1501004318641-72ee7f82aaa9?q=80&w=600&auto=format&fit=crop" 
            className="w-full brightness-95 -rotate-[15deg] scale-x-[-1] drop-shadow-2xl" 
            alt="Leaf right" 
          />
        </div>
      </section>
    </div>
  );
};

export default ArtisanSection;
