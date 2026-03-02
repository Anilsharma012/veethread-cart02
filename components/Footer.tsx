
import React from 'react';

const Footer: React.FC = () => {
  const SocialIcons = ({ className = "" }: { className?: string }) => (
    <div className={`flex gap-4 ${className}`}>
      <a href="#" className="text-white hover:text-gray-300 transition-colors">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
      </a>
      <a href="#" className="text-white hover:text-gray-300 transition-colors">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.411-5.986 1.411-5.986s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.259 7.929-7.259 4.164 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.607 0 11.985-5.365 11.985-11.987C23.992 5.368 18.623 0 12.017 0z"/></svg>
      </a>
      <a href="#" className="text-white hover:text-gray-300 transition-colors">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.668-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
      </a>
    </div>
  );

  return (
    <footer className="bg-[#1a1a1a] text-[#f5f5f5] font-['Inter',sans-serif]">
      {/* Social Media Top Bar */}
      <div className="border-b border-gray-800 py-5 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1400px] mx-auto flex justify-between items-center">
          <span className="text-[18px] md:text-[22px] font-normal text-white">Social Media!</span>
          <SocialIcons />
        </div>
      </div>

      <div className="pt-16 pb-8 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Contact Us Section */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            <h5 className="text-[14px] font-bold text-white uppercase tracking-[0.2em]">CONTACT US</h5>
            <div className="flex flex-col gap-5">
              <a href="mailto:abdvikashtomar@gmail.com" className="flex items-center gap-4 text-[14px] text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0l-10.5 7.031-10.5-7.031" />
                </svg>
                abdvikashtomar@gmail.com
              </a>
              <a href="tel:9528583327" className="flex items-center gap-4 text-[14px] text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                9528583327
              </a>
            </div>
            <div className="mt-2">
              <h6 className="text-[13px] font-bold text-white uppercase tracking-[0.2em] mb-5">SOCIAL MEDIA!</h6>
              <SocialIcons />
            </div>
          </div>

          {/* Policies Section */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <h5 className="text-[14px] font-bold text-white uppercase tracking-[0.2em]">POLICIES</h5>
            <ul className="flex flex-col gap-5 text-[14px] text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Information</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">News</a></li>
            </ul>
          </div>

          {/* Our Story Section */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <h5 className="text-[14px] font-bold text-white uppercase tracking-[0.2em]">OUR STORY</h5>
            <div className="text-[14px] leading-[1.8] text-gray-400 flex flex-col gap-10">
              <p>
                Veethreads Became More Than Just A Brand; It Became A Beacon Of Hope And Opportunity For The Women Of Their Village. Mansi And Vikash Opened Their Doors To These Women, Teaching Them The Art Of Hand Embroidery And Providing Them With A Platform To Showcase Their Skills To The World.
              </p>
              <p>
                With Every Purchase From Veethreads, Customers Become Part Of This Heartwarming Story, Contributing To A Brighter Future For The Women Artisans Who Breathe Life Into Each Hand-Embroidered Masterpiece.
              </p>
              
              <div className="flex flex-col gap-8 pt-2">
                <a href="tel:9528583327" className="flex items-center gap-4 text-[14px] text-white font-bold hover:opacity-80 transition-opacity">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  9528583327
                </a>
                <div>
                  <h6 className="text-[13px] font-bold text-white uppercase tracking-[0.2em] mb-5">SOCIAL MEDIA!</h6>
                  <SocialIcons />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] text-gray-500 uppercase tracking-[0.1em]">
            Copyright © 2026 Vee Threads | Powered by Shopify | Powered by Debutify
          </p>
          <div className="bg-white px-3 py-1.5 rounded-sm shadow-sm opacity-90">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
