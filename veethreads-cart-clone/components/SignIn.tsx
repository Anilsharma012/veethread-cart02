
import React from 'react';

interface SignInProps {
  onBack: () => void;
  onNavigate: (view: string) => void;
}

const SignIn: React.FC<SignInProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#f9f9f9] flex flex-col items-center justify-center font-['Inter',sans-serif] px-4 py-12 animate-fade-in">
      {/* Sign In Card */}
      <div className="w-full max-w-[440px] bg-white rounded-[20px] shadow-[0_4px_30px_rgba(0,0,0,0.03)] p-8 md:p-12 border border-gray-100 flex flex-col items-center">
        
        {/* Logo */}
        <div className="flex flex-col items-center mb-10 cursor-pointer" onClick={() => onNavigate('home')}>
          <div className="mb-[-2px]">
            <svg width="42" height="28" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 5L25 35L40 5" stroke="black" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M25 5L40 35L55 5" stroke="black" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="text-[28px] font-black tracking-[-0.02em] text-black uppercase leading-tight">Veethreads</h1>
        </div>

        {/* Header Text */}
        <div className="w-full text-left mb-8">
          <h2 className="text-[26px] font-bold text-black mb-2 tracking-tight">Sign in</h2>
          <p className="text-[15px] text-gray-500 font-normal">Sign in or create an account</p>
        </div>

        {/* Shop Pay Button */}
        <button className="w-full bg-[#5a31f4] hover:bg-[#4a26d1] text-white py-4 px-6 rounded-[12px] font-medium text-[17px] flex items-center justify-center gap-2 transition-all active:scale-[0.98] mb-8">
          Continue with <span className="font-bold italic flex items-baseline">sh<span className="text-[19px] leading-none not-italic font-black -ml-[1px]">o</span>p</span>
        </button>

        {/* Divider */}
        <div className="w-full flex items-center gap-4 mb-8">
          <div className="flex-1 h-[1px] bg-gray-100"></div>
          <span className="text-gray-400 text-[14px] font-normal">or</span>
          <div className="flex-1 h-[1px] bg-gray-100"></div>
        </div>

        {/* Email Form */}
        <div className="w-full space-y-4">
          <div className="relative group">
            <input 
              type="email" 
              placeholder="Email" 
              className="w-full border-[1.5px] border-[#0c3b0e] rounded-[10px] py-4 px-5 text-[16px] outline-none transition-all placeholder:text-gray-400 focus:ring-1 focus:ring-[#0c3b0e]"
            />
          </div>
          
          <button className="w-full bg-[#ff0000] hover:bg-red-700 text-white py-4 px-6 rounded-[10px] font-bold text-[17px] transition-all active:scale-[0.98] shadow-lg shadow-red-500/10">
            Continue
          </button>
        </div>
      </div>

      {/* Footer Links */}
      <div className="mt-12 flex items-center gap-6">
        <a href="#" className="text-[14px] font-medium text-[#1c6433] hover:underline">Privacy policy</a>
        <a href="#" className="text-[14px] font-medium text-[#1c6433] hover:underline">Terms of service</a>
      </div>
    </div>
  );
};

export default SignIn;
