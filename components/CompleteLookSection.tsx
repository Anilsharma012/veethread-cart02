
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
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=400&h=400&auto=format&fit=crop"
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
    image: "https://images.unsplash.com/photo-1523380744952-b7e00e6e2ffa?q=80&w=400&h=400&auto=format&fit=crop"
  },
  {
    id: 'cl4',
    name: "Hand Embroidery Caps | Unique Artisan Designs | Premium...",
    price: 999.04,
    oldPrice: 1464.32,
    image: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=400&h=400&auto=format&fit=crop"
  },
  {
    id: 'cl5',
    name: "Sunflower & Lavender Bouquet Embroidered Socks - Floral...",
    price: 598.08,
    oldPrice: 870.88,
    image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=400&h=400&auto=format&fit=crop"
  },
  {
    id: 'cl6',
    name: "Third Eye Signal embroidered Cap",
    price: 1232.00,
    oldPrice: 1500.00,
    image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?q=80&w=400&h=400&auto=format&fit=crop"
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
    <section className="py-20 bg-white border-t border-gray-100 font-['Inter',sans-serif] group relative">
      <div className="max-w-[1760px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[42px] font-normal text-black mb-2">Complete your look Now!</h2>
          <p className="text-[16px] md:text-[18px] text-gray-500">Pair and Save Upto 200 Now</p>
        </div>
        
        <div className="relative">
          <button onClick={() => scroll('left')} className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/90 shadow-xl rounded-full hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-gray-100 hover:scale-110 -left-4"><svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
          <button onClick={() => scroll('right')} className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/90 shadow-xl rounded-full hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-gray-100 hover:scale-110 -right-4"><svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
          
          <div ref={scrollRef} className="flex gap-4 md:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-8">
            {LOOK_PRODUCTS.map((p) => (
              <div key={p.id} className="flex-none w-[calc(80%-12px)] sm:w-[calc(45%-12px)] md:w-[calc(30%-12px)] lg:w-[calc(16.66%-20px)] bg-white border border-gray-100 rounded-sm p-4 flex flex-col items-center text-center shadow-sm snap-start group">
                <div className="aspect-square w-full overflow-hidden mb-4 rounded-sm relative">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"></div>
                </div>
                <h3 className="text-[13px] text-gray-600 mb-2 h-[40px] line-clamp-2 overflow-hidden font-normal">
                  {p.name}
                </h3>
                <p className="text-[15px] font-bold text-black mb-4">Rs. {p.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
                <button 
                  onClick={() => handleAdd(p)}
                  className={`w-full py-2.5 rounded-sm text-[14px] font-bold transition-all ${addedIds.has(p.id) ? 'bg-gray-100 text-gray-400 cursor-default' : 'bg-black text-white hover:bg-gray-800'}`}
                >
                  {addedIds.has(p.id) ? 'Added' : 'Add to cart'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 mt-16 pt-8 border-t border-gray-50">
           <div className="text-[22px] md:text-[26px] font-bold text-black">
             Total: Rs. {selectedTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
           </div>
           {selectedTotal > 0 ? (
             <button 
               onClick={() => onNavigate?.('cart')}
               className="bg-[#ff0000] text-white px-12 py-4 rounded-sm text-[16px] font-bold hover:bg-red-700 transition-all shadow-lg"
             >
               PROCEED TO CART
             </button>
           ) : (
             <button className="bg-gray-200 text-gray-500 px-12 py-4 rounded-sm text-[16px] font-bold cursor-not-allowed">
               Add items to see total
             </button>
           )}
        </div>
      </div>
    </section>
  );
};


export default CompleteLookSection;
