
import React, { useRef, useState, useEffect } from 'react';

const IG_FEED = [
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&h=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&h=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&h=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523380744952-b7e00e6e2ffa?q=80&w=600&h=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&h=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&h=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=600&h=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&h=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=600&h=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1529139513466-420a72140390?q=80&w=600&h=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600&h=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&h=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1445205170230-053b830c6050?q=80&w=600&h=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=600&h=800&auto=format&fit=crop"
];

const IGSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-20 bg-white border-t border-gray-50 font-['Montserrat',sans-serif]">
      <div className="text-center mb-10">
        <h2 className="text-[14px] md:text-[16px] font-bold text-black uppercase tracking-[0.2em]">Get Spotted on IG #veethreads</h2>
      </div>

      <div className="max-w-[1760px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {IG_FEED.slice(0, 6).map((img, i) => (
            <div key={i} className="aspect-[4/5] overflow-hidden bg-gray-50 rounded-sm group relative">
              <img
                src={img}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt={`ig spotted ${i}`}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IGSection;
