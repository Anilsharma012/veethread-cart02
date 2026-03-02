
import React from 'react';

const Ticker: React.FC = () => {
  return (
    <div className="bg-black text-white text-[11px] py-2 px-4 text-center tracking-widest font-medium overflow-hidden whitespace-nowrap uppercase relative">
      <div className="inline-block animate-marquee md:animate-none">
        Use Code FIRST5 + 10% OFF on Prepaid Orders &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; Partial COD Avialble 5%OFF Use Cod
      </div>
      <div className="inline-block absolute top-2 left-full animate-marquee md:hidden">
        &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; Use Code FIRST5 + 10% OFF on Prepaid Orders &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; Partial COD Avialble 5%OFF Use Cod
      </div>
    </div>
  );
};

export default Ticker;
