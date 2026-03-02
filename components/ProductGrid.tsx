
import React from 'react';

interface Product {
  id: number;
  title: string;
  price: string;
  image: string;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Mountain Path Hand Stitched Cap",
    price: "Rs. 1,599.04",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=600&h=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Artisan Pattern Premium Socks",
    price: "Rs. 698.40",
    image: "https://images.unsplash.com/photo-1582966298431-99c6a1e8d09e?q=80&w=600&h=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Vintage Icon Custom Cap",
    price: "Rs. 1,199.04",
    image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?q=80&w=600&h=600&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Cozy Comfort Detailed Socks",
    price: "Rs. 1,699.04",
    image: "https://images.unsplash.com/photo-1571945153237-4929e783ee4a?q=80&w=600&h=600&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Elite Masterwork Stitch Cap",
    price: "Rs. 749.08",
    image: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=600&h=600&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Woven Heritage Cotton Socks",
    price: "Rs. 1,332.00",
    image: "https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?q=80&w=600&h=600&auto=format&fit=crop"
  }
];

const ProductCard: React.FC<{ product: Product, onClick: () => void }> = ({ product, onClick }) => (
  <div className="flex flex-col items-center cursor-pointer group" onClick={onClick}>
    <div className="aspect-square w-full overflow-hidden bg-[#f9f9f9] border border-gray-50 mb-4 rounded-sm relative shadow-sm">
      <img 
        src={product.image} 
        alt={product.title}
        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110" 
      />
      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"></div>
    </div>
    <div className="text-center px-2 w-full">
      <h3 className="text-[11px] font-normal text-gray-500 mb-2 leading-tight uppercase tracking-tight h-[28px] overflow-hidden font-['Inter']">{product.title}</h3>
      <p className="text-sm font-bold text-gray-900 mb-4 font-['Inter']">{product.price}</p>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        className="w-full bg-[#ff0000] text-white py-3.5 text-[12px] font-normal hover:bg-red-700 transition-colors font-['Inter'] flex items-center justify-center gap-2 rounded-[8px]"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        Add to Cart
      </button>
    </div>
  </div>
);

const ProductGrid: React.FC<{ onProductClick?: () => void }> = ({ onProductClick = () => {} }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-12">
      {PRODUCTS.map(product => (
        <ProductCard key={product.id} product={product} onClick={onProductClick} />
      ))}
    </div>
  );
};

export default ProductGrid;
