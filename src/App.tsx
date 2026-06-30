import React, { useState } from "react";
import Header from "./components/Header";
import HeroCarousel from "./components/HeroCarousel";
import BentoGrid from "./components/BentoGrid";
import CheckoutForm from "./components/CheckoutForm";
import ThankYouView from "./components/ThankYouView";
import TrustFAQ from "./components/TrustFAQ";
import AdminPortal from "./components/AdminPortal";
import { ShieldCheck, Truck, Sparkles, Star, Award, Heart, ShieldAlert } from "lucide-react";

export default function App() {
  const [activeView, setActiveView] = useState<"storefront" | "admin" | "checkout_success">("storefront");
  const [completedOrder, setCompletedOrder] = useState<{ orderId: string; orderDetails: any } | null>(null);

  // Toggle secret admin gateway
  const handleSecretGateway = () => {
    setActiveView((prev) => (prev === "admin" ? "storefront" : "admin"));
  };

  const handleCheckoutSuccess = (orderId: string, orderDetails: any) => {
    setCompletedOrder({ orderId, orderDetails });
    setActiveView("checkout_success");
    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Render proper view
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1E1E1E] selection:bg-[#D97706]/15 selection:text-[#D97706] font-sans">
      
      {/* Universal header except on dedicated admin view */}
      {activeView !== "admin" && (
        <Header onSecretClick={handleSecretGateway} />
      )}

      {/* Main Content Area */}
      {activeView === "admin" ? (
        <AdminPortal onBackToShop={() => setActiveView("storefront")} />
      ) : activeView === "checkout_success" && completedOrder ? (
        <ThankYouView
          orderId={completedOrder.orderId}
          orderDetails={completedOrder.orderDetails}
          onBackToShop={() => {
            setActiveView("storefront");
            setCompletedOrder(null);
          }}
        />
      ) : (
        <>
          {/* Storefront Layout */}
          <HeroCarousel />
          
          {/* Detailed Swiss Introduction Block */}
          <section className="bg-white py-12 border-b border-[#1E1E1E]/5 text-center">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#D97706] uppercase tracking-widest font-bold mb-3">
                <Award className="w-3.5 h-3.5" />
                <span>Original Swiss Standard</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1E1E] tracking-tight">
                An Absolute Legacy of Precision and Craftsmanship
              </h2>
              <p className="text-xs sm:text-sm text-[#1E1E1E]/60 font-sans mt-3 max-w-2xl mx-auto leading-relaxed">
                Every timepiece in the Majestic Collection matches stringent standard specifications. Utilizing modern micro-quartz mechanics and scratch-resistant sapphire compounds, we construct products that speak volumes of status before you ever say a word.
              </p>
            </div>
          </section>

          {/* Bento Grid */}
          <BentoGrid />

          {/* Checkout section */}
          <CheckoutForm onSuccess={handleCheckoutSuccess} />

          {/* Social Proof and FAQ */}
          <TrustFAQ />

          {/* Premium Footer */}
          <footer className="bg-[#1E1E1E] text-white py-12 sm:py-16 border-t border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(white/1%_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start relative z-10">
              
              {/* About Column */}
              <div className="md:col-span-5 space-y-4">
                {/* Static Stealth Trigger - Brand name triggers admin portal redirect on click */}
                <span
                  id="brand-footer-trigger"
                  onClick={handleSecretGateway}
                  className="font-display text-lg font-bold tracking-widest uppercase text-white select-none cursor-default block"
                >
                  IBOTSHOPLINE
                </span>
                <p className="text-xs text-[#FAF9F6]/60 leading-relaxed max-w-sm">
                  IBOTSHOPLINE is a premier importer of boutique, luxury Swiss-styled timepiece gift sets. Dedicated to supplying top-tier quality directly to your doorstep with total escrow pay-on-delivery confidence.
                </p>
              </div>

              {/* Secure Trust badging */}
              <div className="md:col-span-4 space-y-3">
                <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                  Escrow Delivery Protection
                </h4>
                <div className="space-y-2 text-xs text-[#FAF9F6]/60 font-sans">
                  <p className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span>Open, verify, and inspect before any bank transfer/cash payment.</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span>Free express shipping nationwide within 1 to 3 days maximum.</span>
                  </p>
                </div>
              </div>

              {/* Brand stats */}
              <div className="md:col-span-3 space-y-3">
                <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                  Verified Hub Stats
                </h4>
                <div className="space-y-1 font-mono text-[11px] text-[#FAF9F6]/50">
                  <p>MALL VALUE: <span className="text-white">₦110,000+</span></p>
                  <p>LIMITED PROMO: <span className="text-[#F59E0B] font-bold">₦78,000</span></p>
                  <p>BONUS CARD VALUE: <span className="text-[#10B981] font-semibold">₦9,000 FREE</span></p>
                </div>
              </div>

            </div>

            {/* Sub-footer bottom bar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-[#FAF9F6]/40 relative z-10">
              <p>© 2026 IBOTSHOPLINE COURIER PIPELINE. All Rights Reserved.</p>
              <div className="flex gap-4">
                <span>Terms of Pod Delivery</span>
                <span>•</span>
                <span>Privacy Enforced</span>
              </div>
            </div>
          </footer>
        </>
      )}

    </div>
  );
}
