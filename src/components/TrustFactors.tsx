import { GraduationCap, Shield, MessageSquare, Laptop, Heart, Compass, Check } from "lucide-react";
import { SchoolConfig } from "../types";

interface TrustFactorsProps {
  config: SchoolConfig;
}

export default function TrustFactors({ config }: TrustFactorsProps) {
  const factors = [
    {
      title: "Experienced Faculty",
      description: "Our educators hold advanced pedagogical degrees and undergo regular professional training from modern academic boards.",
      icon: GraduationCap,
      color: "text-blue-600 bg-blue-50"
    },
    {
      title: "Safe Environment",
      description: "A secure, CCTV-locked environment with strict background-checked support staff, medical rooms, and fire escapes.",
      icon: Shield,
      color: "text-emerald-600 bg-emerald-50"
    },
    {
      title: "Regular Parent Communication",
      description: "Get daily homework digests, exam metrics, attendance alerts, and direct teacher messages through our high-utility mobile app.",
      icon: MessageSquare,
      color: "text-purple-600 bg-purple-50"
    },
    {
      title: "Digital Learning",
      description: "Smart class visual presentations, introductory programming suites, coding camps, and online study archives.",
      icon: Laptop,
      color: "text-cyan-600 bg-cyan-50"
    },
    {
      title: "Character Building",
      description: "Active integration of civic values, gender equality, environmental discipline, and emotional health guidelines.",
      icon: Heart,
      color: "text-pink-600 bg-pink-50"
    },
    {
      title: "Activity Based Learning",
      description: "Learn arithmetic, mechanics, and science concepts through hands-on models, projects, field excursions, and sports.",
      icon: Compass,
      color: "text-amber-600 bg-amber-50"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-amber-600">
            Fostering True Collaboration
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-gray-900 mt-2">
            Why Parents Place Their Trust In Us
          </h2>
          <div 
            className="h-1 w-16 mx-auto mt-4 rounded-full" 
            style={{ backgroundColor: config.primaryColor }}
          />
          <p className="text-sm sm:text-base text-gray-500 mt-3">
            A strong parent-school partnership is the bedrock of our children's success. Here is how we ensure their continuous nourishment.
          </p>
        </div>

        {/* Factors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {factors.map((factor, idx) => {
            const IconComp = factor.icon;
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl border border-gray-100 hover:border-blue-100 bg-slate-50/50 hover:bg-white transition-all duration-300 hover:shadow-lg flex gap-4 text-left school-shadow-sm"
              >
                {/* Left Side: Icon */}
                <div className={`p-3 rounded-xl shrink-0 h-12 w-12 flex items-center justify-center ${factor.color}`}>
                  <IconComp className="w-6 h-6" />
                </div>

                {/* Right Side: Content */}
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5 flex items-center gap-2">
                    {factor.title}
                    <span className="inline-block p-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      <Check className="w-2.5 h-2.5 stroke-[3px]" />
                    </span>
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {factor.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
