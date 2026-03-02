import React from 'react';

const ARTISANS = [
  {
    name: "Sunita dadi",
    role: "Fine detailing & soft floral work",
    experience: "25+ years",
    bio: "Before joining Veethreads, Sunita dadi worked irregular hours with inconsistent pay. Now, she earns fair, stable wages from home, allowing her to support her grandchildren's education while continuing the craft she loves.",
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=600&h=600&auto=format&fit=crop"
  },
  {
    name: "Lakshmi chachi",
    role: "Name embroidery & clean linework",
    experience: "18+ years",
    bio: "Lakshmi chachi used to take small stitching jobs that didn't value her precision. With Veethreads, she now works on personalized pieces where her skill truly shines, giving her a sense of pride and recognition.",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&h=600&auto=format&fit=crop"
  },
  {
    name: "Anjali",
    role: "Minimal & modern motifs",
    experience: "12+ years",
    bio: "Anjali wanted flexible work to balance her household responsibilities. Veethreads allows her to work from home at her own pace, giving her financial independence without sacrificing family time.",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=600&h=600&auto=format&fit=crop"
  },
  {
    name: "Rukhsana",
    role: "Traditional patterns & heritage",
    experience: "20+ years",
    bio: "Rukhsana learned embroidery from her grandmother but struggled to find consistent work. Veethreads provides her with steady income and the opportunity to pass down her traditional skills to the next generation.",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&h=600&auto=format&fit=crop"
  }
];

const ArtisanSection: React.FC = () => {
  return (
    <div className="w-full font-['Montserrat',sans-serif]">
      {/* Every Stitch Has a Story Section */}
      <section className="py-24 md:py-36 px-4 md:px-8 max-w-[1500px] mx-auto text-center border-b border-gray-50 bg-white">
        <h2 className="text-[36px] md:text-[64px] font-bold text-[#222] mb-4 tracking-tight">Every Stitch Has a Story.</h2>
        <p className="text-[#a855f7] text-[18px] md:text-[24px] italic font-medium mb-12">The women whose hands bring your story to life.</p>
        <p className="text-gray-500 text-[15px] md:text-[18px] max-w-4xl mx-auto leading-relaxed mb-20 px-4">
          Every Veethreads piece is handcrafted by talented women artisans who use embroidery not just as a skill —
          but as a source of independence, pride, and possibility. Their craft keeps traditions alive, empowers
          families, and turns your custom designs into wearable art.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ARTISANS.map((a, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] flex flex-col text-left group hover:translate-y-[-10px] transition-all duration-700">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={a.image} alt={a.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              </div>
              <div className="p-8 md:p-10 flex flex-col flex-1">
                <h3 className="text-[22px] md:text-[26px] font-bold text-[#222] mb-2">{a.name}</h3>
                <p className="text-[#a855f7] text-[15px] italic mb-1 font-medium">{a.role}</p>
                <p className="text-gray-400 text-[13px] mb-6">{a.experience}</p>
                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                  {a.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Handcrafted Header Section */}
      <section className="py-24 md:py-40 bg-white relative flex flex-col items-center text-center px-6 overflow-hidden">
        {/* Rating Banner Top */}
        <div className="flex flex-col md:flex-row items-center gap-4 bg-white/80 border border-gray-100 shadow-xl px-10 py-4 rounded-full mb-20 z-10">
          <div className="flex text-yellow-500 gap-1 scale-110">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-8 h-8 drop-shadow-sm" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
            ))}
          </div>
          <p className="text-[18px] md:text-[24px] text-gray-800 tracking-tight">
            Rated <strong className="font-bold">4.9/5</strong> by <strong className="font-bold">Thousands</strong> of Happy Customers
          </p>
        </div>

        {/* Decorative Leaves Side */}
        <div className="absolute left-[-20px] md:left-20 top-[45%] -translate-y-1/2 w-48 md:w-[450px] opacity-90 z-0">
          <img src="https://images.unsplash.com/photo-1501004318641-72ee7f82aaa9?q=80&w=800&auto=format&fit=crop" className="rotate-[25deg] brightness-105" alt="leaf decoration" />
        </div>
        <div className="absolute right-[-20px] md:right-10 top-[45%] -translate-y-1/2 w-48 md:w-[450px] opacity-90 z-0">
          <img src="https://images.unsplash.com/photo-1501004318641-72ee7f82aaa9?q=80&w=800&auto=format&fit=crop" className="-rotate-[25deg] scale-x-[-1] brightness-105" alt="leaf decoration" />
        </div>

        {/* Main Header Text */}
        <div className="relative z-10 flex flex-col items-center">
          <h1 className="text-[64px] md:text-[180px] font-normal text-[#222] tracking-tighter italic mb-4 drop-shadow-sm">Handcrafted</h1>
          <p className="text-[14px] md:text-[22px] text-gray-800 tracking-[0.4em] uppercase font-semibold">by Master Craftspeople</p>
        </div>

        {/* Bottom Icons Row */}
        <div className="mt-24 md:mt-40 flex justify-center gap-16 md:gap-32 z-10">
          <div className="flex flex-col items-center gap-4 group">
            <div className="w-16 h-16 md:w-28 md:h-28 opacity-40 group-hover:opacity-100 transition-all duration-700">
              <img src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=300&h=300&auto=format&fit=crop" className="grayscale group-hover:grayscale-0" alt="icon leaf" />
            </div>
          </div>
          <div className="flex flex-col items-center gap-4 group">
            <div className="w-16 h-16 md:w-28 md:h-28 opacity-40 group-hover:opacity-100 transition-all duration-700">
              <img src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=300&h=300&auto=format&fit=crop" className="grayscale group-hover:grayscale-0 scale-75 rotate-45" alt="icon hand" />
            </div>
          </div>
          <div className="flex flex-col items-center gap-4 group">
            <div className="w-16 h-16 md:w-28 md:h-28 opacity-40 group-hover:opacity-100 transition-all duration-700">
              <img src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=300&h=300&auto=format&fit=crop" className="grayscale group-hover:grayscale-0 rotate-180" alt="icon flower" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ArtisanSection;
