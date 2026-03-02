
import React, { useState, useEffect } from 'react';
import CompleteLookSection from './CompleteLookSection';
import FrequentlyBoughtTogether from './FrequentlyBoughtTogether';
import ReviewSection from './ReviewSection';

interface Props { 
  onProductClick: (product: any) => void; 
  onAddToCart?: (product: any) => void;
}

const ALL_PRODUCTS = [
  { id: 'cp1', name: "Name Initials Customise Hand Embroidery T-Shirt (UNISEX)", price: 1288.00, oldPrice: 1792.00, image: "https://images.unsplash.com/photo-1582966298431-99c6a1e8d09e?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: 'cp2', name: "Custom Name Hand Embroidery Sweatshirt (Unisex)", price: 1999.20, oldPrice: 2338.88, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: 'cp3', name: "Custom Name Hand Embroidered Oversized T-Shirt (Unisex)", price: 1489.60, oldPrice: 2338.88, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&h=1000&auto=format&fit=crop" }
];

const CustomizedProductsCollection: React.FC<Props> = ({ onProductClick, onAddToCart }) => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  return (
    <div className="bg-white font-['Inter',sans-serif] animate-fade-in">
      <section className="text-center pt-24 pb-12 px-6">
        <h1 className="text-[32px] md:text-[64px] font-normal text-[#222] mb-8">Custom Handmade Designs</h1>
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
                  <span className="text-[13px] font-bold text-red-600">Rs. {p.price.toLocaleString('en-IN')}</span>
                </div>
                <div className="pt-2 border-t border-gray-50"><p className="text-[8px] text-gray-400 italic uppercase">Vee Threads</p></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FrequentlyBoughtTogether onAddToCart={onAddToCart} />
      <ReviewSection collectionName="Custom Handmade Designs" />
      <CompleteLookSection onAddToCart={onAddToCart} />
    </div>
  );
};

export default CustomizedProductsCollection;
