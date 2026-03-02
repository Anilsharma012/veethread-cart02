
import React, { useState, useRef } from 'react';

interface LookProduct {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
}

const LOOK_PRODUCTS: LookProduct[] = [
  {
    id: 'cl1',
    name: "Dino embroidered denim cap",
    price: 999.04,
    oldPrice: 1200.00,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=400&h=400&auto=format&fit=crop" // Placeholder for green dino cap
  },
  {
    id: 'cl2',
    name: "Tulip Embroidered Socks - Floral Cotton Socks for Gifting & Style",
    price: 498.40,
    oldPrice: 580.00,
    image: "https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?q=80&w=400&h=400&auto=format&fit=crop"
  },
  {
    id: 'cl3',
    name: "Custom Initials Hand-Embroidered Denim Caps...",
    price: 999.04,
    oldPrice: 1464.32,
    image: "https://images.unsplash.com/photo-1523380744952-b7e00e6e2ffa?q=80&w=400&h=400&auto=format&fit=crop" // Floral A cap
  },
  {
    id: 'cl4',
    name: "Hand Embroidery Caps | Unique Artisan Designs | Premium...",
    price: 999.04,
    oldPrice: 1464.32,
    image: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=400&h=400&auto=format&fit=crop" // Floral caps
  },
  {
    id: 'cl5',
    name: "Sunflower & Lavender Bouquet Embroidered Socks - Floral...",
    price: 798.08,
    oldPrice: 870.88,
    image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=400&h=400&auto=format&fit=crop" // Sunflower socks
  },
  {
    id: 'cl6',
    name: "Third Eye Signal embroidered Cap",
    price: 1232.00,
    oldPrice: 1500.00,
    image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?q=80&w=400&h=400&auto=format&fit=crop" // Eye cap
  }
];

const CompleteLookSection: React.FC<{ onAddToCart?: (product: any, navigate?: boolean) => void; cartItems?: any[]; onNavigate?: (view: string) => void }> = ({ onAddToCart, cartItems = [], onNavigate }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Derive added status and total from cartItems
  const addedIds = new Set(cartItems.map(item => item.id));
  const selectedTotal = LOOK_PRODUCTS
    .filter(p => addedIds.has(p.id))
    .reduce((sum, p) => sum + p.price, 0);

  const handleAdd = (p: LookProduct) => {
    // Add silently (false) so user stays on page to "complete the look"
    onAddToCart?.(p, false);
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-white border-t border-gray-100 font-['Montserrat',sans-serif] group relative">
      <div className="max-w-[1760px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[28px] md:text-[36px] font-normal text-black mb-2 tracking-tight">Complete your look Now!</h2>
          <p className="text-[14px] md:text-[16px] text-gray-400 font-medium uppercase tracking-widest mt-4">Pair and Save Upto 200 Now</p>
        </div>

        <div className="relative">
          <button onClick={() => scroll('left')} className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/90 shadow-xl rounded-full hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-gray-100 hover:scale-110 -left-4"><svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          <button onClick={() => scroll('right')} className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/90 shadow-xl rounded-full hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-gray-100 hover:scale-110 -right-4"><svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg></button>

          <div ref={scrollRef} className="flex gap-4 md:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-8">
            {LOOK_PRODUCTS.map((p) => (
              <div key={p.id} className="flex-none w-[calc(80%-12px)] sm:w-[calc(45%-12px)] md:w-[calc(30%-12px)] lg:w-[calc(16.66%-20px)] bg-white p-4 flex flex-col items-center text-center snap-start group">
                <div className="aspect-[4/5] w-full overflow-hidden mb-6 relative bg-[#fbfbff]">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-[14px] md:text-[16px] text-[#1a1a1a] font-medium mb-3 leading-snug min-h-[44px] flex items-center justify-center">
                  {p.name}
                </h3>
                <p className="text-[13px] md:text-[15px] font-medium text-[#444] mb-6">Rs. {p.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
                <div className="pt-4 border-t border-gray-100 w-full mb-6">
                  <p className="text-[11px] text-gray-400 italic font-medium tracking-wide">Vee Threads</p>
                </div>
                <button
                  onClick={() => handleAdd(p)}
                  className={`w-full py-2.5 rounded-none text-[12px] font-medium tracking-widest uppercase transition-all ${addedIds.has(p.id) ? 'bg-gray-100 text-gray-400 cursor-default' : 'bg-black text-white hover:bg-gray-800'}`}
                >
                  {addedIds.has(p.id) ? 'Added' : 'Add to cart'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 mt-8 pt-4">
          <div className="text-[13px] md:text-[14px] font-bold text-black border-t-2 border-gray-100 pt-4 px-8">
            Total Rs. {selectedTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
          <button
            onClick={() => onNavigate?.('cart')}
            className="bg-[#e0e0e0] text-[#757575] px-6 py-2 rounded-sm text-[11px] font-normal transition-all border border-gray-200"
          >
            After adding Refresh Your Cart
          </button>
        </div>
      </div>
    </section>
  );
};


export default CompleteLookSection;
