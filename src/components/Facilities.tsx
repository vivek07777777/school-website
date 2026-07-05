import { MonitorPlay, FlaskConical, Cpu, BookOpen, Trophy, Music, Bus, HeartPulse, ShieldCheck } from "lucide-react";
import { SchoolConfig, FACILITIES } from "../types";

interface FacilitiesProps {
  config: SchoolConfig;
}

export default function Facilities({ config }: FacilitiesProps) {
  // Simple icon component lookup
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "MonitorPlay": return <MonitorPlay className="w-6 h-6 text-indigo-600" />;
      case "FlaskConical": return <FlaskConical className="w-6 h-6 text-emerald-600" />;
      case "Cpu": return <Cpu className="w-6 h-6 text-cyan-600" />;
      case "BookOpen": return <BookOpen className="w-6 h-6 text-amber-600" />;
      case "Trophy": return <Trophy className="w-6 h-6 text-red-600" />;
      case "Music": return <Music className="w-6 h-6 text-pink-600" />;
      case "Bus": return <Bus className="w-6 h-6 text-blue-600" />;
      case "HeartPulse": return <HeartPulse className="w-6 h-6 text-rose-600" />;
      case "ShieldCheck": return <ShieldCheck className="w-6 h-6 text-teal-600" />;
      default: return <BookOpen className="w-6 h-6 text-amber-600" />;
    }
  };

  const getIconBg = (iconName: string) => {
    switch (iconName) {
      case "MonitorPlay": return "bg-indigo-50 border-indigo-100";
      case "FlaskConical": return "bg-emerald-50 border-emerald-100";
      case "Cpu": return "bg-cyan-50 border-cyan-100";
      case "BookOpen": return "bg-amber-50 border-amber-100";
      case "Trophy": return "bg-red-50 border-red-100";
      case "Music": return "bg-pink-50 border-pink-100";
      case "Bus": return "bg-blue-50 border-blue-100";
      case "HeartPulse": return "bg-rose-50 border-rose-100";
      case "ShieldCheck": return "bg-teal-50 border-teal-100";
      default: return "bg-amber-50 border-amber-100";
    }
  };

  return (
    <section id="facilities" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-amber-600">
            Infrastructure & Safety
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-gray-900 mt-2">
            State-Of-The-Art Campus Facilities
          </h2>
          <div 
            className="h-1 w-16 mx-auto mt-4 rounded-full" 
            style={{ backgroundColor: config.primaryColor }}
          />
          <p className="text-sm sm:text-base text-gray-500 mt-3">
            A premium, clean environment crafted to foster scientific curiosity, athletic strength, creative hobbies, and complete secure operations.
          </p>
        </div>

        {/* 3x3 Grid on large desktop, responsive below */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FACILITIES.map((facility) => (
            <div 
              key={facility.id}
              className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px] flex flex-col items-start text-left group"
            >
              {/* Facility Icon Container */}
              <div className={`p-3.5 rounded-2xl border mb-5 transition-transform duration-300 group-hover:scale-110 ${getIconBg(facility.iconName)}`}>
                {getIcon(facility.iconName)}
              </div>
              
              {/* Details */}
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-900 transition-colors">
                {facility.name}
              </h3>
              
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {facility.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Safety Banner */}
        <div className="mt-12 text-center text-xs font-medium text-gray-500 bg-white border border-gray-100 py-4 px-6 rounded-2xl inline-flex items-center gap-2 shadow-sm max-w-xl mx-auto justify-center">
          <ShieldCheck className="w-4 h-4 text-emerald-600 animate-pulse" />
          <span>Our campus is equipped with emergency sirens, active fire safety checks, and medical personnel.</span>
        </div>

      </div>
    </section>
  );
}
