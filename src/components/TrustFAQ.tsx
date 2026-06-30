import React, { useState } from "react";
import { Star, ChevronDown, ChevronUp, CheckCircle, MessageSquare, ShieldAlert } from "lucide-react";

export default function TrustFAQ() {
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  const testimonials = [
    {
      name: "Funmi O.",
      location: "Kano State",
      text: "The delivery was extremely fast, took only 2 days to get to Kano. I opened the velvet gift box right in front of the delivery guy and everything was perfectly in place. Outstanding quality for ₦78,000!",
      rating: 5,
      date: "3 days ago"
    },
    {
      name: "Chinedu A.",
      location: "Garki, Abuja",
      text: "I was highly skeptical at first because of online scams. But pay on delivery made me order. They delivered to my office in Garki, I inspected the watch and accessories, tested the quartz movement before transferring the money on the spot. Highly recommended!",
      rating: 5,
      date: "1 week ago"
    },
    {
      name: "Alhaji Ibrahim",
      location: "Ikeja, Lagos",
      text: "This 7-piece set looks way more premium than its price. I wore the gold-accented quartz watch to a wedding in Lagos last week and got multiple questions about where I bought it. The included accessories are heavy and durable.",
      rating: 5,
      date: "2 weeks ago"
    }
  ];

  const faqs = [
    {
      question: "How long does delivery take to my city?",
      answer: `Our logistical partners operate premium express hubs. Standard transit durations are:
• Lagos / Abuja / Kano: 1 to 2 business days.
• Other State Capitals: 2 to 3 business days.
• Remote Localities: 3 to 4 business days.`
    },
    {
      question: "Can I open and inspect the box before making payment?",
      answer: "Absolutely! Our courier will hand you the package so you can inspect the pristine quality of watches and also 3 in 1 accessories. Once fully satisfied, you can pay via cash or bank transfer on the spot."
    },
    {
      question: "What is included exactly in the 7-Piece gift box?",
      answer: "Inside the luxurious mock-leather storage display box, you will find: 1x Elite Gold-Trimmed Quartz Wristwatch, 3x Curated High-Grade Metallic Fashion Bracelets, 1x Italian Craft Belt, 1x Premium Designer Matching Wallet, and 1x Classic UV-Protected Aviator Sunglasses."
    }
  ];

  const toggleAccordion = (index: number) => {
    setOpenAccordion((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FDFCFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-amber-600">
            Verified Customer Hub
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Verified Social Proof
          </h2>
          <div className="h-1 w-16 bg-amber-600 mx-auto mt-2" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((test, index) => (
            <div
              key={index}
              className="bg-white p-8 border border-slate-100 hover:border-amber-500/20 shadow-premium hover:shadow-lg transition-all rounded-2xl relative flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* 5 Stars */}
                <div className="flex gap-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="text-xs sm:text-sm text-slate-600 italic font-sans leading-relaxed">
                  "{test.text}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{test.name}</span>
                  <span className="text-slate-400 text-[11px] block">{test.location}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono font-semibold text-emerald-600 uppercase">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Buyer</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Delivery & Inspection FAQ section */}
        <div className="max-w-3xl mx-auto bg-slate-50 border border-slate-200/60 p-6 sm:p-10 rounded-3xl shadow-sm">
          <div className="text-center sm:text-left mb-8">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Delivery & Inspection Accordion FAQ
            </h3>
            <p className="text-xs text-slate-500 mt-1.5 font-sans">
              Have doubts about how we ship? Here are our precise guidelines.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openAccordion === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-100 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-premium"
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full flex justify-between items-center p-5 text-left font-display font-bold text-slate-800 hover:text-amber-600 text-sm sm:text-base transition-colors"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-amber-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {/* Expandable answer */}
                  <div
                    className={`transition-all duration-300 overflow-hidden ${
                      isOpen ? "max-h-64 border-t border-slate-100 p-5 bg-slate-50" : "max-h-0"
                    }`}
                  >
                    <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed whitespace-pre-line">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
