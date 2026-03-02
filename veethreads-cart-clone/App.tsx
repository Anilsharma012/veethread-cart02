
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
import RefundPolicy from './components/RefundPolicy';
import ContactInformation from './components/ContactInformation';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import News from './components/News';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
  quantity: number;
  options: string;
}

const HOMEPAGE_SECTIONS: Record<string, any[]> = {
  'new-arrivals': [
    { id: 'na1', name: "Hand Embroidered Floral Black Cotton T-Shirt", price: 1699.04, oldPrice: 1902.88, image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'na2', name: "Gulab Petal Hand-Embroidered T-Shirt", price: 1699.04, oldPrice: 2238.88, image: "https://images.unsplash.com/photo-1576566582149-4347729df18a?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'na3', name: "Shashiko Spatters Embroidered T-Shirt", price: 1699.04, oldPrice: 2238.88, image: "https://images.unsplash.com/photo-1503341455253-b2e72fbb0dbb?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'na4', name: "Diamond Garden Hand Embroidered T-Shirt", price: 1999.20, oldPrice: 2238.88, image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  'botanical-aw26': [
    { id: 'bc1', name: "Temple Vine Hand Embroidered Sweatshirt", price: 3998.40, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'bc2', name: "Village Morning Hand-Embroidered & Hand-Painted Sweatshirt", price: 16798.88, image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'bc3', name: "Whispers Of Spring Hand-Embroidered Sweatshirt", price: 4998.56, image: "https://images.unsplash.com/photo-1489980557514-251d61e3eeb6?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'bc4', name: "Botanical Orbit Hand Embroidered Sweatshirt", price: 4998.56, image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  'gothic-descent': [
    { id: 'gd1', name: "Veethreads Floral Hand Embroidered T-Shirt", price: 2999.36, image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'gd2', name: "Cross Hand-Embroidered Black Oversized T-Shirt", price: 1999.20, oldPrice: 2238.88, image: "https://images.unsplash.com/photo-1503341503653-bb4ad3512920?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'gd3', name: "Shadow Crown Hand-Embroidered Black Oversized T-Shirt", price: 2999.36, image: "https://images.unsplash.com/photo-1554568218-40822e33c514?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'gd4', name: "Hand Embroidered Eagle T-Shirt - Black Oversized Tee", price: 4998.56, image: "https://images.unsplash.com/photo-1534126416832-a88fdf2911c2?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  'shirts': [
    { id: 'es1', name: "Shisha Chakra Mirror Work Shirt - Hand Embroidered Ethnic Fusion Wear", price: 2238.88, oldPrice: 2463.88, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'es2', name: "Kala X Shirt | Unisex Cross-Stitch Embroidered Cotton Shirt", price: 2576.00, image: "https://images.unsplash.com/photo-1489980557514-251d61e3eeb6?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'es3', name: "Phool Mirror Work Shirt - Hand Embroidered Shisha Cotton Shirt", price: 2484.00, image: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'es4', name: "Shada Mirror Work Shirt - Hand Embroidered Cotton Shirt", price: 2073.12, oldPrice: 2463.88, image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  'best-sellers': [
    { id: 'cp1', name: "Name Initials Customise Hand Embroidery T-Shirt (UNISEX)", price: 1288.00, oldPrice: 1792.00, image: "https://images.unsplash.com/photo-1582966298431-99c6a1e8d09e?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'cp2', name: "Custom Name Hand Embroidery Sweatshirt (Unisex)", price: 1999.20, oldPrice: 2338.88, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'cp3', name: "Custom Name Hand Embroidered Oversized T-Shirt (Unisex)", price: 1489.60, oldPrice: 2338.88, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'cp4', name: "Custom Name & Little Hearts Embroidered Oversized T-Shirt", price: 1498.56, oldPrice: 3338.88, image: "https://images.unsplash.com/photo-1576188973526-0e5d742255ce?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  'socks': [
    { id: 'esoc1', name: "Sunflower Embroidered Socks", price: 498.40, image: "https://images.unsplash.com/photo-1582966298431-99c6a1e8d09e?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esoc2', name: "Sunflower & Lavender Bouquet Embroidered Socks", price: 598.08, image: "https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esoc3', name: "Rose Embroidered Socks", price: 498.40, image: "https://images.unsplash.com/photo-1571945153237-4929e783ee4a?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'esoc4', name: "Red Heart Hand Embroidery Socks", price: 398.72, image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  'caps': [
    { id: 'ec1', name: "Hand Embroidery Caps | Unique Artisan Designs", price: 999.04, oldPrice: 1464.32, image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'ec2', name: "Custom Initials Hand-Embroidered Denim Caps (Unisex)", price: 999.04, oldPrice: 1464.32, image: "https://images.unsplash.com/photo-1523380744952-b7e00e6e2ffa?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'ec3', name: "Sunflower Hand Embroidered Baseball Cap", price: 1198.40, image: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'ec4', name: "Hand Embroidery Caps | Desaturated Floral", price: 1198.40, oldPrice: 1678.88, image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?q=80&w=800&h=1000&auto=format&fit=crop" }
  ],
  'floral-delight': [
    { id: 'fd1', name: "Water Melon Hand-Embroidered Oversized T-Shirt", price: 1545.60, oldPrice: 2003.88, image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'fd2', name: "Sunflower Hand Embroidery Oversized T-Shirt (Unisex)", price: 1234.24, image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'fd3', name: "Minimalistic Sunflower Hand Embroidered T-shirt (Unisex)", price: 1588.88, image: "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=800&h=1000&auto=format&fit=crop" },
    { id: 'fd4', name: "Petal Poise Hand-Embroidered Floral T-Shirt For Women", price: 1678.88, image: "https://images.unsplash.com/photo-1576566582149-4347729df18a?q=80&w=800&h=1000&auto=format&fit=crop" }
  ]
};

const SectionTitle = ({ title }: { title: string }) => (
  <h2 className="text-[24px] md:text-[32px] font-normal text-gray-800 mb-8 md:mb-12 text-center tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>{title}</h2>
);

const HomeProductCard: React.FC<{ p: any; onProductClick: (product: any) => void; onAddToCart: (product: any) => void }> = ({ p, onProductClick, onAddToCart }) => {
  return (
    <div className="flex-none w-[calc(85%-12px)] sm:w-[calc(48%-12px)] lg:w-[calc(24%-20px)] flex flex-col group cursor-pointer snap-start bg-white overflow-hidden" onClick={() => onProductClick(p)}>
      <div className="aspect-[4/5] overflow-hidden bg-[#fbfbff] mb-6 relative">
        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000 ease-out" />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      <div className="text-center px-4 flex flex-col items-center">
        <h3 className="text-[15px] md:text-[18px] text-[#1a1a1a] font-medium mb-3 leading-snug min-h-[50px] flex items-center justify-center">
          {p.name}
        </h3>
        <p className="text-[14px] md:text-[17px] font-medium text-[#444] mb-6">
          Rs. {p.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </p>
        <div className="pt-4 border-t border-gray-100 w-full mt-auto">
          <p className="text-[12px] text-gray-400 italic font-medium tracking-wide">Vee Threads</p>
        </div>
      </div>
    </div>
  );
};

const ViewAllButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <div className="flex justify-center mt-12 md:mt-16 px-4">
    <button
      onClick={onClick}
      className="bg-[#ff0000] text-white text-[13px] md:text-[15px] font-medium px-12 md:px-14 py-3.5 md:py-4 rounded-[4px] shadow-lg hover:shadow-red-200/80 active:scale-[0.98] transition-all duration-300"
    >
      View all
    </button>
  </div>
);

const HomeSection = ({ title, products, onProductClick, onAddToCart, viewAllClick, bgColor = "bg-white" }: any) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.9;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const onScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const progress = scrollLeft / (scrollWidth - clientWidth);
      setScrollProgress(progress || 0);
    }
  };

  const dotCount = Math.min(products.length, 12);
  const activeIndex = Math.round(scrollProgress * (dotCount - 1));

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const { scrollWidth, clientWidth } = scrollRef.current;
      const maxScroll = scrollWidth - clientWidth;
      const scrollTo = (index / (dotCount - 1)) * maxScroll;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className={`py-16 md:py-24 px-4 md:px-12 max-w-[1800px] mx-auto group relative ${bgColor}`}>
      <SectionTitle title={title} />
      <div className="relative">
        <button onClick={() => scroll('left')} className="absolute left-[-15px] top-[40%] -translate-y-1/2 z-20 w-11 h-11 bg-white shadow-xl rounded-full hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-gray-100 hover:scale-110 focus:outline-none"><svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
        <button onClick={() => scroll('right')} className="absolute right-[-15px] top-[40%] -translate-y-1/2 z-20 w-11 h-11 bg-white shadow-xl rounded-full hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-gray-100 hover:scale-110 focus:outline-none"><svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>

        <div
          ref={scrollRef}
          onScroll={onScroll}
          className="flex gap-4 md:gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-8 px-2"
        >
          {products && products.map((p: any, i: number) => (
            <HomeProductCard key={i} p={p} onProductClick={onProductClick} onAddToCart={onAddToCart} />
          ))}
        </div>

        {/* Clickable Pagination Dots */}
        <div className="flex justify-center gap-2.5 mt-4">
          {[...Array(dotCount)].map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              className={`w-2 h-2 rounded-full border transition-all duration-300 focus:outline-none ${activeIndex === i ? 'bg-[#333] border-[#333] w-3 scale-110' : 'bg-transparent border-gray-300 hover:border-gray-500'}`}
            />
          ))}
        </div>
      </div>
      <ViewAllButton onClick={viewAllClick} />
    </section>
  );
};

