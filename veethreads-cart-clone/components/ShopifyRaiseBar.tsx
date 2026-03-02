
import React, { useState } from 'react';
import ProductInfoModal from './ProductInfoModal';

const ShopifyRaiseBar: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[9999] w-[98%] max-w-[1300px] hidden md:block">
        <div className="bg-white rounded-xl shadow-[0_4px_25px_rgba(0,0,0,0.1)] border border-gray-200/50 p-2 flex items-center justify-between">
          {/* Left Section: Logo and Shop Info */}
          <div className="flex items-center gap-6 px-4 border-r border-gray-100">
            <div className="flex items-center gap-2 text-[#4f46e5] font-bold text-lg">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                <path d="M9 12H4s.55-3.03 2-5c1.62-2.2 5-4 5-4" />
                <path d="M12 15v5s3.03-.55 5-2c2.2-1.62 4-5 4-5" />
              </svg>
              <span className="whitespace-nowrap text-[#4361ee]">Shopify Raise</span>
            </div>
            <div className="flex gap-6 text-[12px]">
              <div className="flex flex-col">
                <span className="text-gray-400">Shop</span>
                <span className="text-gray-700 font-semibold">Vee Threa...</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-400">Total Products</span>
                <span className="text-gray-700 font-semibold">146</span>
              </div>
            </div>
          </div>

          {/* Middle Section: Login and Navigation */}
          <div className="flex items-center gap-1 flex-1 justify-center px-4">
            <button className="bg-[#ff6b6b] hover:bg-[#ff5252] text-white px-5 py-2 rounded-lg font-bold text-[14px] mr-6 transition-colors">
              Login Now
            </button>
            
            <div className="flex items-center gap-3">
              <NavItem icon={<TrophyIcon />} label="Top Stores" />
              <NavItem icon={<StoreIcon />} label="Store" />
              <NavItem icon={<TrafficIcon />} label="Traffic" />
              <NavItem icon={<ProductsIcon />} label="Products" onClick={() => setIsModalOpen(true)} />
              <NavItem icon={<LiveSalesIcon />} label="Live Sales" />
              <NavItem icon={<ReviewsIcon />} label="Reviews" />
              <NavItem icon={<AppsIcon />} label="Apps" />
              <NavItem icon={<SettingsIcon />} label="Setting" />
              <NavItem icon={<PluginsIcon />} label="More Plugins" />
            </div>
          </div>

          {/* Right Section: Toggle Button */}
          <div className="px-2">
            <button className="w-9 h-9 rounded-full border border-blue-100 flex items-center justify-center text-blue-500 hover:bg-blue-50 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Floating AI Brain Icon */}
        <div className="fixed bottom-4 right-4 z-[10000]">
          <button className="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform border border-gray-100">
            <img src="https://cdn-icons-png.flaticon.com/512/2103/2103633.png" alt="AI" className="w-8 h-8" />
          </button>
        </div>
      </div>

      <ProductInfoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; onClick?: () => void }> = ({ icon, label, onClick }) => (
  <div className="flex flex-col items-center gap-1 cursor-pointer group px-1.5" onClick={onClick}>
    <div className="text-gray-500 group-hover:text-blue-500 transition-colors">
      {icon}
    </div>
    <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap group-hover:text-blue-500 transition-colors">
      {label}
    </span>
  </div>
);

// Icon Components
const TrophyIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

const StoreIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" /><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" /><path d="M2 7h20" /><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" />
  </svg>
);

const TrafficIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" />
  </svg>
);

const ProductsIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const LiveSalesIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20v-6.5" /><path d="M6 20v-2" /><path d="M18 20v-4" /><path d="M3 20h18" /><path d="m10 9 2.25 2.25L15 8" /><circle cx="12" cy="12" r="10" />
  </svg>
);

const ReviewsIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M8 10h.01" /><path d="M12 10h.01" /><path d="M16 10h.01" />
  </svg>
);

const AppsIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" />
  </svg>
);

const SettingsIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" />
  </svg>
);

const PluginsIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v4" /><path d="m16.2 7.8 2.9-2.9" /><path d="M18 12h4" /><path d="m16.2 16.2 2.9 2.9" /><path d="M12 18v4" /><path d="m4.9 19.1 2.9-2.9" /><path d="M2 12h4" /><path d="m4.9 4.9 2.9 2.9" />
  </svg>
);

export default ShopifyRaiseBar;
