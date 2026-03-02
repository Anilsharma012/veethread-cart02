
import React from 'react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
  quantity: number;
  options: string;
}

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onContinueBrowsing?: () => void;
  onCheckout?: () => void;
}

const Cart: React.FC<CartProps> = ({ items, onUpdateQuantity, onRemove, onContinueBrowsing, onCheckout }) => {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  
  // Design requirement: matching the screenshot's "Free Gifts" logic
  // Typically triggered by a price threshold
  const hasFreeGift = subtotal >= 5999;
  const giftDiscount = hasFreeGift ? 1198.40 : 0;
  const finalTotal = subtotal - giftDiscount;

  if (items.length === 0) {
    return (
      <div className="bg-white min-h-[60vh] flex flex-col items-center justify-center font-['Inter',sans-serif] animate-fade-in py-12 md:py-20 px-6">
        <h1 className="text-[32px] md:text-[72px] font-normal text-gray-800 mb-4 md:mb-6 tracking-tight leading-tight md:leading-none">
          Your Cart
        </h1>
        <p className="text-[16px] md:text-[20px] text-gray-600 mb-8 md:mb-10 font-normal">
          Your cart is currently empty.
        </p>
        <button 
          onClick={onContinueBrowsing}
          className="bg-[#ff0000] text-white px-8 md:px-10 py-3.5 md:py-4 rounded-[6px] text-[16px] md:text-[18px] font-medium transition-all hover:bg-red-700 shadow-lg"
        >
          Continue browsing
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen font-['Inter',sans-serif] animate-fade-in py-8 md:py-16 px-4 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        <h1 className="text-[32px] md:text-[64px] font-normal text-center text-[#222] mb-10 md:mb-16 tracking-tight leading-tight md:leading-none">
          Your Cart
        </h1>

        <div className="flex flex-col lg:flex-row gap-8 md:gap-10 items-start">
          {/* Left Column: Cart Items */}
          <div className="flex-1 space-y-6 md:space-y-8 w-full">
            <div className="flex flex-col gap-4 md:gap-6">
              {items.map((item) => (
                <div key={item.id} className="bg-[#f7f8ff] rounded-md p-4 md:p-6 flex flex-col sm:flex-row gap-4 md:gap-6 relative shadow-sm border border-gray-100/50 group transition-all">
                  {/* Image */}
                  <div className="w-full sm:w-28 md:w-44 aspect-square rounded-md overflow-hidden flex-shrink-0 bg-white border border-gray-50 shadow-inner">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col relative justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="text-[14px] md:text-[17px] font-normal text-[#1a1a1a] leading-tight max-w-[85%] md:max-w-[90%] tracking-tight">
                          {item.name}
                        </h3>
                        <button 
                          onClick={() => onRemove(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                          </svg>
                        </button>
                      </div>
                      <p className="text-[12px] md:text-[13px] text-gray-500 font-normal mt-1 md:mt-2 tracking-tight">{item.options}</p>
                    </div>

                    <div className="mt-6 md:mt-8 flex items-center justify-between">
                      <div className="flex items-center bg-white rounded-md border border-gray-200 overflow-hidden shadow-sm">
                        <button onClick={() => onUpdateQuantity(item.id, -1)} className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-gray-400 border-r border-gray-100 hover:bg-gray-50">
                          <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M18 12H6" /></svg>
                        </button>
                        <span className="w-8 md:w-10 text-center text-[14px] font-medium text-gray-700">{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, 1)} className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-gray-400 border-l border-gray-100 hover:bg-gray-50">
                          <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M12 6v12m6-6H6" /></svg>
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-[16px] md:text-[19px] font-semibold text-[#ff0000]">Rs. {item.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
                        <p className="text-[12px] md:text-[14px] text-gray-300 line-through">Rs. {item.oldPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Instruction Note */}
            <div className="bg-[#f7f8ff] rounded-md p-6 md:p-8 shadow-sm border border-gray-50/50">
              <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-5 text-[#4a5568] font-medium text-[14px] md:text-[15.5px]">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                </svg>
                Instruction Note
              </div>
              <textarea 
                className="w-full h-32 md:h-44 border-none rounded-md p-4 bg-white outline-none text-[14px] text-gray-600 shadow-inner"
                placeholder="Write Your Customisations here..."
              ></textarea>
            </div>
          </div>

          {/* Sidebar - EXACT MATCHING DESIGN TO SCREENSHOT 1 */}
          <div className="w-full lg:w-[420px] lg:sticky lg:top-24">
            <div className="bg-[#f9fafb] rounded-[10px] p-8 md:p-10 shadow-sm border border-gray-100">
              
              {/* Free Gifts Row - Styled exactly as requested */}
              {hasFreeGift && (
                <div className="flex justify-between items-center mb-5">
                  <div className="flex items-center gap-3 text-[#006336] text-[18px] md:text-[22px] font-normal">
                    <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581a2.25 2.25 0 003.182 0l4.318-4.318a2.25 2.25 0 000-3.182L11.159 3.659A2.25 2.25 0 009.568 3z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
                    </svg>
                    <span>Free Gifts</span>
                  </div>
                  <span className="text-[#006336] text-[18px] md:text-[22px] font-normal">-Rs. {giftDiscount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              )}

              {/* Subtotal Row */}
              <div className="flex justify-between items-center mb-8">
                <span className="text-[24px] md:text-[32px] font-normal text-[#333]">Subtotal</span>
                <span className="text-[24px] md:text-[32px] font-normal text-[#333]">Rs. {subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
              
              <div className="border-t border-gray-200 pt-8 mb-10">
                <p className="text-[14px] md:text-[15px] text-[#555] text-center leading-relaxed">
                  Taxes and <span className="text-[#006336] underline decoration-[#006336] underline-offset-2">shipping</span> calculated at checkout
                </p>
              </div>
              
              <button 
                onClick={onCheckout} 
                className="w-full bg-[#ff0000] text-white py-5 md:py-6 rounded-md font-normal text-[20px] md:text-[24px] flex items-center justify-center gap-4 hover:bg-red-700 transition-all active:scale-[0.98] shadow-lg shadow-red-500/10"
              >
                <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clipRule="evenodd" />
                </svg>
                Check Out – Rs. {finalTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
