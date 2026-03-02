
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
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navRows = [
    ["Home", "Botanical AW26", "New Arrivals", "Embroidered shirts"],
    ["Embroidery T-Shirts", "Embroidery Sweatshirts"],
    ["Customized Products", "Embroidery Caps", "Embroidery Socks"]
  ];

  const getViewKey = (item: string) => item.toLowerCase().replace(/\s+/g, '-');

  const progressPercent = Math.min((subtotal / 8000) * 100, 100);
  const marker1Pos = (2999 / 8000) * 100;
  const marker2Pos = (5999 / 8000) * 100;

  const closeMenus = () => {
    setShowAccountMenu(false);
    setShowLanguageMenu(false);
    setShowMobileMenu(false);
  };

  const openCreateAccountInNewTab = () => {
    closeMenus();
    // Open the current origin with a query param to tell App.tsx to show sign-in view
    window.open(window.location.origin + '?view=sign-in', '_blank');
  };

  return (
    <div className="bg-white border-b border-gray-100 font-['Inter',sans-serif] relative z-[1000] shadow-sm">
      {/* Top Congratulations Bar */}
      <div className="bg-white py-2 border-b border-gray-50 hidden md:block">
        <div className="max-w-[1200px] mx-auto text-center">
          <p className="text-[11px] text-gray-500 flex items-center justify-center gap-2 uppercase tracking-wider">
            <span role="img" aria-label="party" className="text-[14px]">🎉</span> Congratulations, you have unlocked all the offers!
          </p>
        </div>
      </div>
      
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

      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-[3000] bg-white animate-fade-in md:hidden overflow-y-auto">
          <div className="p-6 flex flex-col h-full">
            <div className="flex items-center justify-between mb-12">
              <div className="flex flex-col items-center cursor-pointer" onClick={() => { onNavigate('home'); closeMenus(); }}>
                <div className="mb-[-4px]">
                  <svg width="42" height="32" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 15L35 55L55 15" stroke="black" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M45 15L65 55L85 15" stroke="black" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h1 className="text-[20px] font-normal tracking-tight text-black" style={{ fontFamily: 'cursive, sans-serif' }}>Veethreads</h1>
              </div>
              <button onClick={() => setShowMobileMenu(false)} className="p-2">
                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="flex flex-col gap-6 mb-12">
              {navRows.flat().map((item) => {
                const viewKey = getViewKey(item);
                const isActive = currentView === viewKey;
                return (
                  <button 
                    key={item} 
                    onClick={() => { onNavigate(viewKey); closeMenus(); }} 
                    className={`text-[24px] text-left transition-all tracking-tight ${isActive ? 'text-black font-bold' : 'text-gray-500 font-normal'}`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="mt-auto pt-8 border-t border-gray-100 flex flex-col gap-6">
              <button onClick={() => { onNavigate('sign-in'); closeMenus(); }} className="flex items-center gap-4 text-[20px] text-gray-800">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /><polyline points="10 17 15 12 10 7" /><line x1="15" y1="12" x2="3" y2="12" /></svg>
                Log In
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Progress Bar Section */}
      <div className="pt-12 pb-10 px-4 bg-white overflow-hidden hidden md:block">
        <div className="max-w-[1200px] mx-auto text-center flex flex-col items-center">
          <div className="w-full max-w-[850px] h-[6px] bg-black relative rounded-full">
             <div className="absolute left-0 top-0 h-full bg-black rounded-full w-full"></div>
             
             {/* Milestone 1 */}
             <div className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: `${marker1Pos}%` }}>
               <div className="absolute -top-10 flex flex-col items-center">
                 <span className="text-[16px] text-[#ff0000] font-normal whitespace-nowrap mb-1">Free shipping</span>
               </div>
               <div className="w-[6px] h-[6px] bg-white rounded-full z-10"></div>
               <div className="absolute top-4 flex flex-col items-center">
                 <span className="text-[12px] text-gray-700 whitespace-nowrap mt-1">Rs. 2,999.00</span>
               </div>
             </div>

             {/* Milestone 2 */}
             <div className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: `${marker2Pos}%` }}>
               <div className="absolute -top-10 flex flex-col items-center">
                 <span className="text-[16px] text-[#ff0000] font-normal whitespace-nowrap mb-1">Free Cap</span>
               </div>
               <div className="w-[6px] h-[6px] bg-white rounded-full z-10"></div>
               <div className="absolute top-4 flex flex-col items-center">
                 <span className="text-[12px] text-gray-700 whitespace-nowrap mt-1">Rs. 5,999.00</span>
               </div>
             </div>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-16 py-4 flex items-center justify-between relative">
        {/* Left: Logo */}
        <div className="flex flex-col items-center cursor-pointer group" onClick={() => onNavigate('home')}>
          <div className="mb-1">
            <svg width="64" height="42" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 20L30 50" stroke="black" strokeWidth="7" strokeLinecap="round"/>
              <path d="M30 50L45 20" stroke="black" strokeWidth="7" strokeLinecap="round"/>
              <path d="M55 20L70 50" stroke="black" strokeWidth="7" strokeLinecap="round"/>
              <path d="M70 50L85 20" stroke="black" strokeWidth="7" strokeLinecap="round"/>
            </svg>
          </div>
          <h1 className="text-[24px] font-normal tracking-tight text-black" style={{ fontFamily: '"Comic Sans MS", cursive, sans-serif' }}>Veethreads</h1>
        </div>

        {/* Center: Navigation */}
        <div className="hidden md:flex flex-col items-center gap-3 flex-1 px-8">
          {navRows.map((row, idx) => (
            <div key={idx} className="flex flex-wrap justify-center gap-x-8 gap-y-1">
              {row.map((item) => {
                const viewKey = getViewKey(item);
                const isActive = currentView === viewKey;
                return (
                  <button 
                    key={item} 
                    onClick={() => { closeMenus(); onNavigate(viewKey); }} 
                    className={`text-[18px] transition-all whitespace-nowrap tracking-tight font-normal text-gray-900 hover:text-black ${isActive ? 'font-semibold' : ''}`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-4 md:gap-6">
          <button onClick={() => { closeMenus(); setShowAccountMenu(!showAccountMenu); }} className="text-black hover:opacity-60 transition-opacity">
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          </button>
          
          <button onClick={() => { closeMenus(); setShowSearch(true); }} className="text-black hover:opacity-60 transition-opacity">
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>

          <button className="text-black hover:opacity-60 transition-opacity">
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="21" y1="12" x2="3" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
          </button>

          <button onClick={() => { closeMenus(); onNavigate('cart'); }} className="text-black relative hover:opacity-60 transition-opacity">
            <div className="relative">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
              <span className="absolute -top-2 -right-2 text-[12px] font-bold text-black">{cartCount}</span>
            </div>
          </button>

          {/* Floating Orange Icon */}
          <div className="ml-2">
            <button className="w-11 h-11 rounded-full bg-[#f26522] flex items-center justify-center shadow-lg hover:scale-110 transition-transform border-2 border-white">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                <line x1="8" y1="14" x2="8" y2="10" />
                <line x1="11" y1="14" x2="11" y2="8" />
                <line x1="14" y1="14" x2="14" y2="11" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
