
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
  <div className="flex flex-col items-center cursor-pointer group font-['Montserrat',sans-serif]" onClick={onClick}>
    <div className="aspect-[4/5] w-full overflow-hidden bg-[#fbfbff] mb-6 relative">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
    <div className="text-center px-4 flex flex-col items-center w-full">
      <h3 className="text-[15px] md:text-[18px] text-[#1a1a1a] font-medium mb-3 leading-snug min-h-[50px] flex items-center justify-center">
        {product.title}
      </h3>
      <p className="text-[14px] md:text-[17px] font-medium text-[#444] mb-6">
        {product.price}
      </p>
      <div className="pt-4 border-t border-gray-100 w-full">
        <p className="text-[12px] text-gray-400 italic font-medium tracking-wide">Vee Threads</p>
      </div>
    </div>
  </div>
);

const ProductGrid: React.FC<{ onProductClick?: () => void }> = ({ onProductClick = () => { } }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-12">
      {PRODUCTS.map(product => (
        <ProductCard key={product.id} product={product} onClick={onProductClick} />
      ))}
    </div>
  );
};

export default ProductGrid;
