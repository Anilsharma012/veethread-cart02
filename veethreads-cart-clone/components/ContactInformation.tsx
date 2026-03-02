
import React, { useEffect } from 'react';

interface Props {
    onNavigate: (view: string) => void;
}

const ContactInformation: React.FC<Props> = ({ onNavigate }) => {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    return (
        <div className="bg-white min-h-screen font-['Montserrat',sans-serif] pt-10 pb-20 px-6 md:px-12 lg:px-24">
            <div className="max-w-[800px] mx-auto text-center md:text-left">
                <h1 className="text-[32px] md:text-[40px] font-semibold text-[#1a1a1a] mb-12">Contact Information</h1>

                <div className="space-y-6 text-[15px] md:text-[17px] leading-relaxed text-black font-medium">
                    <div>
                        <p className="font-bold text-black mb-1">Trade name: <span className="font-medium text-black">Vee Threads</span></p>
                    </div>

                    <div>
                        <p className="font-bold text-black mb-1">Phone numbers: <span className="font-medium text-black">9528583327, 7466948253</span></p>
                    </div>

                    <div>
                        <p className="font-bold text-black mb-1">Email: <a href="mailto:abdvikashtomar@gmail.com" className="font-medium text-black hover:text-black underline">abdvikashtomar@gmail.com</a></p>
                    </div>

                    <div className="pt-4">
                        <p className="font-semibold text-gray-900 mb-1">Physical address:</p>
                        <p className="text-gray-700">Veethreads, Mill barahuyer pusa jalhuna, house no-24, 203397 Bulandshahr UP, India</p>
                    </div>

                    <div className="pt-2">
                        <p className="text-gray-700 underline cursor-pointer">abdvikashtomar@gmail.com</p>
                    </div>

                    <div className="pt-4">
                        <p className="text-gray-700">Village-Sulakypur, Post-Bibirka, Bulandshahr, Uttar Pradesh-Pincode 245304</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactInformation;
