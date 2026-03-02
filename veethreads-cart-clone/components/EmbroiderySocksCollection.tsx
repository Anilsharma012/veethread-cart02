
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
    <div className="bg-white font-['Montserrat',sans-serif] animate-fade-in">
      <section className="text-center pt-24 pb-12 px-6">
        <h1 className="text-[32px] md:text-[64px] font-medium text-[#1a1a1a] mb-8">Embroidery Socks</h1>
        <p className="text-[#333] text-[20px] leading-relaxed max-w-4xl mx-auto font-medium text-center">Step into comfort and style with our hand-embroidered socks.</p>
      </section>

      <section className="max-w-[1760px] mx-auto px-8 pb-32">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 md:gap-x-10 gap-y-20">
          {ALL_PRODUCTS.map((p, i) => (
            <div key={i} className="flex flex-col group cursor-pointer" onClick={() => onProductClick(p)}>
              <div className="aspect-[4/5] overflow-hidden bg-[#fbfbff] mb-6 relative">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="text-center px-4 flex flex-col items-center">
                <h3 className="text-[16px] md:text-[19px] text-[#1a1a1a] font-medium mb-3 leading-snug min-h-[56px] flex items-center justify-center">
                  {p.name}
                </h3>
                <p className="text-[15px] md:text-[18px] font-medium text-[#444] mb-6">
                  Rs. {p.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </p>
                <div className="pt-4 border-t border-gray-100 w-full">
                  <p className="text-[12px] text-gray-400 italic font-medium tracking-wide">Vee Threads</p>
                </div>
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
