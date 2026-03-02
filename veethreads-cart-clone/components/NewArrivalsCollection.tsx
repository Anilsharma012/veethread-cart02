
import React, { useState, useEffect } from 'react';
import CompleteLookSection from './CompleteLookSection';
import FrequentlyBoughtTogether from './FrequentlyBoughtTogether';
import ReviewSection from './ReviewSection';

interface NewArrivalsCollectionProps {
  onProductClick: (product: any) => void;
  onAddToCart?: (product: any) => void;
}

const ALL_PRODUCTS = [
  { id: 'na1', name: "Sakura Parakeets Hand Embroidered Sweatshirt", price: 6718.88, category: "hand embroidery sweatshirt", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: 'na2', name: "Vintage Botanical Bloom Oversized Tee", price: 2999.36, category: "embroidery tshirts", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: 'na3', name: "Table Linen Chronicle Embroidered Sweater", price: 3998.40, category: "hand embroidery sweatshirt", image: "https://images.unsplash.com/photo-1574015974293-817f0efebb1b?q=80&w=800&h=1000&auto=format&fit=crop" },
  { id: 'na4', name: "Cherry Vine Sweater - Hand Embroidered Floral Cotton", price: 3998.40, category: "hand embroidery sweatshirt", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&h=1000&auto=format&fit=crop" }
];

const NewArrivalsCollection: React.FC<NewArrivalsCollectionProps> = ({ onProductClick, onAddToCart }) => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  return (
    <div className="bg-white font-['Montserrat',sans-serif] animate-fade-in">
      <section className="text-center pt-24 pb-12 px-6">
        <h1 className="text-[32px] md:text-[64px] font-medium text-[#1a1a1a] mb-8">New Arrival</h1>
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
      <ReviewSection collectionName="New Arrivals" />
      <CompleteLookSection onAddToCart={onAddToCart} />
    </div>
  );
};

export default NewArrivalsCollection;
