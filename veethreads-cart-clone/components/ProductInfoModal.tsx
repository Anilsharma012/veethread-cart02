
import React from 'react';

interface ProductInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProductInfoModal: React.FC<ProductInfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const products = [
    { id: 1, image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=400&h=400&auto=format&fit=crop", name: "Name Initials Customise" },
    { id: 2, image: "https://images.unsplash.com/photo-1574015974293-817f0efebb1b?q=80&w=400&h=400&auto=format&fit=crop", name: "Gulah Petal Hand" },
    { id: 3, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=400&h=400&auto=format&fit=crop", name: "Sherbike Spatere" },
    { id: 4, image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=400&h=400&auto=format&fit=crop", name: "Diamond Garden Hand" },
  ];

  return (
    <div className="fixed inset-0 z-[10001] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-[900px] overflow-hidden relative animate-slide-up">
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-[18px] font-bold text-gray-800">Product Information</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="p-8">
          {/* Main Product Info */}
          <div className="flex flex-col md:flex-row gap-8 mb-10">
            <div className="w-full md:w-[240px] aspect-square rounded-lg overflow-hidden border border-gray-100 shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=600&h=600&auto=format&fit=crop" 
                alt="Main Product" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-[20px] font-semibold text-gray-900 mb-6">Diamond Garden Hand Embroidered T-Shirt</h3>
              
              <div className="grid grid-cols-2 gap-y-6 gap-x-12">
                <div>
                  <p className="text-[13px] text-gray-400 mb-1">Price</p>
                  <p className="text-[15px] font-medium text-gray-800">INR 1999.20</p>
                </div>
                <div>
                  <p className="text-[13px] text-gray-400 mb-1">Create Time</p>
                  <p className="text-[15px] font-medium text-gray-800">2026/02/20</p>
                </div>
                <div>
                  <p className="text-[13px] text-gray-400 mb-1">Product Type</p>
                  <p className="text-[15px] font-medium text-gray-800">Embroidery Tshirt</p>
                </div>
                <div>
                  <p className="text-[13px] text-gray-400 mb-1">Last Order</p>
                  <p className="text-[15px] font-medium text-gray-800">2026/02/28</p>
                </div>
                <div>
                  <p className="text-[13px] text-gray-400 mb-1">Vendor</p>
                  <p className="text-[15px] font-medium text-gray-800">Vee Threads</p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2">
                <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                  <line x1="7" y1="7" x2="7.01" y2="7" />
                </svg>
                <span className="text-[13px] text-gray-500">#embroidery tshirts</span>
              </div>
            </div>
          </div>

          {/* Tabs and Filters */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-gray-100 pb-2">
            <div className="flex gap-8">
              <button className="text-[15px] font-bold text-gray-900 border-b-2 border-gray-900 pb-2">All Products</button>
              <button className="text-[15px] font-medium text-gray-400 hover:text-gray-600 flex items-center gap-1">
                <span className="bg-yellow-400 text-[10px] text-white px-1 rounded font-bold">VIP</span> Best Selling
              </button>
              <button className="text-[15px] font-medium text-gray-400 hover:text-gray-600 flex items-center gap-1">
                <span className="bg-yellow-400 text-[10px] text-white px-1 rounded font-bold">VIP</span> New Arrivals
              </button>
            </div>
            <div className="relative">
              <button className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2 text-[14px] text-gray-600 hover:bg-gray-50">
                ALL Collections(146) 
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-4">
              <button className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2 text-[14px] text-gray-300 cursor-not-allowed">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg> Download All
              </button>
              <button className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2 text-[14px] text-gray-300 cursor-not-allowed">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg> Download Selected
              </button>
            </div>
            <div className="flex items-center gap-2 text-[13px] text-gray-600">
              <input type="checkbox" checked readOnly className="w-4 h-4 rounded border-gray-300 text-blue-600" />
              <span>Choose the products then export them into a CSV file (compatible with Shopify Import)</span>
            </div>
          </div>

          {/* Product Grid with Overlay */}
          <div className="relative">
            <div className="grid grid-cols-4 gap-6 blur-[2px] opacity-60 pointer-events-none">
              {products.map((p) => (
                <div key={p.id} className="flex flex-col gap-3">
                  <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden relative border border-gray-100">
                    <input type="checkbox" className="absolute top-3 left-3 w-5 h-5 rounded border-gray-300 text-blue-600 z-10" />
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <p className="text-[13px] text-blue-500 font-medium truncate">{p.name}</p>
                </div>
              ))}
            </div>
            
            {/* Login Overlay Button */}
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <button className="bg-[#ff6b6b] hover:bg-[#ff5252] text-white px-8 py-3 rounded-lg font-bold text-[16px] shadow-xl transition-all transform hover:scale-105">
                Login View More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInfoModal;