const BannerSection = () => (
  <section className="relative w-full py-24 md:py-48 flex flex-col items-center justify-center text-center px-6 overflow-hidden">
    <div className="absolute inset-0 bg-white"></div>
    <div className="relative z-10 max-w-4xl">
      <div className="mb-12">
        <img src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=200&h=200&auto=format&fit=crop" className="w-24 h-24 mx-auto opacity-20" alt="logo" />
      </div>
      <h2 className="text-[32px] md:text-[56px] font-bold text-[#222] tracking-widest mb-16 uppercase">SAVE EARTH WEAR HANDMADE</h2>
      <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-16">
        <div className="absolute inset-0 border-[1px] border-[#222] rounded-full flex flex-col items-center justify-center">
          <div className="text-[12px] md:text-[14px] font-medium tracking-widest uppercase mb-2">Slow Fashion</div>
          <div className="w-12 h-[1px] bg-[#222] mb-4"></div>
          <svg className="w-12 h-12 text-[#222]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 4L4 12V20H20V12L12 4Z" />
            <path d="M12 4V20" />
          </svg>
        </div>
      </div>
      <button className="border-[1.5px] border-[#222] px-10 py-3 text-[14px] font-medium tracking-widest uppercase rounded-full hover:bg-[#222] hover:text-white transition-all duration-500">Shop Now</button>
      <p className="mt-12 text-[14px] text-gray-500 tracking-widest font-medium">www.veethreads.com</p>
    </div>
  </section>
);

