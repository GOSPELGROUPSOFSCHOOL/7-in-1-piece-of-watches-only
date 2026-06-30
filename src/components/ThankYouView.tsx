import React from "react";
import { motion } from "motion/react";
import { 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Calendar, 
  ShoppingBag, 
  ShieldCheck, 
  MessageSquare,
  ArrowRight
} from "lucide-react";

interface ThankYouViewProps {
  orderId: string;
  orderDetails: {
    customerName: string;
    phone: string;
    whatsapp?: string;
    address: string;
    city: string;
    state: string;
    price: number;
  };
  onBackToShop: () => void;
}

export default function ThankYouView({ orderId, orderDetails, onBackToShop }: ThankYouViewProps) {
  // Checklist for delivery expectations
  const checklistSteps = [
    {
      title: "Immediate Phone Confirmation",
      desc: "Our customer service will phone you within 2-4 hours to confirm your active shipping request and coordinates."
    },
    {
      title: "Pristine Packaging & Giveaway Check",
      desc: "Our quality team will pack your 7-Piece watch set and guarantee the ₦9,000 heavyweight giveaway gift is inside."
    },
    {
      title: "Direct Logistics Dispatch",
      desc: "Dispatched straight to our registered express courier agents in your city capital (Lagos, Abuja, Kano, etc)."
    },
    {
      title: "Inspection & Collection",
      desc: "Once physically hand-delivered, open, verify the luxurious components, and perform cash or bank transfer."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFCFB] py-12 sm:py-16 flex flex-col justify-center items-center">
      <div className="max-w-3xl w-full px-4 sm:px-6">
        
        {/* Animated Card Outer container */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white border border-slate-100 shadow-premium p-6 sm:p-10 relative overflow-hidden rounded-3xl"
        >
          {/* Accent header indicator */}
          <div className="absolute top-0 inset-x-0 h-2 bg-amber-500" />

          {/* Success Header */}
          <div className="text-center space-y-3 pb-8 border-b border-slate-100">
            <div className="inline-flex items-center justify-center bg-emerald-50 text-emerald-600 p-4 rounded-full mb-2">
              <CheckCircle2 className="w-12 h-12 stroke-2" />
            </div>
            <p className="font-mono text-xs font-bold text-amber-600 uppercase tracking-widest">
              ORDER RECEIVED SUCCESSFULLY
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
              Thank You for Your Order!
            </h1>
            <p className="text-sm text-slate-500 max-w-lg mx-auto">
              Your request has been routed directly to our priority shipping center. No deposit required.
            </p>
          </div>

          {/* Order Details Display Block */}
          <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-slate-100">
            <div className="md:col-span-5 space-y-4">
              <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-sm border border-slate-800">
                <p className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">ORDER TRACKING ID</p>
                <p className="font-mono text-xl sm:text-2xl font-black text-amber-500 tracking-wider mt-1">
                  {orderId}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-3">
                <h4 className="font-display text-xs font-bold uppercase text-slate-800 tracking-wider">
                  Payment Summary
                </h4>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Total Amount:</span>
                  <strong className="font-mono text-sm text-amber-600">₦{orderDetails.price.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Method:</span>
                  <span className="font-semibold text-emerald-700">Cash / Transfer on Delivery</span>
                </div>
              </div>
            </div>

            {/* Customer Credentials Summary */}
            <div className="md:col-span-7 space-y-4">
              <h3 className="font-display text-xs font-bold uppercase text-slate-800 tracking-wider">
                Recipient Delivery Credentials
              </h3>
              
              <div className="space-y-3 text-sm font-sans text-slate-700">
                <div className="flex items-start gap-3">
                  <ShoppingBag className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs text-slate-400 block">Customer Name</span>
                    <strong className="font-semibold">{orderDetails.customerName}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-xs text-slate-400 block">Delivery Phone</span>
                      <strong className="font-semibold font-mono">{orderDetails.phone}</strong>
                    </div>
                  </div>
                  {orderDetails.whatsapp && (
                    <div className="flex items-start gap-3">
                      <MessageSquare className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                      <div>
                        <span className="text-xs text-slate-400 block">WhatsApp Phone</span>
                        <strong className="font-semibold font-mono">{orderDetails.whatsapp}</strong>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs text-slate-400 block">Shipping Location</span>
                    <strong className="font-semibold text-slate-800">
                      {orderDetails.address}, {orderDetails.city}, {orderDetails.state} State
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Expectation Timeline/Checklist */}
          <div className="py-8 space-y-6">
            <h3 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wider text-center sm:text-left">
              What Happens Next? (Delivery Expectations)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {checklistSteps.map((step, idx) => (
                <div key={idx} className="flex gap-3.5 bg-slate-50 p-4 border border-slate-100 rounded-2xl hover:border-amber-500/15 transition-all">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-amber-500/10 text-amber-600 font-mono text-xs font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-display text-xs font-bold text-slate-800 tracking-tight">
                      {step.title}
                    </h5>
                    <p className="text-[11px] text-slate-500 font-sans leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={onBackToShop}
              className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white font-display uppercase tracking-widest text-xs font-bold py-4 px-8 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-amber-600/10"
            >
              <span>Return to Showcase</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            
            <a
              href={`https://wa.me/2348012345678?text=Hello%20IBOTSHOPLINE,%20I%20just%20placed%20an%20order%20for%20the%207-Piece%20Majestic%20Watch%20Set.%20My%20Order%20ID%20is%20${orderId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto border border-slate-200 hover:border-amber-600 text-slate-700 hover:text-amber-600 font-display uppercase tracking-widest text-xs font-bold py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4.5 h-4.5 text-[#10B981]" />
              <span>Speed up via WhatsApp</span>
            </a>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
