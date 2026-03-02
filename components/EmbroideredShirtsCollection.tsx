
import React, { useState, useEffect } from 'react';
import CompleteLookSection from './CompleteLookSection';
import FrequentlyBoughtTogether from './FrequentlyBoughtTogether';
import ReviewSection from './ReviewSection';

interface EmbroideredShirtsCollectionProps {
  onProductClick: (product: any) => void;
  onAddToCart?: (product: any) => void;
}

const PRODUCTS = [
  { id: 'es1', name: "Bagicha Shirt | Garden-Inspired Hand Embroidered Shirt", price: 4147.36, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: 'es2', name: "NaagPrem Embroidered Shirt", price: 2487.52, oldPrice: 2738.88, image: "https://images.unsplash.com/photo-1489980557514-251d61e3eeb6?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: 'es3', name: "Nariyal Chhaav Embroidered Shirt", price: 1999.20, oldPrice: 2463.88, image: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: 'es4', name: "Daisy Sadak Embroidered Shirt", price: 2072.00, image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&h=1000&auto=format&fit=crop" }
];

const EmbroideredShirtsCollection: React.FC<EmbroideredShirtsCollectionProps> = ({ onProductClick, onAddToCart }) => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  return (
    <div className="bg-white font-['Inter',sans-serif] animate-fade-in">
      <section className="text-center pt-24 pb-12 px-6">
        <h1 className="text-[32px] md:text-[64px] font-normal text-[#222] mb-8">Embroidered Shirt</h1>
        <p className="text-[#333] text-[20px] leading-relaxed max-w-4xl mx-auto font-light text-center">Discover our exclusive collection of hand-embroidered shirts.</p>
      </section>

      <section className="max-w-[1760px] mx-auto px-8 pb-32">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 gap-y-16">
          {PRODUCTS.map((p, i) => (
            <div key={i} className="flex flex-col group cursor-pointer" onClick={() => onProductClick(p)}>
              <div className="aspect-[3/4] overflow-hidden bg-[#f8f8f8] rounded-sm mb-6 border border-gray-50 relative">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 ease-out" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"></div>
              </div>
              <div className="text-center px-4">
                <h3 className="text-[10px] text-gray-500 font-normal mb-1.5 uppercase h-[32px] overflow-hidden">{p.name}</h3>
                <div className="flex justify-center items-center gap-2 mb-3">
                  <span className={`text-[13px] font-bold ${p.oldPrice ? 'text-red-500' : 'text-gray-900'}`}>Rs. {p.price.toLocaleString('en-IN')}</span>
                </div>
                <div className="pt-2 border-t border-gray-50"><p className="text-[8px] text-gray-400 italic uppercase">Vee Threads</p></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FrequentlyBoughtTogether onAddToCart={onAddToCart} />
      <ReviewSection collectionName="Embroidered Shirt" />
      <CompleteLookSection onAddToCart={onAddToCart} />
    </div>
  );
};

export default EmbroideredShirtsCollection;
