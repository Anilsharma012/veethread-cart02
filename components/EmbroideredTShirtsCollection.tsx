
import React, { useState, useEffect } from 'react';
import CompleteLookSection from './CompleteLookSection';
import FrequentlyBoughtTogether from './FrequentlyBoughtTogether';
import ReviewSection from './ReviewSection';

interface EmbroideredTShirtsCollectionProps {
  onProductClick: (product: any) => void;
  onAddToCart?: (product: any) => void;
}

const ALL_PRODUCTS = [
  { id: 'et1', name: "Hand Embroidered Red Floral Cotton Oversized T-Shirt", price: 1999.20, oldPrice: 2338.88, category: "embroidery tshirts", image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: 'et2', name: "Midnight Garden Floral Embroidered T-Shirt", price: 1999.20, oldPrice: 2338.88, category: "flowerhand embroidery", image: "https://images.unsplash.com/photo-1574015974293-817f0efebb1b?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: 'et6', name: "Nike Sign Hand Embroidered T-shirt", price: 2072.00, category: "nike sign hand embroidery tshirt", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: 'et7', name: "Sunflower Hand Embroidery Oversized T-Shirt", price: 2576.00, category: "sunflower hand embroidery", image: "https://images.unsplash.com/photo-1467043237213-65f2da53396f?q=80&w=800&h=1000&auto=format&fit=crop" }
];

const EmbroideredTShirtsCollection: React.FC<EmbroideredTShirtsCollectionProps> = ({ onProductClick, onAddToCart }) => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  return (
    <div className="bg-white font-['Inter',sans-serif] animate-fade-in">
      <section className="text-center pt-24 pb-12 px-6">
        <h1 className="text-[32px] md:text-[64px] font-normal text-[#222] mb-6">Embroidered Tshirt</h1>
        <p className="text-[#333] text-[20px] leading-relaxed max-w-4xl mx-auto font-light">Our Embroidered T-Shirt Collection is a celebration of slow fashion.</p>
      </section>

      <section className="max-w-[1760px] mx-auto px-8 pb-32">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 gap-y-20">
          {ALL_PRODUCTS.map((p, i) => (
            <div key={i} className="flex flex-col group cursor-pointer" onClick={() => onProductClick(p)}>
              <div className="aspect-[3/4] overflow-hidden bg-[#f8f8f8] rounded-sm mb-6 border border-gray-50 relative">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 ease-out" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"></div>
              </div>
              <div className="text-center px-4">
                <h3 className="text-[10px] text-gray-500 font-normal mb-2 uppercase h-[32px] overflow-hidden">{p.name}</h3>
                <div className="flex justify-center items-center gap-2 mb-3">
                  <span className={`text-[12px] font-bold ${p.oldPrice ? 'text-red-500' : 'text-gray-900'}`}>Rs. {p.price.toLocaleString('en-IN')}</span>
                </div>
                <div className="pt-2 border-t border-gray-50"><p className="text-[8px] text-gray-400 italic uppercase">Vee Threads</p></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FrequentlyBoughtTogether onAddToCart={onAddToCart} />
      <ReviewSection collectionName="Embroidered Tshirt" />
      <CompleteLookSection onAddToCart={onAddToCart} />
    </div>
  );
};

export default EmbroideredTShirtsCollection;
