import { Cpu, Users, ShieldCheck, Trophy } from "lucide-react";
import { SchoolConfig } from "../types";

interface WhyChooseUsProps {
  config: SchoolConfig;
}

export default function WhyChooseUs({ config }: WhyChooseUsProps) {
  const cards = [
    {
      title: "Smart Learning",
      description: "Smart interactive boards, audio-visual labs, and digitized curriculum designed to make learning engaging and highly conceptual.",
      icon: Cpu,
      color: "bg-blue-500/10 text-blue-600 border-blue-500/20"
    },
    {
      title: "Qualified Teachers",
      description: "A team of dedicated, trained, and highly empathetic educators focusing on personalized academic mentoring and continuous evaluation.",
      icon: Users,
      color: "bg-amber-500/10 text-amber-600 border-amber-500/20"
    },
    {
      title: "Safe Campus",
      description: "24/7 CCTV surveillance, strictly gated entry/exit registers, and GPS-enabled school transport services ensure absolute peace of mind.",
      icon: ShieldCheck,
      color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
    },
    {
      title: "Holistic Development",
      description: "A rich mix of sports, public speaking, arts, dance, music, and social clubs designed to discover and nurture individual talent.",
      icon: Trophy,
      color: "bg-rose-500/10 text-rose-600 border-rose-500/20"
    }
  ];

  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-amber-600">
            Our Foundation Values
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-gray-900 mt-2">
            Why Parents Choose Our School
          </h2>
          <div 
            className="h-1 w-16 mx-auto mt-4 rounded-full" 
            style={{ backgroundColor: config.primaryColor }}
          />
          <p className="text-sm sm:text-base text-gray-500 mt-3">
            We are dedicated to fostering a world-class environment where academics meet character building.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div 
                key={index}
                className="p-6 rounded-2xl bg-[#F8FAFC] border border-gray-100 transition-all duration-300 hover:bg-white hover:shadow-xl hover:translate-y-[-4px] flex flex-col items-start text-left school-shadow-sm group"
              >
                <div className={`p-3 rounded-xl border mb-5 transition-transform duration-300 group-hover:scale-110 ${card.color}`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-900 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
