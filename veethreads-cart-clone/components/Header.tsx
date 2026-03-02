
import React, { useState } from 'react';

interface HeaderProps {
  onNavigate: (view: string) => void;
  currentView: string;
  cartCount: number;
  subtotal: number;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentView, cartCount, subtotal }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navRows = [
    ["Home", "Botanical AW26", "New Arrivals", "Embroidered shirts"],
    ["Embroidery T-Shirts", "Embroidery Sweatshirts"],
    ["Customized Products", "Embroidery Caps", "Embroidery Socks"]
  ];

  const getViewKey = (item: string) => {
    const key = item.toLowerCase().replace(/\s+/g, '-');
    if (key === 'embroidered-shirts') return 'embroidered-shirts';
    return key;
  };

  const progressPercent = Math.min((subtotal / 8000) * 100, 100);
  const milestone1 = 2999;
  const milestone2 = 5999;
  const marker1Pos = (milestone1 / 8000) * 100;
  const marker2Pos = (milestone2 / 8000) * 100;

  const closeMenus = () => {
    setShowAccountMenu(false);
    setShowMobileMenu(false);
  };

  return (
    <div className="bg-white border-b border-gray-100 font-['Montserrat',sans-serif] relative z-[1000]">
      {showSearch && (
        <div className="bg-[#4a5568]/10 backdrop-blur-sm fixed inset-0 z-[2000] animate-fade-in flex flex-col items-center">
          <div className="w-full bg-[#1a1a1a] p-4 flex items-center justify-center gap-4">
            <div className="flex-1 max-w-[1760px] flex items-center bg-[#0c3b0e] border border-black rounded-sm overflow-hidden h-[60px]">
              <input autoFocus type="text" placeholder="Search our store" className="flex-1 bg-transparent px-6 text-white text-[16px] outline-none placeholder:text-white/60" />
              <button className="bg-white h-full px-6 flex items-center justify-center group">
                <svg className="w-6 h-6 text-[#0c3b0e]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </button>
            </div>
            <button onClick={() => setShowSearch(false)} className="bg-[#0c3b0e] h-[60px] w-[60px] flex items-center justify-center rounded-sm hover:bg-[#1a5d1a] transition-colors">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="flex-1 w-full" onClick={() => setShowSearch(false)}></div>
        </div>
      )}

      {/* Progress Bar Section (as shown in Screenshot 2) */}
      <div className="pt-8 pb-4 px-4 bg-white overflow-hidden hidden md:block">
        <div className="max-w-[1200px] mx-auto text-center flex flex-col items-center">
          <p className="text-[12px] text-gray-800 mb-6 font-medium">Add items to get Free shipping</p>
          <div className="w-full max-w-[550px] h-[2px] bg-gray-200 relative">
            <div className="absolute left-0 top-0 h-full bg-black" style={{ width: `${progressPercent}%` }}></div>

            {/* Milestone 1 */}
            <div className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: `${marker1Pos}%` }}>
              <div className="absolute -top-7 flex flex-col items-center">
                <span className="text-[14px] text-red-500 font-normal whitespace-nowrap">Free shipping</span>
              </div>
              <div className="w-[4px] h-[4px] bg-black rounded-full z-10"></div>
              <div className="absolute top-3 flex flex-col items-center">
                <span className="text-[10px] text-black whitespace-nowrap">Rs. 2,999.00</span>
              </div>
            </div>

            {/* Milestone 2 */}
            <div className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: `${marker2Pos}%` }}>
              <div className="absolute -top-7 flex flex-col items-center">
                <span className="text-[14px] text-red-500 font-normal whitespace-nowrap">Free Cap</span>
              </div>
              <div className="w-[4px] h-[4px] bg-black rounded-full z-10"></div>
              <div className="absolute top-3 flex flex-col items-center">
                <span className="text-[10px] text-black whitespace-nowrap">Rs. 5,999.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-12 py-6 flex items-center justify-between">
        {/* Left: abstract Logo (Screenshot 2 style) */}
        <div className="flex flex-col items-center cursor-pointer select-none" onClick={() => onNavigate('home')}>
          <div className="mb-1">
            <svg width="100" height="40" viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 10L25 35L40 10" stroke="black" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M45 10L60 35L75 10" stroke="black" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 className="text-[22px] font-normal tracking-tight text-black" style={{ fontFamily: 'Montserrat, sans-serif' }}>Veethreads</h1>
        </div>

        {/* Center: Navigation (3 Rows - Screenshot 2 style) */}
        <div className="hidden md:flex flex-col items-center gap-4 flex-1 px-8">
          {navRows.map((row, idx) => (
            <div key={idx} className="flex gap-x-12 gap-y-2">
              {row.map((item) => {
                const viewKey = getViewKey(item);
                const isActive = currentView === viewKey;
                return (
                  <button
                    key={item}
                    onClick={() => { closeMenus(); onNavigate(viewKey); }}
                    className={`text-[20px] transition-colors whitespace-nowrap tracking-tight font-normal text-gray-800 hover:text-black ${isActive ? 'text-black' : ''}`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Right: Icons (Screenshot 2 style) */}
        <div className="flex items-center gap-6">
          <button onClick={() => setShowAccountMenu(!showAccountMenu)} className="text-black hover:opacity-60 transition-opacity">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M18 21a6 6 0 1 0-12 0" /><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>

          <button onClick={() => setShowSearch(true)} className="text-black hover:opacity-60 transition-opacity">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>

          <button className="text-black hover:opacity-60 transition-opacity">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
          </button>

          <button onClick={() => onNavigate('cart')} className="text-black relative hover:opacity-60 transition-opacity">
            <div className="relative">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
              <span className="absolute -top-3 -right-3 text-[12px] font-bold text-black">{cartCount}</span>
            </div>
          </button>
        </div>
      </div>

      {/* Account Menu Popup */}
      {showAccountMenu && (
        <div className="absolute right-12 top-24 bg-white shadow-2xl rounded-lg p-6 border border-gray-100 animate-fade-in w-64">
          <div className="flex flex-col gap-4">
            <button
              onClick={() => { onNavigate('sign-in'); closeMenus(); }}
              className="w-full py-3 bg-black text-white text-[14px] font-bold rounded-full hover:bg-gray-800 transition-colors uppercase tracking-widest"
            >
              Sign In
            </button>
            <button
              onClick={closeMenus}
              className="w-full py-3 bg-white border border-black text-black text-[14px] font-bold rounded-full hover:bg-gray-50 transition-colors uppercase tracking-widest"
            >
              Register
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
