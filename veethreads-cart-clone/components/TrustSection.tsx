
import React from 'react';

const TrustSection: React.FC = () => {
  return (
    <div className="py-12 md:py-16 border-t border-gray-100 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-24">
        {/* Handmade Fashion */}
        <div className="flex items-center justify-center sm:justify-start gap-4 group cursor-pointer">
          <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center">
            <img 
              src="https://img.icons8.com/ios/100/embroidery.png" 
              className="w-6 h-6 md:w-8 md:h-8 opacity-80 group-hover:opacity-100 transition-opacity" 
              alt="Handmade" 
            />
          </div>
          <span className="text-[15px] md:text-[17px] font-bold text-gray-800 tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
            Handmade Fashion
          </span>
        </div>
        
        {/* Sustainable Fashion */}
        <div className="flex items-center justify-center sm:justify-start gap-4 group cursor-pointer">
          <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center">
            <img 
              src="https://img.icons8.com/ios/100/eco-friendly.png" 
              className="w-6 h-6 md:w-8 md:h-8 opacity-80 group-hover:opacity-100 transition-opacity" 
              alt="Sustainable" 
            />
          </div>
          <span className="text-[15px] md:text-[17px] font-bold text-gray-800 tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
            Sustainable Fashion
          </span>
        </div>

        {/* Secured Payment */}
        <div className="flex items-center justify-center sm:justify-start gap-4 group cursor-pointer">
          <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center">
            <img 
              src="https://img.icons8.com/ios/100/safe-ok.png" 
              className="w-6 h-6 md:w-8 md:h-8 opacity-80 group-hover:opacity-100 transition-opacity" 
              alt="Secured" 
            />
          </div>
          <span className="text-[15px] md:text-[17px] font-bold text-gray-800 tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
            Secured Payment
          </span>
        </div>
      </div>
    </div>
  );
};

export default TrustSection;
