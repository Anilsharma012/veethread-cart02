
import React from 'react';

interface Props {
    productName?: string;
}

const ProductDetailedDescription: React.FC<Props> = ({ productName }) => {
    const name = productName || "Hand Embroidered Garment";

    return (
        <div className="py-16 px-6 md:px-12 lg:px-24 bg-white font-['Montserrat',sans-serif] text-[#333]">
            <div className="max-w-[1000px] mx-auto space-y-10">
                {/* Story Section */}
                <div className="space-y-8 text-[16px] md:text-[18px] leading-[1.8] font-medium text-[#111]">
                    <p>
                        Experience the poetry of slow fashion with the <span className="font-bold">{name}</span>, a wearable artwork that takes <span className="font-bold">7 days</span> and <span className="font-bold">more than 20,000 hand stitches</span> to complete.
                    </p>

                    <p>
                        Each motif, delicate branch, and pair of serene elements is embroidered thread by thread by skilled Indian artisans. This isn't fast fashion it's hours of patience, precision, and passion stitched into every inch.
                    </p>

                    <p>
                        Crafted using premium, soft cotton, the garment balances comfort with craftsmanship. The 3D embroidery texture, the smooth palette, and the nature-inspired design come together to create a piece that feels alive like spring frozen in cloth.
                    </p>
                </div>

                {/* Fabric & Fit Details */}
                <div className="pt-10">
                    <div className="flex items-center gap-3 mb-8">
                        <span className="text-2xl">🗳️</span>
                        <h2 className="text-[20px] md:text-[22px] font-bold text-[#1a1a1a] uppercase tracking-wider">FABRIC & FIT DETAILS</h2>
                    </div>

                    <ul className="space-y-6 text-[16px] md:text-[17px] text-[#222]">
                        <li className="flex items-start gap-3">
                            <span className="text-[#333] mt-2 w-1.5 h-1.5 rounded-full bg-black flex-shrink-0"></span>
                            <p><span className="font-bold">Fabric:</span> 350 GSM premium cotton fleece</p>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-[#333] mt-2 w-1.5 h-1.5 rounded-full bg-black flex-shrink-0"></span>
                            <p><span className="font-bold">Feel:</span> Thick, soft, warm & breathable</p>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-[#333] mt-2 w-1.5 h-1.5 rounded-full bg-black flex-shrink-0"></span>
                            <p><span className="font-bold">Fit:</span> Relaxed / loose fit for everyday comfort</p>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-[#333] mt-2 w-1.5 h-1.5 rounded-full bg-black flex-shrink-0"></span>
                            <p><span className="font-bold">Season:</span> Ideal for winter & transitional weather</p>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-[#333] mt-2 w-1.5 h-1.5 rounded-full bg-black flex-shrink-0"></span>
                            <p><span className="font-bold">Durability:</span> Designed to hold shape and embroidery over time</p>
                        </li>
                    </ul>
                </div>

                {/* Offer Banner */}
                <div className="pt-20 pb-10 text-center">
                    <h3 className="text-[22px] md:text-[28px] font-normal text-[#1a1a1a] tracking-tight">
                        Buy <span className="font-bold">2</span> Get <span className="font-bold">200</span> OFF || Whatsapp us for International orders
                    </h3>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailedDescription;