const MadeToOrderSection = () => (
  <section className="py-20 px-4 md:px-8 max-w-[1760px] mx-auto text-center">
    <SectionTitle title="MADE TO ORDER" />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <img src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&h=600&auto=format&fit=crop" className="w-full aspect-square object-cover" alt="Custom A" />
      <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=600&h=600&auto=format&fit=crop" className="w-full aspect-square object-cover" alt="Custom AMAN" />
      <img src="https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&h=600&auto=format&fit=crop" className="w-full aspect-square object-cover" alt="Custom JAY" />
      <img src="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=600&h=600&auto=format&fit=crop" className="w-full aspect-square object-cover" alt="Custom JAYA" />
    </div>
  </section>
);

const ReviewHighlight = () => (
  <section className="py-24 bg-[#fdfbff] flex flex-col items-center justify-center px-6">
    <div className="max-w-[400px] w-full bg-[#f7f8ff] p-8 rounded-3xl shadow-sm">
      <div className="bg-[#608b7b] text-white p-4 rounded-2xl mb-4 relative ml-auto w-[85%]">
        <div className="text-[12px] opacity-70 mb-1">+91 86386 91635 ~Goura...</div>
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
          <span className="text-[14px]">Good quality thanks</span>
        </div>
        <div className="text-[10px] text-right mt-1 opacity-70">1:21 PM</div>
      </div>
      <div className="bg-[#608b7b] text-white p-4 rounded-2xl mb-2 relative w-[85%]">
        <div className="text-[14px]">thank you sir</div>
        <div className="text-[10px] text-right mt-1 opacity-70">3:10 PM ✓✓</div>
      </div>
    </div>
  </section>
);

