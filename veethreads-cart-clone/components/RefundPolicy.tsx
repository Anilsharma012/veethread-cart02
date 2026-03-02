
import React, { useEffect } from 'react';

interface Props {
    onNavigate: (view: string) => void;
}

const RefundPolicy: React.FC<Props> = ({ onNavigate }) => {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    return (
        <div className="bg-white min-h-screen font-['Montserrat',sans-serif] pt-10 pb-20 px-6 md:px-12 lg:px-24">
            <div className="max-w-[800px] mx-auto">
                <h1 className="text-[32px] md:text-[40px] font-semibold text-[#1a1a1a] mb-12 text-center md:text-left">Refund policy</h1>

                <div className="space-y-8 text-[15px] md:text-[17px] leading-relaxed text-black font-medium">
                    <p>
                        We have a 30-day return policy, which means you have 30 days after receiving your item to request a return.
                    </p>

                    <p>
                        To be eligible for a return, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging. You’ll also need the receipt or proof of purchase.
                    </p>

                    <p>
                        To start a return, you can contact us at <a href="mailto:abdvikashtomar@gmail.com" className="text-[#0d4d29] font-medium underline">abdvikashtomar@gmail.com</a> , <a href="tel:7466948253" className="text-[#0d4d29] font-medium underline">7466948253</a>
                    </p>

                    <p>
                        If your return is accepted, we’ll send you a return shipping label, as well as instructions on how and where to send your package. Items sent back to us without first requesting a return will not be accepted.
                    </p>

                    <p>
                        You can always contact us for any return question at <a href="mailto:abdvikashtomar@gmail.com" className="text-[#0d4d29] font-medium underline">abdvikashtomar@gmail.com</a>.
                    </p>

                    <div className="pt-8">
                        <h2 className="text-[20px] md:text-[24px] font-bold text-[#1a1a1a] mb-4">Damages and issues</h2>
                        <p>
                            Please inspect your order upon reception and contact us immediately if the item is defective, damaged or if you receive the wrong item, so that we can evaluate the issue and make it right.
                        </p>
                    </div>

                    <div className="pt-8">
                        <h2 className="text-[20px] md:text-[24px] font-bold text-[#1a1a1a] mb-4">Exchanges</h2>
                        <p>
                            The fastest way to ensure you get what you want is to return the item you have, and once the return is accepted, make a separate purchase for the new item.
                        </p>
                    </div>

                    <div className="pt-8">
                        <h2 className="text-[20px] md:text-[24px] font-bold text-[#1a1a1a] mb-4">European Union 14 day cooling off period</h2>
                        <p>
                            Notwithstanding the above, if the merchandise is being shipped into the European Union, you have the right to cancel or return your order within 14 days, for any reason and without a justification. As above, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging. You’ll also need the receipt or proof of purchase.
                        </p>
                    </div>

                    <div className="pt-8">
                        <h2 className="text-[20px] md:text-[24px] font-bold text-[#1a1a1a] mb-4">Refunds</h2>
                        <p>
                            We will notify you once we’ve received and inspected your return, and let you know if the refund was approved or not. If approved, you’ll be automatically refunded on your original payment method within 10 business days. Please remember it can take some time for your bank or credit card company to process and post the refund too.
                        </p>
                        <p className="mt-4">
                            If more than 15 business days have passed since we’ve approved your return, please contact us at <a href="mailto:abdvikashtomar@gmail.com" className="text-[#0d4d29] font-medium underline">abdvikashtomar@gmail.com</a> and <a href="tel:7466948253" className="text-[#0d4d29] font-medium underline">7466948253</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RefundPolicy;
