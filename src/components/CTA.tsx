import { Sparkles, GraduationCap, ArrowRight } from "lucide-react";
import { SchoolConfig } from "../types";

interface CTAProps {
  config: SchoolConfig;
  onNavigate: (sectionId: string) => void;
}

export default function CTA({ config, onNavigate }: CTAProps) {
  return (
    <section className="py-20 relative overflow-hidden">
      
      {/* Background Gradient & Blobs */}
      <div 
        className="absolute inset-0 z-0 bg-gradient-to-r from-blue-900 via-indigo-950 to-blue-900"
        style={{ background: `linear-gradient(135deg, ${config.primaryColor}E6, ${config.primaryColor}F9)` }}
      />
      
      {/* Absolute Decorative Circles */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -ml-20 -mb-20 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic Session 2026 - 2027</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-white tracking-tight leading-tight max-w-3xl mx-auto">
            Admissions Open for Academic Session at <br className="hidden sm:inline" />
            <span className="text-amber-400">{config.name}</span>
          </h2>

          {/* Subheading */}
          <p className="text-sm sm:text-base text-gray-200 leading-relaxed max-w-2xl mx-auto">
            Secure your child’s educational journey at Noida's most trusted school. We invite parents of outstanding students to submit their registration profiles and schedule individual campus tours.
          </p>

          {/* CTA Button */}
          <div className="pt-4">
            <button
              onClick={() => onNavigate("contact")}
              id="cta-block-apply-btn"
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-xl text-xs sm:text-sm font-black uppercase tracking-widest shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center gap-2 cursor-pointer border border-amber-400"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Apply Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Fast Board Affiliation tag */}
          <p className="text-[11px] font-semibold tracking-widest text-blue-300 uppercase pt-2">
            ★ {config.board} Affiliated ★
          </p>

        </div>
      </div>
    </section>
  );
}
