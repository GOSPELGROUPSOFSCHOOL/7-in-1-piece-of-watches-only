import React from "react";
import { 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  Sliders, 
  Layers, 
  Feather, 
  Eye, 
  Briefcase, 
  CheckCircle,
  Gem,
  Gift
} from "lucide-react";

export default function BentoGrid() {
  const features = [
    {
      title: "Elegant Luxury Design",
      description: "Turn heads wherever you go with a sophisticated timepiece that adds a touch of class to both casual and formal outfits.",
      icon: Sparkles,
      badgeColor: "bg-amber-50 text-amber-700 border border-amber-100"
    },
    {
      title: "Precision Quartz Movement",
      description: "Enjoy accurate and dependable timekeeping powered by a high-quality quartz movement that keeps you on schedule every day.",
      icon: Clock,
      badgeColor: "bg-slate-50 text-slate-800 border border-slate-100"
    },
    {
      title: "Premium Durable Construction",
      description: "Built with quality materials to withstand daily wear while maintaining its stylish appearance for years to come.",
      icon: ShieldCheck,
      badgeColor: "bg-slate-50 text-slate-800 border border-slate-100"
    },
    {
      title: "Comfortable Adjustable Strap",
      description: "Designed with an ergonomic, adjustable strap that provides a secure and comfortable fit for all-day wear.",
      icon: Sliders,
      badgeColor: "bg-slate-50 text-slate-800 border border-slate-100"
    },
    {
      title: "Scratch-Resistant Glass",
      description: "The durable watch crystal helps protect the dial from scratches, keeping your watch looking new for longer.",
      icon: Layers,
      badgeColor: "bg-slate-50 text-slate-800 border border-slate-100"
    },
    {
      title: "Lightweight & Comfortable",
      description: "Engineered to be lightweight, allowing you to wear it throughout the day without discomfort or wrist fatigue.",
      icon: Feather,
      badgeColor: "bg-slate-50 text-slate-800 border border-slate-100"
    },
    {
      title: "Easy-to-Read Display",
      description: "Features a clear, well-designed dial with bold markers, making it effortless to check the time at a glance.",
      icon: Eye,
      badgeColor: "bg-slate-50 text-slate-800 border border-slate-100"
    },
    {
      title: "Perfect for Every Occasion",
      description: "Whether you're attending a business meeting, party, wedding, or simply going out, this watch complements every style and occasion.",
      icon: Briefcase,
      badgeColor: "bg-slate-50 text-slate-800 border border-slate-100"
    },
    {
      title: "Exceptional Value for Money",
      description: "Get the premium appearance and reliable performance of a luxury watch without paying a premium price—making it an excellent choice for yourself or as a thoughtful gift.",
      icon: Gem,
      badgeColor: "bg-amber-50 text-amber-700 border border-amber-100"
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FDFCFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-amber-600">
            Engineered to Perfection
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            Masterpiece Engineering
          </h2>
          <div className="h-1 w-20 bg-amber-600 mx-auto mt-2" />
          <p className="text-sm sm:text-base text-slate-500 font-sans leading-relaxed">
            Every millimeter of this luxury set has been crafted to satisfy the demanding standards of modern gentlemen. Discover the distinct advantages of owning the Majestic Series.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feat, index) => {
            const IconComponent = feat.icon;
            return (
              <div
                key={index}
                className="group relative bg-white border border-slate-100 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-premium overflow-hidden flex flex-col justify-between"
              >
                {/* Background faint geometric accent */}
                <div className="absolute right-0 bottom-0 w-24 h-24 bg-amber-500/3 rounded-full blur-xl group-hover:bg-amber-500/5 transition-all" />

                <div>
                  {/* Badge & Icon */}
                  <div className={`inline-flex items-center justify-center p-3 mb-6 transition-all rounded-xl group-hover:scale-110 ${feat.badgeColor}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Feature Title */}
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    {feat.title}
                  </h3>

                  {/* Feature Description */}
                  <p className="text-xs sm:text-sm text-slate-500 font-sans mt-3 leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold group-hover:text-amber-600 transition-colors">
                  <CheckCircle className="w-3 h-3 text-emerald-500" />
                  <span>Verified Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Heavyweight Gift Added Bonus Card */}
        <div className="mt-12 sm:mt-16 bg-slate-900 border border-slate-800 text-white p-8 sm:p-12 rounded-3xl relative overflow-hidden group shadow-premium">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-700" />
          <div className="absolute left-0 bottom-0 w-64 h-64 bg-amber-500/5 rounded-full blur-2xl -ml-24 -mb-24" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/15 border border-amber-500/30 text-amber-500 font-mono text-[10px] uppercase tracking-wider font-semibold rounded-none">
                <Gift className="w-4 h-4 animate-bounce text-amber-500" />
                <span>EXCLUSIVE BONUS ADD-ON</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Heavyweight Gift Added Bonus inside the Box!
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed max-w-2xl">
                Every order placed today receives a premium, limited-batch curated giveaway accessory card valued at <strong className="text-amber-500 font-semibold">₦9,000</strong> completely free! Handpackaged inside your luxurious 7-piece leather box as a gesture of appreciation. No hidden charges.
              </p>
            </div>
            
            <div className="lg:col-span-4 flex flex-col justify-center items-center lg:items-end">
              <div className="bg-slate-800/50 border border-slate-700/50 p-6 text-center w-full max-w-sm rounded-2xl">
                <p className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">Added Bonus Value</p>
                <div className="font-display text-4xl font-bold text-amber-500 mt-1">₦9,000</div>
                <div className="text-[10px] font-mono text-emerald-400 mt-1.5 uppercase tracking-wider font-semibold">
                  Guaranteed inside box today
                </div>
                <button
                  onClick={() => {
                    const element = document.getElementById("order-form-section");
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="w-full mt-5 bg-amber-600 hover:bg-amber-700 text-white font-display uppercase tracking-widest text-xs font-bold py-3.5 px-4 rounded-xl transition-all cursor-pointer shadow-md shadow-amber-600/10"
                >
                  Claim My Free Bonus
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
