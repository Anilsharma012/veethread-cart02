import React from 'react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const SocialIcons = ({ className = "" }: { className?: string }) => (
    <div className={`flex gap-3 ${className}`}>
      <a href="#" className="text-white hover:opacity-70 transition-opacity">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.3 2h-1.7v5H11v-5H9v-2h2V8.2c0-1.855 1.14-2.8 2.8-2.8.8 0 1.5.06 1.7.08V8z" /></svg>
      </a>
      <a href="#" className="text-white hover:opacity-70 transition-opacity">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.403.04-3.438.216-.933 1.393-5.908 1.393-5.908s-.356-.71-.356-1.758c0-1.648.956-2.879 2.146-2.879 1.01 0 1.5.76 1.5 1.671 0 1.017-.648 2.537-.98 3.948-.28 1.18.59 2.14 1.76 2.14 2.112 0 3.733-2.227 3.733-5.441 0-2.844-2.043-4.832-4.962-4.832-3.38 0-5.362 2.535-5.362 5.155 0 1.02.393 2.115.884 2.71.1.12.11.225.08.34l-.33 1.346c-.05.22-.17.266-.4.16-1.48-.69-2.41-2.86-2.41-4.6 0-3.746 2.72-7.185 7.85-7.185 4.12 0 7.32 2.936 7.32 6.86 0 4.1-2.58 7.39-6.16 7.39-1.2 0-2.34-.62-2.72-1.36l-.74 2.82c-.27 1.03-.99 2.33-1.48 3.11 1.11.34 2.29.53 3.52.53 6.627 0 12-5.373 12-12S18.627 0 12 0z" /></svg>
      </a>
      <a href="#" className="text-white hover:opacity-70 transition-opacity">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C8.74 0 8.33.015 7.05.073c-4.358.2-6.78 2.622-6.98 6.98C.015 8.33 0 8.74 0 12s.015 12.01 12.01 12.01c3.27 0 3.67-.015 4.95-.073 4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.015 15.26 0 12 0zm0 2.16c3.2 0 3.58.01 4.85.07 2.97.14 4.14 1.3 4.28 4.28.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.14 2.97-1.3 4.14-4.28 4.28-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-2.97-.14-4.14-1.3-4.28-4.28-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.14-2.97 1.3-4.14 4.28-4.28 1.27-.06 1.65-.07 4.85-.07zM12 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zm0 10.16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z" /></svg>
      </a>
    </div>
  );

  return (
    <footer className="bg-[#1a1d23] text-white font-['Montserrat',sans-serif]">
      {/* Top Header Bar */}
      <div className="border-b border-white/20 py-4 px-6 md:px-12 lg:px-16">
        <div className="max-w-[1760px] mx-auto flex justify-between items-center">
          <span className="text-[14px] md:text-[16px] font-normal tracking-tight">Social Media!</span>
          <SocialIcons />
        </div>
      </div>

      <div className="pt-20 pb-12 px-6 md:px-12 lg:px-16">
        <div className="max-w-[1760px] mx-auto">
          {/* Top Grid: Contact and Policies */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24 mb-16">

            {/* Contact Us column */}
            <div className="flex flex-col gap-6">
              <h5 className="text-[16px] font-normal mb-2">Contact Us</h5>
              <div className="flex flex-col gap-4">
                <a href="mailto:abdvikashtomar@gmail.com" className="flex items-center gap-3">
                  <svg className="w-5 h-5 shrink-0 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <span className="text-[14px] font-normal">abdvikashtomar@gmail.com</span>
                </a>
                <a href="tel:9528583327" className="flex items-center gap-3">
                  <svg className="w-5 h-5 shrink-0 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <span className="text-[14px] font-normal">9528583327</span>
                </a>
              </div>
              <div className="mt-4">
                <p className="text-[14px] font-normal mb-4">Social Media!</p>
                <SocialIcons />
              </div>
            </div>

            {/* Policies column */}
            <div className="flex flex-col gap-6">
              <h5 className="text-[16px] font-normal mb-2">Policies</h5>
              <ul className="flex flex-col gap-4 text-[14px] font-normal">
                <li><button onClick={() => onNavigate('refund-policy')} className="hover:opacity-70 transition-colors cursor-pointer text-left">Refund Policy</button></li>
                <li><button onClick={() => onNavigate('contact-info')} className="hover:opacity-70 transition-colors cursor-pointer text-left">Contact Information</button></li>
                <li><button onClick={() => onNavigate('privacy-policy')} className="hover:opacity-70 transition-colors cursor-pointer text-left">Privacy Policy</button></li>
                <li><button onClick={() => onNavigate('terms-of-service')} className="hover:opacity-70 transition-colors cursor-pointer text-left">Terms of Service</button></li>
                <li><button onClick={() => onNavigate('news')} className="hover:opacity-70 transition-colors cursor-pointer text-left">News</button></li>
              </ul>
            </div>
          </div>

          {/* Full-width OUR STORY section */}
          <div className="border-t border-white/20 pt-16 mb-16">
            <h5 className="text-[16px] font-normal mb-8 uppercase tracking-tight">OUR STORY</h5>
            <div className="max-w-[850px] space-y-8">
              <p className="text-[14px] font-normal leading-relaxed text-gray-200">
                Veethreads Became More Than Just A Brand; It Became A Beacon Of Hope And Opportunity For The Women Of Their Village. Mansi And Vikash Opened Their Doors To These Women, Teaching Them The Art Of Hand Embroidery And Providing Them With A Platform To Showcase Their Skills To The World.
              </p>
              <p className="text-[14px] font-normal leading-relaxed text-gray-200">
                With Every Purchase From Veethreads, Customers Become Part Of This Heartwarming Story, Contributing To A Brighter Future For The Women Artisans Who Breathe Life Into Each Hand-Embroidered Masterpiece.
              </p>
              <div className="flex flex-col gap-8 pt-4">
                <a href="tel:9528583327" className="flex items-center gap-3">
                  <svg className="w-5 h-5 shrink-0 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <span className="text-[14px] font-normal">9528583327</span>
                </a>
                <div>
                  <p className="text-[14px] font-normal mb-4">Social Media!</p>
                  <SocialIcons />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Separator line and copyright bar */}
        <div className="border-t border-white/20 pt-10">
          <div className="max-w-[1760px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[11px] font-normal text-gray-400">
              Copyright © 2026 Vee Threads | Powered by Shopify | Powered by Debutify
            </p>
            <div className="flex items-center">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
                alt="PayPal"
                className="h-5"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
