import { Quote } from "lucide-react";
import { SchoolConfig } from "../types";

interface PrincipalMessageProps {
  config: SchoolConfig;
}

export default function PrincipalMessage({ config }: PrincipalMessageProps) {
  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
          
          {/* Left Column: Principal Image */}
          <div className="md:col-span-4 relative bg-slate-50 min-h-[300px] md:min-h-full">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80" 
              alt="Dr. Ananya Mitra, School Principal" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Signature overlay label */}
            <div className="absolute bottom-4 left-4 right-4 bg-slate-900/80 backdrop-blur-sm px-4 py-2 rounded-xl text-center border border-white/10">
              <p className="text-xs font-bold text-white font-display">Dr. Ananya Mitra</p>
              <p className="text-[10px] text-amber-400 font-medium">Principal & Director</p>
            </div>
          </div>

          {/* Right Column: Message Content */}
          <div className="md:col-span-8 p-8 sm:p-12 flex flex-col justify-center text-left relative">
            {/* Decorative large Quote symbol */}
            <div className="absolute top-6 right-8 text-slate-100 pointer-events-none">
              <Quote className="w-16 h-16 stroke-[4px]" />
            </div>

            <div className="relative z-10 space-y-5">
              <span className="text-xs font-black uppercase tracking-widest text-amber-600">
                From The Desk Of Principal
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-gray-900 leading-tight">
                Welcome Message & Vision
              </h2>
              <div 
                className="h-1 w-16 rounded-full" 
                style={{ backgroundColor: config.primaryColor }}
              />

              {/* Message Block */}
              <div className="space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p className="font-semibold text-gray-800 italic">
                  "Our vision is to provide every child with opportunities to learn, grow, and become responsible citizens through quality education and values."
                </p>
                <p>
                  At <span className="font-bold text-gray-800">{config.name}</span>, we recognize that each child is a unique individual born with immense capability. Our goal is to craft a stimulating, safe, and academically rigorous climate that enables young scholars to explore their maximum potential.
                </p>
                <p>
                  By fusing our classical Indian values of humility, discipline, and respect with state-of-the-art computer labs, smart classes, and interactive laboratories, we prepare pupils to gracefully navigate the 21st-century global landscape. We welcome you to join our family in building a bright future for your child.
                </p>
              </div>

              {/* Principal Signature lines */}
              <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-gray-900 font-display">Dr. Ananya Mitra</h4>
                  <p className="text-xs text-gray-500 font-medium">M.A., M.Ed., Ph.D. in Education</p>
                </div>
                {/* Simulated clean hand-signature */}
                <div className="text-gray-400 italic font-serif text-lg tracking-wider font-semibold">
                  A. Mitra
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
