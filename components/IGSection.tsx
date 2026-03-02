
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
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      // Calculate how many items are visible to determine total scrollable "pages" or markers
      // For simplicity, we track index based on progress through the total scrollable range
      const scrollFraction = scrollLeft / (scrollWidth - clientWidth);
      const index = Math.round(scrollFraction * (IG_FEED.length - 1));
      setActiveIndex(isNaN(index) ? 0 : index);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', handleScroll);
      return () => el.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      // Scroll by one item width approximately
      const scrollAmount = clientWidth * 0.4; 
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const scrollToItem = (index: number) => {
    if (scrollRef.current) {
      const { scrollWidth, clientWidth } = scrollRef.current;
      const targetScroll = (scrollWidth - clientWidth) * (index / (IG_FEED.length - 1));
      scrollRef.current.scrollTo({ left: targetScroll, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-white border-t border-gray-50 relative group overflow-hidden font-['Inter',sans-serif]">
      <div className="text-center mb-12">
        <h2 className="text-[28px] font-normal text-black tracking-tight">Get Spotted on IG #veethreads</h2>
      </div>
      
      <div className="relative max-w-[1800px] mx-auto px-4">
        {/* Navigation Arrows */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-white shadow-lg rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-gray-100 hover:scale-105 active:scale-95"
        >
           <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <button 
          onClick={() => scroll('right')}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-white shadow-lg rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-gray-100 hover:scale-105 active:scale-95"
        >
           <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>

        {/* Scrollable Container */}
        <div 
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
          style={{ scrollBehavior: 'smooth' }}
        >
           {IG_FEED.map((img, i) => (
             <div key={i} className="flex-none w-[45%] md:w-[28%] lg:w-[15.5%] aspect-[4/5] overflow-hidden bg-gray-50 rounded-sm group/item relative snap-start">
                <img 
                  src={img} 
                  className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-1000" 
                  alt={`ig spotted ${i}`} 
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover/item:bg-black/10 transition-colors"></div>
             </div>
           ))}
        </div>

        {/* Pagination Dots - Dynamic and clickable */}
        <div className="flex justify-center items-center gap-2.5 mt-8">
           {IG_FEED.map((_, i) => (
              <button 
                key={i} 
                onClick={() => scrollToItem(i)}
                className={`w-[8px] h-[8px] rounded-full transition-all duration-300 ${i === activeIndex ? 'bg-black scale-125' : 'bg-gray-200 hover:bg-gray-400'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
           ))}
        </div>
      </div>
    </section>
  );
};

export default IGSection;
