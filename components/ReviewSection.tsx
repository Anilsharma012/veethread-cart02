
import React, { useState } from 'react';

interface ReviewSectionProps {
  collectionName?: string;
}

const ReviewSection: React.FC<ReviewSectionProps> = ({ collectionName = "Embroidered Tshirt" }) => {
  const [activeTab, setActiveTab] = useState('Product reviews');

  return (
    <section className="py-20 bg-white border-t border-gray-50">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex items-center gap-2 text-gray-400 text-[15px] mb-12 cursor-pointer hover:text-black transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Back to {collectionName}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
          <div className="flex items-center gap-8">
            <div className="bg-[#f4f7f9] w-[120px] h-[100px] rounded-md flex flex-col items-center justify-center shadow-sm">
              <span className="text-[36px] font-bold text-[#2d3748]">0.0</span>
              <span className="text-[13px] text-gray-500">0 reviews</span>
            </div>
            <div className="flex flex-col gap-2">
              {[5,4,3,2,1].map(num => (
                <div key={num} className="flex items-center gap-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-4 h-4 ${i < num ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    ))}
                  </div>
                  <div className="w-[180px] h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gray-200" style={{ width: '0%' }}></div>
                  </div>
                  <span className="text-[13px] text-gray-400">0%</span>
                </div>
              ))}
            </div>
          </div>
          <button className="bg-[#344154] text-white px-10 py-4 rounded-full text-[14px] font-bold tracking-widest hover:bg-black transition-colors shadow-lg">
            WRITE A REVIEW
          </button>
        </div>

        <div className="border-b border-gray-100 flex gap-1 mb-8">
          {['Product reviews', 'Shop reviews'].map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 text-[14px] font-medium transition-all rounded-t-md ${activeTab === tab ? 'bg-[#f4f7f9] text-black border-t border-x border-gray-100' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="text-center py-20">
          <p className="text-gray-400 text-[16px]">No reviews available</p>
          <div className="flex justify-center items-center gap-1 mt-12 text-gray-200">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            ))}
            <span className="ml-2 text-[14px] text-gray-500">0 reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
