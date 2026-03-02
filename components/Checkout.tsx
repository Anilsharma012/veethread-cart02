
import React, { useState } from 'react';

interface CheckoutProps {
  subtotal: number;
  cartItems: any[];
  onBack: () => void;
  onNavigate: (view: string) => void;
}

const Checkout: React.FC<CheckoutProps> = ({ subtotal, cartItems, onBack, onNavigate }) => {
  const [showOrderSummary, setShowOrderSummary] = useState(false);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const discountAmount = 200;
  const total = subtotal - discountAmount;

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif] text-[#333] pb-20">
      {/* Checkout Header */}
      <header className="border-b border-gray-100 py-6 px-4 md:px-8 bg-white sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <div className="flex flex-col items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="mb-[-2px] scale-75">
              <svg width="42" height="28" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 5L25 35L40 5" stroke="black" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M25 5L40 35L55 5" stroke="black" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h1 className="text-[18px] font-black tracking-[-0.02em] text-black uppercase leading-tight">Veethreads</h1>
          </div>
          <div className="relative">
             <svg className="w-6 h-6 text-[#1c6433]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          </div>
        </div>
      </header>

      {/* Main Checkout Body */}
      <div className="max-w-[600px] mx-auto pt-6 px-4">
        {/* Order Summary Dropdown */}
        <div className="bg-[#f9fafb] border-y border-gray-100 px-4 py-4 mb-8 flex items-center justify-between cursor-pointer group" onClick={() => setShowOrderSummary(!showOrderSummary)}>
          <div className="flex items-center gap-2 text-[#2d3748] text-[14px]">
            <span>Order summary</span>
            <svg className={`w-3.5 h-3.5 transition-transform duration-300 ${showOrderSummary ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
          </div>
          <div className="text-right">
             <p className="text-[12px] text-gray-400 line-through">Rs. {subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
             <p className="text-[18px] font-semibold text-black">₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
          </div>
        </div>

        {/* Contact Section */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[20px] font-bold text-black">Contact</h2>
            <button onClick={() => onNavigate('sign-in')} className="text-[#1c6433] text-[14px] font-medium underline">Sign in</button>
          </div>
          <input 
            type="text" 
            placeholder="Email or mobile phone number" 
            className="w-full border border-gray-200 rounded-[6px] py-4 px-4 text-[15px] outline-none focus:ring-1 focus:ring-gray-300 placeholder:text-gray-400 mb-4"
          />
          <label className="flex items-center gap-3 cursor-pointer group">
            <input type="checkbox" className="w-5 h-5 rounded-[4px] border-gray-200 text-[#1c6433] focus:ring-[#1c6433]" defaultChecked />
            <span className="text-[14px] text-gray-800">Email me with news and offers</span>
          </label>
        </section>

        {/* Delivery Section */}
        <section className="mb-10">
          <h2 className="text-[20px] font-bold text-black mb-4">Delivery</h2>
          <div className="space-y-4">
            <div className="relative">
              <label className="absolute left-4 top-1 text-[11px] text-gray-500">Country/Region</label>
              <select className="w-full border border-gray-200 rounded-[6px] pt-6 pb-2 px-4 text-[15px] outline-none appearance-none bg-white">
                <option>India</option>
                <option>USA</option>
                <option>UK</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First name" className="w-full border border-gray-200 rounded-[6px] py-4 px-4 text-[15px] outline-none" />
              <input type="text" placeholder="Last name" className="w-full border border-gray-200 rounded-[6px] py-4 px-4 text-[15px] outline-none" />
            </div>

            <div className="relative">
              <input type="text" placeholder="Address" className="w-full border border-gray-200 rounded-[6px] py-4 px-4 text-[15px] outline-none" />
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </div>
            </div>

            <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full border border-gray-200 rounded-[6px] py-4 px-4 text-[15px] outline-none" />

            <div className="grid grid-cols-3 gap-4">
              <input type="text" placeholder="City" className="w-full border border-gray-200 rounded-[6px] py-4 px-4 text-[15px] outline-none" />
              <div className="relative">
                <label className="absolute left-4 top-1 text-[10px] text-gray-500 uppercase font-bold">State</label>
                <select className="w-full border border-gray-200 rounded-[6px] pt-5 pb-1 px-4 text-[14px] outline-none appearance-none bg-white">
                  <option>Haryana</option>
                  <option>Delhi</option>
                  <option>Punjab</option>
                  <option>UP</option>
                </select>
                <div className="absolute right-3 top-[60%] -translate-y-1/2 pointer-events-none">
                  <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>
              <input type="text" placeholder="PIN code" className="w-full border border-gray-200 rounded-[6px] py-4 px-4 text-[15px] outline-none" />
            </div>

            <div className="relative">
              <input type="text" placeholder="Phone" className="w-full border border-gray-200 rounded-[6px] py-4 px-4 text-[15px] outline-none" />
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                 <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" /></svg>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-5 h-5 rounded-[4px] border-gray-200 text-[#1c6433]" />
                <span className="text-[14px] text-gray-800">Save this information for next time</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-5 h-5 rounded-[4px] border-gray-200 text-[#1c6433]" />
                <span className="text-[14px] text-gray-800">Text me with news and offers</span>
              </label>
            </div>
          </div>
        </section>

        {/* Shipping method */}
        <section className="mb-10">
          <h2 className="text-[20px] font-bold text-black mb-4">Shipping method</h2>
          <div className="bg-[#f4f1ff] border border-[#e5e0f5] rounded-[6px] p-6 text-center">
            <p className="text-[14px] text-gray-600 font-normal">Enter your shipping address to view available shipping methods.</p>
          </div>
        </section>

        {/* Payment */}
        <section className="mb-10">
          <h2 className="text-[20px] font-bold text-black mb-1">Payment</h2>
          <p className="text-[14px] text-gray-500 mb-4">All transactions are secure and encrypted.</p>
          
          <div className="border border-gray-200 rounded-[6px] overflow-hidden">
            {/* Razorpay Option */}
            <div className="bg-[#f0f9f1] p-5 border-b border-gray-200 flex items-start gap-4">
              <div className="w-5 h-5 rounded-full border-2 border-[#1c6433] flex items-center justify-center mt-0.5">
                <div className="w-2.5 h-2.5 bg-[#1c6433] rounded-full"></div>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                   <span className="text-[15px] font-medium text-black">Razorpay Secure (UPI, Cards, Int'l Cards, Wallets)</span>
                   <div className="flex gap-1.5 grayscale opacity-70">
                      <img src="https://img.icons8.com/color/48/upi.png" className="h-4" alt="UPI" />
                      <img src="https://img.icons8.com/color/48/visa.png" className="h-4" alt="Visa" />
                      <img src="https://img.icons8.com/color/48/mastercard.png" className="h-4" alt="Mastercard" />
                      <span className="text-[10px] text-gray-400 font-bold border border-gray-200 px-1 rounded">+18</span>
                   </div>
                </div>
                <div className="text-center py-6 px-4 bg-transparent border-t border-gray-100 mt-4">
                  <p className="text-[14px] text-gray-600 leading-relaxed max-w-[340px] mx-auto">
                    You'll be redirected to Razorpay Secure (UPI, Cards, Int'l Cards, Wallets) to complete your purchase.
                  </p>
                </div>
              </div>
            </div>

            {/* COD Option */}
            <div className="p-5 flex items-center gap-4 cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
              <span className="text-[15px] font-medium text-gray-700">Cash on Delivery (COD)</span>
            </div>
          </div>
        </section>

        {/* Billing address */}
        <section className="mb-10">
          <h2 className="text-[20px] font-bold text-black mb-4">Billing address</h2>
          <div className="border border-gray-200 rounded-[6px] overflow-hidden">
            <div className="bg-[#f0f9f1] p-5 border-b border-gray-200 flex items-center gap-4">
              <div className="w-5 h-5 rounded-full border-2 border-[#1c6433] flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-[#1c6433] rounded-full"></div>
              </div>
              <span className="text-[15px] font-medium text-black">Same as shipping address</span>
            </div>
            <div className="p-5 flex items-center gap-4 cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
              <span className="text-[15px] font-medium text-gray-700">Use a different billing address</span>
            </div>
          </div>
        </section>

        {/* Final Actions */}
        <section className="space-y-6">
           <button className="flex items-center gap-3 text-[14px] font-bold text-black border border-gray-200 rounded-lg px-6 py-3.5 shadow-sm hover:bg-gray-50 transition-all">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
              Add discount
           </button>

           <div className="flex items-center justify-between py-4 border-t border-gray-100">
              <div className="flex items-center gap-4">
                 <div className="w-16 h-16 bg-[#f7f8ff] rounded-md border border-gray-100 flex items-center justify-center p-1.5">
                    <img src={cartItems[0]?.image || "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=200&h=200&auto=format&fit=crop"} className="w-full h-full object-cover rounded-sm" alt="Thumbnail" />
                 </div>
                 <div>
                    <h4 className="text-[16px] font-bold text-black">Total</h4>
                    <p className="text-[12px] text-gray-500">{cartCount} items</p>
                 </div>
              </div>
              <div className="text-right">
                 <div className="flex items-center gap-2 justify-end text-black">
                    <span className="text-[10px] text-gray-400 font-bold tracking-tight mt-0.5">INR</span>
                    <span className="text-[20px] font-bold tracking-tight">₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                 </div>
                 <div className="flex items-center gap-1.5 text-[12px] font-normal text-gray-400 justify-end">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                    Total savings ₹{discountAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                 </div>
              </div>
           </div>

           <button className="w-full bg-[#ff0000] text-white py-5 rounded-lg font-bold text-[18px] transition-all active:scale-[0.98] shadow-lg shadow-red-500/10 uppercase tracking-wide">
             Pay now
           </button>
        </section>

        {/* Checkout Footer Links */}
        <footer className="mt-20 pt-10 border-t border-gray-100">
           <div className="flex flex-wrap justify-center gap-x-6 gap-y-4 text-[13px] font-medium text-[#1c6433]">
              <a href="#" className="hover:underline">Refund policy</a>
              <a href="#" className="hover:underline">Shipping</a>
              <a href="#" className="hover:underline">Privacy policy</a>
              <a href="#" className="hover:underline">Terms of service</a>
              <a href="#" className="hover:underline">Contact</a>
           </div>
        </footer>
      </div>
    </div>
  );
};

export default Checkout;
