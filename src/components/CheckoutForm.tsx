import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { CheckCircle, Loader2, Sparkles, ShieldCheck, HelpCircle } from "lucide-react";

interface CheckoutFormProps {
  onSuccess: (orderId: string, orderDetails: any) => void;
}

export default function CheckoutForm({ onSuccess }: CheckoutFormProps) {
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    whatsapp: "",
    address: "",
    city: "",
    state: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateOrderId = () => {
    const numbers = "0123456789";
    let code = "";
    for (let i = 0; i < 4; i++) {
      code += numbers.charAt(Math.floor(Math.random() * numbers.length));
    }
    return `IBSL-${code}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validate fields
    if (!formData.customerName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!formData.phone.trim()) {
      setError("Please enter your delivery phone number.");
      return;
    }
    if (!formData.address.trim()) {
      setError("Please enter your accurate delivery address.");
      return;
    }
    if (!formData.city.trim()) {
      setError("Please enter your city.");
      return;
    }
    if (!formData.state.trim()) {
      setError("Please enter your state.");
      return;
    }

    setLoading(true);
    const generatedId = generateOrderId();
    const orderRecord = {
      orderId: generatedId,
      customerName: formData.customerName.trim(),
      phone: formData.phone.trim(),
      whatsapp: formData.whatsapp.trim() || "",
      address: formData.address.trim(),
      city: formData.city.trim(),
      state: formData.state.trim(),
      price: 78000,
      status: "Pending",
      timestamp: Date.now()
    };

    try {
      // Sync with Firestore
      await addDoc(collection(db, "orders"), orderRecord);
      
      // Trigger success callback
      onSuccess(generatedId, orderRecord);
    } catch (err: any) {
      console.error("Firebase write error:", err);
      setError("Failed to place order. Please check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="order-form-section" className="py-16 sm:py-24 bg-[#F1F5F9] border-y border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Banner Announcement */}
        <div className="bg-slate-900 text-white p-6 mb-10 text-center relative overflow-hidden rounded-2xl shadow-premium">
          <div className="absolute top-0 left-0 w-2 h-full bg-amber-500" />
          <p className="font-mono text-[10px] text-amber-500 uppercase tracking-widest font-bold">Secure Delivery Pipeline</p>
          <h2 className="font-display text-xl sm:text-2xl font-bold mt-1">Direct-To-Courier Order Form</h2>
          <p className="text-xs text-slate-300 font-sans mt-2">
            No upfront payment required. Complete the form below, inspect your set on delivery, and pay when satisfied.
          </p>
        </div>

        {/* Main checkout wrapper */}
        <div className="bg-white border border-slate-100 shadow-premium p-6 sm:p-10 rounded-3xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Form Column */}
            <form onSubmit={handleSubmit} className="space-y-6 md:col-span-7">
              {error && (
                <div className="bg-rose-50 border-l-4 border-rose-600 text-rose-800 p-4 text-xs font-mono rounded-r-xl">
                  {error}
                </div>
              )}

              <div>
                <label className="block font-display text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Full Name <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="e.g. Funmi Olorunfemi"
                  className="w-full bg-slate-50 border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all rounded-xl text-slate-900 placeholder:text-slate-400"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-display text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Delivery Phone Number <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 08012345678"
                    className="w-full bg-slate-50 border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all rounded-xl text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
                <div>
                  <label className="block font-display text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    WhatsApp Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="e.g. 08012345678"
                    className="w-full bg-slate-50 border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all rounded-xl text-slate-900 placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <label className="block font-display text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Complete Delivery Address <span className="text-rose-600">*</span>
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Please state house number, street name, and prominent landmark"
                  className="w-full bg-slate-50 border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all rounded-xl text-slate-900 placeholder:text-slate-400"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-display text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    City <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Garki"
                    className="w-full bg-slate-50 border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all rounded-xl text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
                <div>
                  <label className="block font-display text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    State <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="e.g. Abuja"
                    className="w-full bg-slate-50 border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all rounded-xl text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-amber-600 hover:bg-amber-700 disabled:bg-amber-600/70 text-white font-display uppercase tracking-widest text-sm font-bold py-4 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-amber-600/20"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Processing Order...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      <span>Place Order - Pay on Delivery</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Receipt Summary Column */}
            <div className="md:col-span-5 bg-white border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-8 flex flex-col justify-between">
              <div className="space-y-6">
                <h3 className="font-display text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-3">
                  Your Order Invoice
                </h3>

                <div className="space-y-4">
                  <div className="flex justify-between items-start text-xs sm:text-sm">
                    <div>
                      <p className="font-bold text-slate-800">Majestic Luxury Watch Set</p>
                      <p className="text-slate-500 text-xs mt-0.5">7-Piece Complete Gift Box</p>
                    </div>
                    <span className="font-mono font-semibold text-slate-800">₦78,000</span>
                  </div>

                  <div className="flex justify-between items-center text-xs sm:text-sm text-emerald-600 font-semibold">
                    <span>Exclusive Bonus Add-on</span>
                    <span className="font-mono">FREE (₦9,000 Value)</span>
                  </div>

                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-slate-500">Shipping & Delivery</span>
                    <span className="font-mono text-emerald-600 uppercase tracking-wider font-semibold">FREE</span>
                  </div>
                </div>

                <div className="border-t border-dashed border-slate-200 pt-4 flex justify-between items-center">
                  <span className="font-display text-sm font-bold text-slate-800 uppercase tracking-wide">
                    Amount Payable
                  </span>
                  <span className="font-display text-2xl font-black text-amber-600">
                    ₦78,000
                  </span>
                </div>
              </div>

              <div className="bg-slate-900 text-white p-5 mt-8 space-y-3 rounded-2xl shadow-sm border border-slate-800">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-500">
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  <span>PAY ON DELIVERY GUARANTEE</span>
                </div>
                <p className="text-[11px] text-slate-300 font-sans leading-normal">
                  Our courier service operates across Nigeria. You are only required to pay when the package is delivered to you and physically inspected. Cash or transfer accepted.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
