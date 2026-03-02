
import React from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  oldPrice?: number;
}

const PRODUCTS: Product[] = [
  { id: 'fb1', name: "Whimsical Doodle Hand-Embroidered Unisex T-Shirt", price: 2072.00, image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=400&h=400&auto=format&fit=crop" },
  { id: 'fb2', name: "Veethreads Flora Hand Embroidered T-Shirt", price: 2999.36, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400&h=400&auto=format&fit=crop" },
  { id: 'fb3', name: "Noir Flora – Black Floral Hand-Embroidered T-Shirt For Women", price: 1790.88, oldPrice: 1904.00, image: "https://images.unsplash.com/photo-1574015974293-817f0efebb1b?q=80&w=400&h=400&auto=format&fit=crop" },
  { id: 'fb4', name: "Shadow Crown Hand-Embroidered Black Oversized T-Shirt", price: 2999.36, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=400&h=400&auto=format&fit=crop" }
];

const FrequentlyBoughtTogether: React.FC<{ onAddToCart?: (product: any) => void }> = ({ onAddToCart }) => {
  return (
    <section className="py-20 bg-white border-t border-gray-100 font-['Montserrat',sans-serif]">
      <h2 className="text-[28px] md:text-[36px] font-medium text-center text-[#1a1a1a] mb-16 tracking-tight">Frequently Buy Together</h2>
      <div className="max-w-[1760px] mx-auto px-4 md:px-8">
        <div className="relative flex items-center group">
          <div className="flex gap-6 overflow-x-auto no-scrollbar snap-x w-full pb-8">
            {PRODUCTS.map((p) => (
              <div key={p.id} className="flex-none w-[70%] sm:w-[45%] md:w-[23%] flex flex-col bg-white overflow-hidden group cursor-pointer" onClick={() => onAddToCart?.(p)}>
                <div className="aspect-[4/5] overflow-hidden relative bg-[#fbfbff] mb-6">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="px-4 text-center flex flex-col items-center flex-1">
                  <h3 className="text-[15px] md:text-[18px] text-[#1a1a1a] font-medium mb-3 leading-snug min-h-[50px] flex items-center justify-center">{p.name}</h3>
                  <div className="mt-auto w-full flex flex-col items-center">
                    <p className="text-[14px] md:text-[17px] font-medium text-[#444] mb-6">Rs. {p.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
                    <div className="pt-4 border-t border-gray-100 w-full">
                      <p className="text-[12px] text-gray-400 italic font-medium tracking-wide">Vee Threads</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 bg-white shadow-xl rounded-full flex items-center justify-center border border-gray-100 md:-right-5 opacity-0 group-hover:opacity-100 transition-all hover:scale-110">
            <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FrequentlyBoughtTogether;
