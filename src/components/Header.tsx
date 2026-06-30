import React from "react";
import { ShieldCheck, Truck, Sparkles } from "lucide-react";

interface HeaderProps {
  onSecretClick: () => void;
}

export default function Header({ onSecretClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-[#FDFCFB]/95 backdrop-blur-md border-b border-slate-100 transition-all">
      {/* High-Trust Top bar */}
      <div className="bg-[#0F172A] text-[#FDFCFB] text-[10px] font-mono py-2 px-4 flex justify-between items-center overflow-x-auto whitespace-nowrap gap-6">
        <div className="flex items-center gap-1.5 mx-auto sm:mx-0">
          <Truck className="w-3.5 h-3.5 text-amber-500" />
          <span className="tracking-wider">FREE DELIVERY NATIONWIDE</span>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 mx-auto">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          <span className="tracking-wider">LIMITED STOCK OFFER (₦78,000 ONLY)</span>
        </div>
        <div className="flex items-center gap-1.5 mx-auto sm:mx-0">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
          <span className="tracking-wider">PAY ON DELIVERY & INSPECT BOX</span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex justify-between items-center">
        {/* Secret Admin Portal Gateway on Brand Name */}
        <div className="flex items-center">
          {/* Static text trigger, no hover pointer, no color shift, no title */}
          <span
            id="brand-header-trigger"
            onClick={onSecretClick}
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] select-none cursor-default"
          >
            IBOTSHOPLINE
          </span>
        </div>

        {/* High Trust Badges on the right */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
            <span className="font-mono text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
              14 Sets Left Today
            </span>
          </div>
          <button
            onClick={() => {
              const element = document.getElementById("order-form-section");
              if (element) {
                element.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-semibold font-display uppercase tracking-widest px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl transition-all shadow-md shadow-amber-600/10 cursor-pointer"
          >
            Order Now
          </button>
        </div>
      </div>
    </header>
  );
}