const WhatsAppButton = () => (
  <a href="https://wa.me/9528583327" target="_blank" rel="noopener noreferrer" className="fixed bottom-20 right-4 md:bottom-24 md:right-6 z-[999] hover:scale-110 active:scale-90 transition-all duration-300">
    <div className="bg-[#25D366] p-3 md:p-4 rounded-full shadow-2xl">
      <svg className="w-7 h-7 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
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
            <HomeSection title="New Arrivals" products={HOMEPAGE_SECTIONS['new-arrivals']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('new-arrivals')} />
            <HomeSection title="Botanical AW26 Collection" products={HOMEPAGE_SECTIONS['botanical-aw26']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('botanical-aw26')} bgColor="bg-[#fdfbff]" />
            <HomeSection title="Gothic Descent" products={HOMEPAGE_SECTIONS['gothic-descent']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('gothic-descent')} />
            <HomeSection title="Embroidered Shirts" products={HOMEPAGE_SECTIONS['shirts']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('embroidered-shirts')} bgColor="bg-[#fdfbff]" />
            <BannerSection />
            <MadeToOrderSection />
            <HomeSection title="Best Sellers" products={HOMEPAGE_SECTIONS['best-sellers']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('best-sellers')} bgColor="bg-[#fdfbff]" />
            <HomeSection title="Embroidery Socks" products={HOMEPAGE_SECTIONS['socks']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('embroidery-socks')} />
            <HomeSection title="Embroidery Caps" products={HOMEPAGE_SECTIONS['caps']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('embroidery-caps')} bgColor="bg-[#fdfbff]" />
            <HomeSection title="Floral Delight" products={HOMEPAGE_SECTIONS['floral-delight']} onProductClick={handleProductClick} onAddToCart={addToCart} viewAllClick={() => setView('floral-delight')} />
            <ReviewHighlight />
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
      case 'refund-policy': return <RefundPolicy onNavigate={setView} />;
      case 'contact-info': return <ContactInformation onNavigate={setView} />;
      case 'privacy-policy': return <PrivacyPolicy onNavigate={setView} />;
      case 'terms-of-service': return <TermsOfService onNavigate={setView} />;
      case 'news': return <News onNavigate={setView} />;
      default: return <div className={commonClass}><ArtisanSection /></div>;
    }
  };

  const showFrame = view !== 'sign-in' && view !== 'checkout';

  return (
    <div className="min-h-screen bg-white font-['Montserrat',sans-serif]">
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
          <Footer onNavigate={handleNavigate} />
          <WhatsAppButton />
          <ShopifyRaiseBar />
        </>
      )}
    </div>
  );
};

export default App;
