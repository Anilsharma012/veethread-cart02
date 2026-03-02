
import React, { useState, useEffect } from 'react';
import FrequentlyBoughtTogether from './FrequentlyBoughtTogether';
import ReviewSection from './ReviewSection';
import CompleteLookSection from './CompleteLookSection';
import IGSection from './IGSection';
import ArtisanSection from './ArtisanSection';
import TrustSection from './TrustSection';
import ProductDetailedDescription from './ProductDetailedDescription';

interface ProductData {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
}

interface Props {
  onBack: () => void;
  onAddToCart?: (product: any, navigate?: boolean) => void;
  product?: ProductData;
  cartItems?: any[];
  onNavigate?: (view: string) => void;
}

const AddOnItem: React.FC<{ image: string; name: string; price: number; oldPrice: number; hasVariant?: boolean; onAdd: () => void; }> = ({ image, name, price, oldPrice, hasVariant, onAdd }) => (
  <div className="bg-white border border-gray-100 rounded-[8px] p-4 flex items-center gap-4 mb-4 shadow-sm">
    <div className="w-20 h-20 rounded-[8px] overflow-hidden flex-shrink-0 bg-gray-50 border border-gray-100">
      <img src={image} alt={name} className="w-full h-full object-cover" />
    </div>
    <div className="flex-1 min-w-0">
      <h4 className="text-[14px] font-semibold text-black truncate mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>{name}</h4>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[15px] font-bold text-[#ff0000]">Rs. {price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        <span className="text-[13px] text-gray-500 line-through">Rs. {oldPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
      </div>
      {hasVariant && (
        <div className="relative max-w-[120px]">
          <select className="w-full bg-[#fdfbff] border border-gray-200 rounded-[6px] py-1.5 px-3 text-[13px] text-gray-600 outline-none appearance-none cursor-pointer pr-8" style={{ backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7' /%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.6rem center', backgroundSize: '0.9em' }}>
            <option>A</option><option>B</option><option>C</option>
          </select>
        </div>
      )}
    </div>
    <button onClick={onAdd} className="bg-[#ff0000] text-white px-7 py-2.5 rounded-[6px] text-[15px] font-bold transition-all active:scale-95 whitespace-nowrap shadow-sm hover:bg-red-700">Add</button>
  </div>
);

const AccordionItem: React.FC<{ title: string; icon: React.ReactNode; isOpen: boolean; onClick: () => void; children: React.ReactNode }> = ({ title, icon, isOpen, onClick, children }) => (
  <div className="border-b border-gray-100">
    <button onClick={onClick} className="w-full flex items-center justify-between py-6 text-left group transition-all">
      <div className="flex items-center gap-6">
        <span className="text-gray-800 scale-110">{icon}</span>
        <span className="text-[17px] md:text-[19px] font-semibold text-[#1a1a1a] tracking-tight">{title}</span>
      </div>
      <svg className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" /></svg>
    </button>
    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] pb-6 opacity-100' : 'max-h-0 opacity-0'}`}><div className="text-[#333] font-medium text-[15px] md:text-[17px] leading-relaxed pl-16 pr-4">{children}</div></div>
  </div>
);

const ProductDetail: React.FC<Props> = ({ onBack, onAddToCart, product, cartItems, onNavigate }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('XS');
  const [selectedColor, setSelectedColor] = useState('Black');
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [product]);

  const handleAddToCart = () => {
    if (onAddToCart && product) {
      onAddToCart({ ...product, quantity, size: selectedSize, color: selectedColor });
    }
  };

  const toggleAccordion = (id: string) => { setOpenAccordion(openAccordion === id ? null : id); };

  return (
    <div className="bg-white font-['Inter',sans-serif] animate-fade-in text-[#222] pb-32">
      <div className="max-w-[1760px] mx-auto pt-4 md:pt-6 px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-24">
          <div className="flex-1">
            <div className="w-full bg-[#fdfbff] lg:sticky lg:top-32 rounded-[12px] border border-gray-100 mb-6 p-2 md:p-3">
              <div className="relative w-full overflow-hidden rounded-[8px] mb-3 md:mb-4">
                <img src={product?.image} alt={product?.name} className="w-full h-auto object-cover min-h-[300px] md:min-h-[500px]" />
                <button className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-white shadow-xl rounded-md flex items-center justify-center border border-gray-100"><svg className="w-4 h-4 md:w-5 md:h-5 text-gray-800" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
              </div>
              <div className="grid grid-cols-5 gap-2 md:gap-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className={`aspect-square bg-white rounded-[6px] md:rounded-[8px] overflow-hidden border ${i === 0 ? 'border-gray-800' : 'border-gray-100'} cursor-pointer hover:border-gray-400 transition-all shadow-sm`}><img src={product?.image} alt="thumbnail" className="w-full h-full object-cover" /></div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:w-[600px]">
            <div className="lg:sticky lg:top-32 self-start space-y-6 md:space-y-8">
              <div>
                <h1 className="text-[28px] md:text-[52px] font-medium leading-tight text-[#111] mb-4 md:mb-6 tracking-tight">{product?.name}</h1>
                <div className="flex items-baseline gap-4 mb-4"><span className="text-[24px] md:text-[40px] font-bold text-[#ff0000]">Rs. {product?.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span></div>
                <p className="text-[#ff0000] text-[13px] md:text-[17px] font-bold uppercase tracking-[0.05em] mb-6 md:mb-8">HURRY UP ONLY ! <span className="underline underline-offset-4 decoration-2">3</span> LEFT!</p>
              </div>

              <div className="grid grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[12px] md:text-[14px] font-normal text-gray-500 block uppercase tracking-wide">Size: <span className="font-bold text-black">{selectedSize}</span></label>
                  <div className="relative"><select value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)} className="w-full bg-[#fdfbff] border border-gray-200 rounded-[8px] py-3 md:py-4 px-4 md:px-5 text-[14px] md:text-[15px] text-gray-800 outline-none appearance-none cursor-pointer shadow-sm focus:border-gray-400" style={{ backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7' /%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1em' }}><option>XS</option><option>S</option><option>M</option><option>L</option><option>XL</option></select></div>
                </div>
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[12px] md:text-[14px] font-normal text-gray-500 block uppercase tracking-wide">Color: <span className="font-bold text-black">{selectedColor}</span></label>
                  <div className="relative"><select value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)} className="w-full bg-[#fdfbff] border border-gray-200 rounded-[8px] py-3 md:py-4 px-4 md:px-5 text-[14px] md:text-[15px] text-gray-800 outline-none appearance-none cursor-pointer shadow-sm focus:border-gray-400" style={{ backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7' /%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1em' }}><option>Black</option><option>White</option><option>Navy</option><option>Forest Green</option></select></div>
                </div>
              </div>

              <div className="space-y-2 md:space-y-3">
                <label className="text-[12px] md:text-[14px] font-normal text-gray-400 block uppercase tracking-wide">Quantity</label>
                <div className="flex items-center bg-white border border-gray-100 rounded-[8px] w-full h-[56px] md:h-[64px] overflow-hidden shadow-sm">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-16 md:w-24 h-full flex items-center justify-center text-gray-300 hover:text-black transition-colors text-xl md:text-2xl font-light"><svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M20 12H4" strokeLinecap="round" /></svg></button>
                  <div className="w-[1px] h-6 md:h-8 bg-gray-100"></div><span className="flex-1 text-center text-[18px] md:text-[20px] font-normal text-gray-800">{quantity}</span><div className="w-[1px] h-6 md:h-8 bg-gray-100"></div>
                  <button onClick={() => setQuantity(quantity + 1)} className="w-16 md:w-24 h-full flex items-center justify-center text-gray-300 hover:text-black transition-colors text-xl md:text-2xl font-light"><svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" /></svg></button>
                </div>
              </div>

              <div className="pt-4 md:pt-6"><h3 className="text-[20px] md:text-[24px] font-bold text-[#111] mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Pair it with</h3><p className="text-[15px] md:text-[17px] text-[#222] font-medium mb-1">Get 5% off on add-ons.</p><p className="text-[13px] md:text-[15px] text-gray-400 mb-6 md:mb-8">(Discount will apply at checkout)</p><div className="space-y-3 md:space-y-4">
                <AddOnItem image="https://images.unsplash.com/photo-1523380744952-b7e00e6e2ffa?q=80&w=200&h=200&auto=format&fit=crop" name="Custom Initials Hand-Embroidered Denim..." price={949.09} oldPrice={999.04} hasVariant onAdd={handleAddToCart} />
                <AddOnItem image="https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?q=80&w=200&h=200&auto=format&fit=crop" name="Rose Embroidered Socks – Elegant Floral..." price={473.48} oldPrice={498.40} onAdd={handleAddToCart} />
                <AddOnItem image="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=200&h=200&auto=format&fit=crop" name="Hand Embroidery Caps | Unique Artisan..." price={949.09} oldPrice={999.04} hasVariant onAdd={handleAddToCart} />
              </div></div>

              <div className="pt-4 md:pt-6 pb-8"><button onClick={handleAddToCart} className="w-full bg-[#ff0000] text-white py-5 md:py-7 rounded-[8px] font-normal text-[20px] md:text-[30px] flex items-center justify-center gap-3 md:gap-4 hover:bg-red-700 transition-all active:scale-[0.98] shadow-2xl shadow-red-500/20"><svg className="w-6 h-6 md:w-8 md:h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>Add to Cart</button>
                <div className="text-center pt-8 md:pt-10"><p className="text-[16px] md:text-[20px] text-gray-700 font-normal mb-8 md:mb-10 uppercase tracking-[0.05em]">Trusted Partners</p><div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-6 md:gap-x-12">
                  <img src="https://img.icons8.com/color/96/mastercard.png" className="h-10 md:h-14" alt="Mastercard" /><img src="https://img.icons8.com/color/96/visa.png" className="h-8 md:h-12" alt="Visa" /><img src="https://img.icons8.com/color/96/google-pay.png" className="h-9 md:h-13" alt="GPay" /><img src="https://img.icons8.com/color/96/rupay.png" className="h-6 md:h-10" alt="RuPay" /><img src="https://img.icons8.com/color/96/phone-pe.png" className="h-8 md:h-12" alt="PhonePe" />
                  <div className="px-2 border border-gray-100 rounded-[4px] py-1 flex items-center justify-center"><img src="https://img.icons8.com/color/96/hdfc-bank.png" className="h-4 md:h-7" alt="HDFC Bank" /></div>
                </div></div>
              </div>
            </div>
          </div>
        </div>

        <ProductDetailedDescription productName={product?.name} />

        <div className="max-w-[1000px] mx-auto mt-20 md:mt-28 mb-32 border-t border-gray-100">
          <AccordionItem id="desc" title="Product description" isOpen={openAccordion === 'desc'} onClick={() => toggleAccordion('desc')} icon={<svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>}><p>Our premium hand-embroidered collection is inspired by vintage designs. Each piece features meticulously crafted motifs on high-quality 220 GSM cotton.</p></AccordionItem>
          <AccordionItem id="ship" title="Shipping" isOpen={openAccordion === 'ship'} onClick={() => toggleAccordion('ship')} icon={<svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.091-1.123l-.375-6.09a1.125 1.125 0 00-1.091-1.122h-1.125V15h-1.5V9.75M16.5 13.5H12" /></svg>}><p>Standard delivery within India takes 5-7 business days. For international orders, shipping times vary by location.</p></AccordionItem>
          <AccordionItem id="care" title="Care Guide" isOpen={openAccordion === 'care'} onClick={() => toggleAccordion('care')} icon={<svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582" /></svg>}><p>To preserve the delicate hand embroidery, we recommend gentle hand washing in cold water with mild detergent. Avoid wringing or scrubbing the embroidered areas. Dry flat in the shade to prevent fading.</p></AccordionItem>
          <AccordionItem id="returns" title="Returns" isOpen={openAccordion === 'returns'} onClick={() => toggleAccordion('returns')} icon={<svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M11 6l2-2 2 2" /></svg>}><p>We accept returns within 7 days of delivery for standard items in their original condition. Customized products are generally non-returnable unless there is a manufacturing defect.</p></AccordionItem>
        </div>

        {/* BOTTOM SECTIONS - Reordered to match screenshot */}
        <FrequentlyBoughtTogether onAddToCart={onAddToCart} />
        <ReviewSection collectionName={product?.category || "Embroidered Tshirt"} />
        <CompleteLookSection onAddToCart={onAddToCart} cartItems={cartItems} onNavigate={onNavigate} />
        <IGSection />
        <TrustSection />

        <div className="text-center mt-24 mb-20">
          <button onClick={onBack} className="text-[18px] md:text-[22px] text-gray-400 hover:text-black flex items-center justify-center gap-3 mx-auto font-medium transition-all group">
            <svg className="w-7 h-7 group-hover:-translate-x-3 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Back to Collection
          </button>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full bg-[#0d4d29] py-3 px-6 md:px-12 flex items-center justify-between z-[1001] shadow-[0_-10px_20px_rgba(0,0,0,0.1)]">
        <span className="text-white text-[14px] md:text-[18px] font-medium hidden sm:block">
          {product?.name || "Midnight Garden Floral Embroidered T-shirt"}
        </span>
        <button onClick={handleAddToCart} className="bg-[#ff0000] text-white px-8 md:px-16 py-3 md:py-4 rounded-sm font-bold text-[14px] md:text-[18px] hover:bg-red-700 active:scale-95 transition-all shadow-xl ml-auto flex items-center gap-3">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Add To Cart Rs. {product?.price.toLocaleString('en-IN') || "1,999.20"}
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
