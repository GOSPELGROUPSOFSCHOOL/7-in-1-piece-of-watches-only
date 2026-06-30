import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Clock, Shield, Award } from "lucide-react";
import mainImg from "../assets/images/majestic_gift_set_main_1782778490201.jpg";
import detailImg from "../assets/images/luxury_watch_close_up_1782778504179.jpg";
import lifestyleImg from "../assets/images/watch_lifestyle_accessories_1782778516443.jpg";

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: mainImg,
      title: "The Absolute Masterpiece",
      subtitle: "7-Piece Majestic Gift Set",
      desc: "An elite collection pairing our precision Swiss-inspired quartz timepiece with three handcrafted metallic bracelets, an Italian leather belt, premium matching wallet, and gold-trimmed classic sunglasses.",
    },
    {
      image: detailImg,
      title: "Precision Engineering",
      subtitle: "Uncompromising Quality",
      desc: "Featuring hard-wearing sapphire-coated scratch-resistant crystal glass, an accurate Japanese quartz movement, high-contrast markers, and gold metallic bezel finish designed to endure.",
    },
    {
      image: lifestyleImg,
      title: "Crafted for Influence",
      subtitle: "Perfect For Every Occasion",
      desc: "From corporate boardrooms to premium social functions, make a dramatic, high-trust visual statement. Fully adjustable ergonomic strap designed for absolute, light-weight comfort.",
    },
  ];

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Auto-play carousel every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FDFCFB] to-[#F1F5F9] py-12 lg:py-20 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Side: Exquisite Text Copy */}
        <div className="lg:col-span-5 space-y-6 sm:space-y-8 animate-fade-in text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 text-white font-mono text-[10px] uppercase tracking-wider rounded-none font-semibold">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            <span>Collection 2026 / Swiss Movement</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Luxury Men's <br className="hidden sm:inline" />
            <span className="text-amber-600">
              7-Piece Majestic
            </span> <br />
            Gift Watches Set
          </h1>

          <p className="text-sm sm:text-base text-slate-500 font-sans leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Elevate your presence with a complete ensemble of precision-crafted timepieces and matching accessories designed for the modern gentleman. Engineered to elevate your style instantly.
          </p>

          {/* Slashed Pricing Banner */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl border-l-4 border-amber-500 shadow-premium max-w-md mx-auto lg:mx-0 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl -mr-8 -mt-8" />
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] text-amber-500 uppercase tracking-widest font-semibold">Limited-Time Discount</p>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-amber-500">
                    ₦78,000
                  </span>
                  <span className="font-mono text-sm line-through text-slate-500">
                    ₦110,000
                  </span>
                </div>
                <p className="text-[10px] text-emerald-400 font-semibold mt-1 flex items-center gap-1">
                  ● Save ₦32,000 Today (Over 29% Off)
                </p>
              </div>
              <div className="bg-amber-500/15 p-3 rounded-xl border border-amber-500/30">
                <span className="font-display font-bold text-[9px] uppercase text-amber-500 tracking-wider block text-center">
                  MALL VALUE
                </span>
                <span className="font-mono font-bold text-xs text-[#FAF9F6] block text-center line-through">
                  ₦110k+
                </span>
              </div>
            </div>
          </div>

          {/* Dynamic Trust Features */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="text-sm font-semibold font-display text-slate-900 flex items-center gap-1 justify-center lg:justify-start">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                4.9/5
              </span>
              <span className="text-[11px] text-slate-400 font-sans mt-0.5">Verified Reviews</span>
            </div>
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left border-x border-slate-100 px-4">
              <span className="text-sm font-semibold font-display text-slate-900 flex items-center gap-1 justify-center lg:justify-start">
                <Clock className="w-4 h-4 text-amber-600" />
                1-3 Days
              </span>
              <span className="text-[11px] text-slate-400 font-sans mt-0.5">Express Delivery</span>
            </div>
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="text-sm font-semibold font-display text-slate-900 flex items-center gap-1 justify-center lg:justify-start">
                <Shield className="w-4 h-4 text-amber-600" />
                100% Secure
              </span>
              <span className="text-[11px] text-slate-400 font-sans mt-0.5">Cash on Delivery</span>
            </div>
          </div>

          <div className="pt-2 text-center lg:text-left">
            <button
              onClick={() => {
                const element = document.getElementById("order-form-section");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white font-display uppercase tracking-widest text-xs font-bold px-8 py-4 rounded-xl transition-all cursor-pointer shadow-lg shadow-amber-600/20"
            >
              Claim Special Offer & Order Now
            </button>
          </div>
        </div>

        {/* Right Side: Interactive Image Carousel */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="relative group w-full aspect-[4/3] bg-slate-900 overflow-hidden shadow-premium border border-slate-100 rounded-3xl">
            {/* Slides container */}
            <div className="absolute inset-0 w-full h-full">
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                    index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                >
                  {/* Image */}
                  <img
                    src={slide.image}
                    alt={slide.subtitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  {/* Soft Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Interactive Text Details inside slide */}
                  <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white">
                    <p className="font-mono text-xs uppercase tracking-wider text-amber-500 font-semibold">
                      {slide.subtitle}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold mt-1 text-white">
                      {slide.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-lg line-clamp-2">
                      {slide.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-amber-600 text-white p-2.5 sm:p-3 rounded-full backdrop-blur-sm transition-all border border-white/10"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 sm:w-6 h-5 sm:h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-amber-600 text-white p-2.5 sm:p-3 rounded-full backdrop-blur-sm transition-all border border-white/10"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 sm:w-6 h-5 sm:h-6" />
            </button>

            {/* Slide Indicators */}
            <div className="absolute top-4 right-4 z-20 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1 font-mono text-[10px] sm:text-xs text-white rounded-full">
              {currentSlide + 1} / {slides.length}
            </div>
          </div>

          {/* Dots controller */}
          <div className="flex justify-center gap-3 mt-4">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3.5 h-1.5 transition-all duration-300 ${
                  index === currentSlide ? "bg-amber-600 w-8" : "bg-slate-200"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
