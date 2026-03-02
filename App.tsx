
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Ticker from './components/Ticker';
import Footer from './components/Footer';
import TrustSection from './components/TrustSection';
import IGSection from './components/IGSection';
import ProductDetail from './components/ProductDetail';
import BotanicalCollection from './components/BotanicalCollection';
import NewArrivalsCollection from './components/NewArrivalsCollection';
import EmbroideredShirtsCollection from './components/EmbroideredShirtsCollection';
import EmbroideredTShirtsCollection from './components/EmbroideredTShirtsCollection';
import EmbroideredSweatshirtsCollection from './components/EmbroideredSweatshirtsCollection';
import CustomizedProductsCollection from './components/CustomizedProductsCollection';
import EmbroideryCapsCollection from './components/EmbroideryCapsCollection';
import EmbroiderySocksCollection from './components/EmbroiderySocksCollection';
import Cart from './components/Cart';
import ArtisanSection from './components/ArtisanSection';
import SignIn from './components/SignIn';
import Checkout from './components/Checkout';
import CompleteLookSection from './components/CompleteLookSection';
import ShopifyRaiseBar from './components/ShopifyRaiseBar';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
  quantity: number;
  options: string;
}

const HOMEPAGE_SECTIONS = {
  'botanical': [
    { id: 'bc1', name: "Sakura Parakeets Hand Embroidered Sweatshirt", price: 6718.88, image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'bc2', name: "Table Linen Chronicle Embroidered Sweater", price: 3998.40, image: "https://images.unsplash.com/photo-1574015974293-817f0efebb1b?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'bc3', name: "Cherry Vine Sweater - Hand Embroidered Floral Cotton", price: 3998.40, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'bc4', name: "Temple Vine Hand Embroidered Sweatshirt", price: 3998.40, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'bc5', name: "Lotus Bloom Hand Embroidered Hoodie", price: 4599.00, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'bc6', name: "Wildflower Meadow Embroidered Cardigan", price: 5200.00, image: "https://images.unsplash.com/photo-1576188973526-0e5d742255ce?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'bc7', name: "Autumn Fern Hand Stitched Sweater", price: 3850.00, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'bc8', name: "Midnight Jasmine Embroidered Pullover", price: 4100.00, image: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  'new-arrivals': [
    { id: 'na1', name: "Hand Embroidered Red Floral Cotton Oversized T Shirt", price: 1999.20, oldPrice: 2238.88, image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'na2', name: "Midnight Garden Floral Embroidered T-Shirt", price: 1999.20, oldPrice: 2238.88, image: "https://images.unsplash.com/photo-1574015974293-817f0efebb1b?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'na3', name: "Sakura Parakeets Hand Embroidered Sweatshirt 2nd", price: 4998.56, oldPrice: 6718.88, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'na4', name: "Table Linen Chronicle Embroidered Sweater", price: 3998.40, oldPrice: 4500.00, image: "https://images.unsplash.com/photo-1576188973526-0e5d742255ce?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'na5', name: "Ocean Wave Embroidered Denim Jacket", price: 5999.00, oldPrice: 7500.00, image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'na6', name: "Desert Rose Hand Stitched T-Shirt", price: 1850.00, oldPrice: 2100.00, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'na7', name: "Golden Sun Embroidered Oversized Hoodie", price: 3450.00, oldPrice: 4200.00, image: "https://images.unsplash.com/photo-1467043237213-65f2da53396f?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'na8', name: "Vintage Vine Embroidered Cotton Shirt", price: 2750.00, oldPrice: 3100.00, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  'shirts': [
    { id: 'es1', name: "Bagicha Shirt | Garden-Inspired Hand Embroidered Shirt", price: 4147.36, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'es2', name: "NaagPrem Embroidered Shirt", price: 2487.52, oldPrice: 2738.88, image: "https://images.unsplash.com/photo-1489980557514-251d61e3eeb6?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'es3', name: "Nariyal Chhaav Embroidered Shirt", price: 1999.20, oldPrice: 2463.88, image: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'es4', name: "Daisy Sadak Embroidered Shirt", price: 2072.00, image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'es5', name: "Indigo Bloom Hand Embroidered Shirt", price: 2850.00, image: "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'es6', name: "Sunset Horizon Embroidered Linen Shirt", price: 3100.00, image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'es7', name: "Forest Fern Hand Stitched Shirt", price: 2650.00, image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'es8', name: "Classic White Floral Embroidered Shirt", price: 2400.00, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  't-shirts': [
    { id: 'et1', name: "Hand Embroidered Red Floral Cotton Oversized T-Shirt", price: 1999.20, oldPrice: 2338.88, image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'et2', name: "Midnight Garden Floral Embroidered T-Shirt", price: 1999.20, oldPrice: 2338.88, image: "https://images.unsplash.com/photo-1574015974293-817f0efebb1b?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'et6', name: "Nike Sign Hand Embroidered T-shirt", price: 2072.00, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'et7', name: "Sunflower Hand Embroidery Oversized T-Shirt", price: 2576.00, image: "https://images.unsplash.com/photo-1467043237213-65f2da53396f?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'et8', name: "Blue Orchid Embroidered Cotton Tee", price: 1650.00, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'et9', name: "Minimalist Leaf Hand Stitched T-Shirt", price: 1450.00, image: "https://images.unsplash.com/photo-1582966298431-99c6a1e8d09e?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'et10', name: "Cosmic Star Embroidered Oversized Tee", price: 1800.00, image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'et11', name: "Peony Pink Hand Embroidered T-Shirt", price: 1750.00, image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  'sweatshirts': [
    { id: 'esw1', name: "Red Heart Hand Embroidery Loose Fit Sweatshirt", price: 1999.20, oldPrice: 2338.88, image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esw2', name: "Owl Hand-Embroidered Loose Fit Sweatshirt Unisex", price: 2073.12, oldPrice: 3463.88, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esw5', name: "Table Linen Chronicle Embroidered Sweater", price: 3998.40, image: "https://images.unsplash.com/photo-1574015974293-817f0efebb1b?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esw6', name: "Cherry Vine Sweater - Hand Embroidered Floral Cotton", price: 3998.40, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esw7', name: "Mountain Peak Embroidered Sweatshirt", price: 3250.00, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esw8', name: "Abstract Line Art Hand Stitched Hoodie", price: 3600.00, image: "https://images.unsplash.com/photo-1576188973526-0e5d742255ce?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esw9', name: "Golden Wheat Embroidered Pullover", price: 2950.00, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esw10', name: "Cozy Cloud Embroidered Sweatshirt", price: 3100.00, image: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  'customized': [
    { id: 'cp1', name: "Name Initials Customise Hand Embroidery T-Shirt (UNISEX)", price: 1288.00, oldPrice: 1792.00, image: "https://images.unsplash.com/photo-1582966298431-99c6a1e8d09e?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'cp2', name: "Custom Name Hand Embroidery Sweatshirt (Unisex)", price: 1999.20, oldPrice: 2338.88, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'cp3', name: "Custom Name Hand Embroidered Oversized T-Shirt (Unisex)", price: 1489.60, oldPrice: 2338.88, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'cp4', name: "Personalized Date Embroidered Hoodie", price: 2450.00, oldPrice: 2900.00, image: "https://images.unsplash.com/photo-1576188973526-0e5d742255ce?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'cp5', name: "Custom Quote Hand Stitched T-Shirt", price: 1650.00, oldPrice: 1950.00, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'cp6', name: "Monogrammed Hand Embroidered Polo", price: 2100.00, oldPrice: 2600.00, image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  'caps': [
    { id: 'ec1', name: "Hand Embroidery Caps | Unique Artisan Designs", price: 999.04, oldPrice: 1464.32, image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'ec2', name: "Hand Embroidery Caps | Desaturated Floral", price: 1198.40, oldPrice: 1678.88, image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'ec4', name: "Custom Initials Hand-Embroidered Denim Caps (Unisex)", price: 999.04, oldPrice: 1464.32, image: "https://images.unsplash.com/photo-1523380744952-b7e00e6e2ffa?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'ec5', name: "Floral Wreath Embroidered Baseball Cap", price: 850.00, oldPrice: 1100.00, image: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'ec6', name: "Starry Night Hand Stitched Cap", price: 950.00, oldPrice: 1250.00, image: "https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'ec7', name: "Classic Logo Embroidered Vintage Cap", price: 799.00, oldPrice: 999.00, image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  'socks': [
    { id: 'esoc1', name: "Sunflower Embroidered Socks - Soft Cotton Floral Stitch", price: 498.40, oldPrice: 583.52, image: "https://images.unsplash.com/photo-1582966298431-99c6a1e8d09e?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esoc2', name: "Rose Embroidered Socks - Elegant Floral Stitch", price: 498.40, oldPrice: 783.52, image: "https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esoc4', name: "Red Heart Hand Embroidery Socks", price: 398.72, oldPrice: 583.52, image: "https://images.unsplash.com/photo-1571945153237-4929e783ee4a?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esoc5', name: "Daisy Chain Embroidered Cotton Socks", price: 450.00, oldPrice: 550.00, image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esoc6', name: "Lavender Sprig Hand Stitched Socks", price: 420.00, oldPrice: 520.00, image: "https://images.unsplash.com/photo-1590615365490-691f0d04445f?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esoc7', name: "Tiny Cactus Embroidered Ankle Socks", price: 380.00, oldPrice: 480.00, image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=800&h=1000&auto=format&fit=crop" }
  ]
};

const SectionTitle = ({ title }: { title: string }) => (
  <h2 className="text-[20px] md:text-[28px] font-normal text-gray-800 mb-8 md:mb-12 text-center tracking-tight uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>{title}</h2>
);

const HomeProductCard: React.FC<{ p: any; onProductClick: (product: any) => void; onAddToCart: (product: any) => void }> = ({ p, onProductClick, onAddToCart }) => {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(p);
  };

  return (
    <div className="flex-none w-[calc(75%-12px)] sm:w-[calc(50%-12px)] md:w-[calc(25%-24px)] flex flex-col group cursor-pointer snap-start bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden" onClick={() => onProductClick(p)}>
      <div className="aspect-[3.5/4.5] overflow-hidden bg-white relative">
        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 ease-out" />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"></div>
      </div>
      <div className="p-3 md:p-6 text-center flex-1 flex flex-col items-center bg-[#f7f8ff]">
        <h3 className="text-[13px] md:text-[18px] text-[#2d3748] font-normal mb-2 md:mb-4 leading-tight text-center w-full min-h-[32px] md:min-h-[54px] px-1 uppercase tracking-tight line-clamp-2">
          {p.name}
        </h3>
        <div className="flex flex-col md:flex-row justify-center items-center gap-1 md:gap-3 mb-3 md:mb-5 mt-auto">
          <span className="text-[15px] md:text-[20px] font-medium text-[#ff0000]">Rs. {p.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          {p.oldPrice && <span className="text-gray-400 line-through text-[11px] md:text-[16px] font-normal">Rs. {p.oldPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>}
        </div>
        <div className="pt-2 md:pt-4 border-t border-gray-100 w-full mt-auto">
           <p className="text-[9px] md:text-[14px] text-gray-400 italic font-light tracking-widest uppercase">Vee Threads</p>
        </div>
      </div>
    </div>
  );
};

const ViewAllButton = ({ onClick }: { onClick: () => void }) => (
  <div className="flex justify-center mt-8 md:mt-12 px-4">
    <button 
      onClick={onClick}
      className="w-full sm:w-auto bg-[#ff0000] text-white text-[11px] md:text-[13px] font-bold uppercase tracking-[0.15em] px-10 md:px-16 py-3.5 md:py-4 rounded-[4px] shadow-lg hover:bg-red-700 active:scale-[0.98] transition-all duration-300"
    >
      VIEW ALL
    </button>
  </div>
);

const HomeSection = ({ title, products, onProductClick, onAddToCart, viewAllClick }: any) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 md:py-24 px-2 md:px-8 max-w-[1760px] mx-auto border-b border-gray-50 bg-white group relative">
      <SectionTitle title={title} />
      <div className="relative">
        <button onClick={() => scroll('left')} className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/90 shadow-xl rounded-full hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-gray-100 hover:scale-110 -left-6"><svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
        <button onClick={() => scroll('right')} className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/90 shadow-xl rounded-full hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-gray-100 hover:scale-110 -right-6"><svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
        <div ref={scrollRef} className="flex gap-4 md:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-6 md:pb-10 px-2">
          {products && products.map((p: any, i: number) => (
            <HomeProductCard key={i} p={p} onProductClick={onProductClick} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
      <ViewAllButton onClick={viewAllClick} />
    </section>
  );
};

const WhatsAppButton = () => (
  <a href="https://wa.me/9528583327" target="_blank" rel="noopener noreferrer" className="fixed bottom-20 right-4 md:bottom-24 md:right-6 z-[999] hover:scale-110 active:scale-90 transition-all duration-300">
    <div className="bg-[#25D366] p-3 md:p-4 rounded-full shadow-2xl">
      <svg className="w-7 h-7 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
    </div>
  </a>
);

const App: React.FC = () => {
  const [view, setView] = useState('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view');
    if (viewParam) {
      setView(viewParam);
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  const handleNavigate = (v: string) => setView(v);

  const addToCart = (product: any, navigate: boolean = true) => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.id === product.id);
      let newItems;
      if (existingIndex > -1) {
        const existingItem = prev[existingIndex];
        const updatedItem = { ...existingItem, quantity: existingItem.quantity + (product.quantity || 1) };
        newItems = [updatedItem, ...prev.filter((_, i) => i !== existingIndex)];
      } else {
        const newItem = {
          id: product.id,
          name: product.name,
          price: product.price,
          oldPrice: product.oldPrice || product.price * 1.5,
          image: product.image,
          quantity: product.quantity || 1,
          options: "Standard"
        };
        newItems = [newItem, ...prev];
      }
      return newItems;
    });
    if (navigate) setView('cart');
  };

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setView('product-detail');
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const renderContent = () => {
    if (view === 'sign-in') {
      return <SignIn onBack={() => setView('home')} onNavigate={setView} />;
    }

    if (view === 'checkout') {
      return <Checkout subtotal={subtotal} cartItems={cartItems} onBack={() => setView('cart')} onNavigate={setView} />;
    }

    const commonClass = "animate-fade-in bg-white min-h-screen";
    switch (view) {
      case 'home':
        return (
          <div className={commonClass}>
            <ArtisanSection />
            <HomeSection title="Botanical Collection" products={HOMEPAGE_SECTIONS['botanical']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('botanical-aw26')} />
            <HomeSection title="New Arrivals" products={HOMEPAGE_SECTIONS['new-arrivals']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('new-arrivals')} />
            <HomeSection title="Embroidered Shirts" products={HOMEPAGE_SECTIONS['shirts']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('embroidered-shirts')} />
            <HomeSection title="Embroidery T-Shirts" products={HOMEPAGE_SECTIONS['t-shirts']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('embroidery-t-shirts')} />
            <HomeSection title="Embroidery Sweatshirts" products={HOMEPAGE_SECTIONS['sweatshirts']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('embroidery-sweatshirts')} />
            <HomeSection title="Customized Products" products={HOMEPAGE_SECTIONS['customized']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('customized-products')} />
            <HomeSection title="Embroidery Caps" products={HOMEPAGE_SECTIONS['caps']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('embroidery-caps')} />
            <HomeSection title="Embroidery Socks" products={HOMEPAGE_SECTIONS['socks']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('embroidery-socks')} />
          </div>
        );
      case 'cart':
        return <Cart items={cartItems} onUpdateQuantity={handleUpdateQuantity} onRemove={handleRemoveItem} onContinueBrowsing={() => setView('home')} onCheckout={() => setView('checkout')} />;
      case 'botanical-aw26': return <BotanicalCollection onProductClick={handleProductClick} onAddToCart={addToCart} />;
      case 'new-arrivals': return <NewArrivalsCollection onProductClick={handleProductClick} onAddToCart={addToCart} />;
      case 'embroidered-shirts': return <EmbroideredShirtsCollection onProductClick={handleProductClick} onAddToCart={addToCart} />;
      case 'embroidery-t-shirts': return <EmbroideredTShirtsCollection onProductClick={handleProductClick} onAddToCart={addToCart} />;
      case 'embroidery-sweatshirts': return <EmbroideredSweatshirtsCollection onProductClick={handleProductClick} onAddToCart={addToCart} />;
      case 'customized-products': return <CustomizedProductsCollection onProductClick={handleProductClick} onAddToCart={addToCart} />;
      case 'embroidery-caps': return <EmbroideryCapsCollection onProductClick={handleProductClick} onAddToCart={addToCart} />;
      case 'embroidery-socks': return <EmbroiderySocksCollection onProductClick={handleProductClick} onAddToCart={addToCart} />;
      case 'product-detail': return <ProductDetail product={selectedProduct} onBack={() => setView('home')} onAddToCart={addToCart} cartItems={cartItems} onNavigate={setView} />;
      default: return <div className={commonClass}><ArtisanSection /></div>;
    }
  };

  const showFrame = view !== 'sign-in' && view !== 'checkout';

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif]">
      {showFrame && (
        <>
          <Header onNavigate={handleNavigate} currentView={view} cartCount={cartCount} subtotal={subtotal} />
        </>
      )}
      <main className="min-h-[80vh]">
        {renderContent()}
      </main>
      {showFrame && (
        <>
          {view !== 'product-detail' && (
            <>
              <CompleteLookSection onAddToCart={addToCart} cartItems={cartItems} onNavigate={handleNavigate} />
              <IGSection />
              <TrustSection />
            </>
          )}
          <Footer />
          <WhatsAppButton />
          <ShopifyRaiseBar />
        </>
      )}
    </div>
  );
};

export default App;
