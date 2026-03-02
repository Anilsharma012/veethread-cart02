
import React, { useState, useEffect } from 'react';
import CompleteLookSection from './CompleteLookSection';
import FrequentlyBoughtTogether from './FrequentlyBoughtTogether';
import ReviewSection from './ReviewSection';

interface Props { 
  onProductClick: (product: any) => void; 
  onAddToCart?: (product: any) => void;
}

const ALL_PRODUCTS = [
  { id: 'esoc1', name: "Sunflower Embroidered Socks - Soft Cotton Floral Stitch Socks", price: 498.40, oldPrice: 583.52, image: "https://images.unsplash.com/photo-1582966298431-99c6a1e8d09e?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: 'esoc2', name: "Rose Embroidered Socks - Elegant Floral Stitch Cotton Socks", price: 498.40, oldPrice: 783.52, image: "https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: 'esoc4', name: "Red Heart Hand Embroidery Socks", price: 398.72, oldPrice: 583.52, image: "https://images.unsplash.com/photo-1571945153237-4929e783ee4a?q=80&w=800&h=1000&auto=format&fit=crop" }
];

const EmbroiderySocksCollection: React.FC<Props> = ({ onProductClick, onAddToCart }) => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  return (
    <div className="bg-white font-['Inter',sans-serif] animate-fade-in">
      <section className="text-center pt-24 pb-12 px-6">
        <h1 className="text-[32px] md:text-[64px] font-normal text-[#222] mb-8">Embroidery Socks</h1>
        <p className="text-[#333] text-[20px] leading-relaxed max-w-4xl mx-auto font-light text-center">Step into comfort and style with our hand-embroidered socks.</p>
      </section>

      <section className="max-w-[1760px] mx-auto px-8 pb-32">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 gap-y-16">
          {ALL_PRODUCTS.map((p, i) => (
            <div key={i} className="flex flex-col group cursor-pointer" onClick={() => onProductClick(p)}>
              <div className="aspect-[3/4] overflow-hidden bg-[#f8f8f8] rounded-sm mb-6 border border-gray-50 relative">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 ease-out" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"></div>
              </div>
              <div className="text-center px-4">
                <h3 className="text-[10px] text-gray-500 font-normal mb-1.5 h-[32px] overflow-hidden uppercase">{p.name}</h3>
                <div className="flex justify-center items-center gap-2 mb-3">
                  <span className="text-[13px] font-bold text-gray-900">Rs. {p.price.toLocaleString('en-IN')}</span>
                </div>
                <div className="pt-2 border-t border-gray-50"><p className="text-[8px] text-gray-400 italic uppercase">Vee Threads</p></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FrequentlyBoughtTogether onAddToCart={onAddToCart} />
      <ReviewSection collectionName="Embroidery Socks" />
      <CompleteLookSection onAddToCart={onAddToCart} />
    </div>
  );
};

export default EmbroiderySocksCollection;
