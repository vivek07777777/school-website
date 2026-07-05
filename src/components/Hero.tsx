import { Sparkles, Calendar, ArrowRight, ShieldCheck, Award, GraduationCap } from "lucide-react";
import { SchoolConfig } from "../types";

interface HeroProps {
  config: SchoolConfig;
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ config, onNavigate }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative pt-[110px] pb-16 lg:pt-[170px] lg:pb-28 bg-gradient-to-b from-slate-50 via-white to-white overflow-hidden"
    >
      {/* Decorative subtle background vectors (Indian mandala/educational shapes) */}
      <div className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none">
        <svg className="absolute -top-12 -left-12 w-96 h-96" fill="currentColor" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M50,10 L50,90 M10,50 L90,50 M22,22 L78,78 M22,78 L78,22" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg className="absolute top-1/2 right-10 w-80 h-80 text-blue-950" fill="currentColor" viewBox="0 0 100 100">
          <rect x="20" y="20" width="60" height="60" rx="10" stroke="currentColor" strokeWidth="2" fill="none" />
          <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Dynamic Copy */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs font-semibold tracking-wider uppercase self-start animate-pulse">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Admissions Open for Session 2026 - 2027</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black font-display text-gray-900 tracking-tight leading-[1.1]">
              Building Bright Futures <br className="hidden sm:inline" />
              Through <span style={{ color: config.primaryColor }} className="underline decoration-amber-500 decoration-wavy decoration-3 underline-offset-8">Quality Education</span>
            </h1>
            
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed max-w-2xl font-normal">
              At <strong className="font-semibold text-gray-900">{config.name}</strong>, we provide a holistic quality education that inspires academic excellence, creativity, leadership, and lifelong learning in a safe, disciplined, and nurturing environment.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => onNavigate("admissions")}
                id="hero-apply-btn"
                className="w-full sm:w-auto px-7 py-4 rounded-xl text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:translate-y-[-2px] active:translate-y-[0px] cursor-pointer"
                style={{ backgroundColor: config.primaryColor }}
              >
                Apply for Admission
              </button>
              
              <button
                onClick={() => onNavigate("contact")}
                id="hero-visit-btn"
                className="w-full sm:w-auto px-7 py-4 rounded-xl text-sm font-bold uppercase tracking-wider bg-white text-gray-800 hover:text-gray-900 border border-gray-200 hover:bg-gray-50 shadow-sm transition-all duration-300 hover:translate-y-[-2px] active:translate-y-[0px] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-gray-500" />
                <span>Schedule Campus Visit</span>
              </button>
            </div>

            {/* Quick trust assurances */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
                <span>100% Secure Campus</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                <Award className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Digital Interactive Classrooms</span>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-gray-700">
                <GraduationCap className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Affiliated Board Curriculum</span>
              </div>
            </div>
          </div>

          {/* Right Side: High Quality Indian School Image Asset */}
          <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] sm:max-w-[480px]">
              
              {/* Gold/Primary floating border frame */}
              <div 
                className="absolute -top-3 -left-3 w-full h-full rounded-2xl border-2 border-dashed z-0 opacity-40"
                style={{ borderColor: config.accentColor }}
              />
              
              {/* Main image card container */}
              <div className="relative z-10 bg-white p-3 rounded-2xl shadow-xl border border-gray-100 overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80" 
                  alt="Students smiling and learning in classroom setting" 
                  className="w-full aspect-[4/5] object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image overlay gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70 rounded-xl" />

                {/* Overlaid Floating Metrics Card 1 - Safety */}
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-3.5 rounded-xl shadow-lg border border-gray-200 flex items-center gap-2.5 max-w-[210px]">
                  <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                    <span className="text-emerald-700 font-bold text-lg">✓</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-gray-900 leading-tight">ISO Certified Safe</h4>
                    <p className="text-[10px] text-gray-500 mt-0.5">Comprehensive safety standards</p>
                  </div>
                </div>

                {/* Overlaid Floating Metrics Card 2 - Affiliation */}
                <div className="absolute top-6 right-6 bg-[#1e3b8a]/95 text-white backdrop-blur-sm p-3 rounded-xl shadow-lg border border-white/10 flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">
                    ★ Premium Learning Standard
                  </span>
                </div>
              </div>

              {/* Little absolute background blobs */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 z-0" />
              <div className="absolute -top-6 -left-6 w-20 h-20 bg-amber-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 z-0" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
