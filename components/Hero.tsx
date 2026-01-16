
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden group">
      <div className="flex min-h-[440px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-3xl items-start justify-end p-8 md:p-14 relative shadow-2xl transition-all duration-700 hover:shadow-primary/20" 
           style={{ 
             backgroundImage: 'linear-gradient(to top, rgba(10, 15, 20, 0.9) 0%, rgba(19, 127, 236, 0.4) 60%, rgba(0, 0, 0, 0.1) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAC9iNV3LcE9AeuS-DKBeoGWvu80R_QFeWJtqupU0Om9TEqxJqWK-LTPBiHLwAzrq5tGnd94Swt5PlPifYlxdBGZDAFiLMBdsXisnOfSQdactGCBtQT2mAXNADPhAQzOhqwem0-4jHX6hZlEMragh8N2qoGxpKpIFJjnMmgPafocF0MDqPIbn_4bkR4hQZOGgtOc4VoWLQMzk2jpRqSVtZD95wyBlWeCUvcD1y0AflULkW1vBBjorvv1G46mODpQhD_FZmsKXmgaQI")' 
           }}>
        
        {/* Animated Background Element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent blur-3xl opacity-50 group-hover:opacity-80 transition-opacity"></div>

        <div className="absolute top-8 left-8 bg-white/20 backdrop-blur-md border border-white/30 px-4 py-1.5 rounded-full text-white text-xs font-black uppercase tracking-[0.2em] shadow-lg">
          Daily Update
        </div>

        <div className="flex flex-col gap-5 text-left relative z-10 max-w-3xl">
          <h1 className="text-white text-4xl md:text-6xl font-black leading-[1.1] tracking-tighter drop-shadow-sm">
            Final Project <br/>Guidelines Released
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-medium leading-relaxed max-w-2xl drop-shadow-sm">
            The requirements for the Fall Term Research Project are now available in the Resource Center. Submit your initial topic for approval by Friday.
          </p>
        </div>

        <div className="flex gap-4 relative z-10">
          <button className="group/btn flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-8 bg-white text-[#0a0f14] text-base font-black leading-normal tracking-wide hover:bg-primary hover:text-white transition-all shadow-xl active:scale-95">
            <span className="flex items-center gap-2">
              Review Document
              <span className="material-symbols-outlined text-lg group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
            </span>
          </button>
          <button className="hidden sm:flex items-center justify-center size-14 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all">
            <span className="material-symbols-outlined">bookmark</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
