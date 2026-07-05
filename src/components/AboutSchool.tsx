import { BookOpen, Award, CheckCircle, Shield } from "lucide-react";
import { SchoolConfig } from "../types";

interface AboutSchoolProps {
  config: SchoolConfig;
}

export default function AboutSchool({ config }: AboutSchoolProps) {
  const stats = [
    { label: "Students Enrolled", value: "1500+", color: "text-blue-600" },
    { label: "Qualified Educators", value: "120+", color: "text-amber-500" },
    { label: "Years of Excellence", value: "25+", color: "text-emerald-600" },
    { label: "Student Focus Rate", value: "100%", color: "text-rose-500" }
  ];

  const bulletPoints = [
    { text: "Nurturing innovative conceptual learning and technical capability", icon: BookOpen },
    { text: "Strong focus on moral values, discipline, and emotional intelligence", icon: Shield },
    { text: "State-of-the-art laboratory and multimedia sports facilities", icon: Award }
  ];

  return (
    <section id="about" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Stats Overlay */}
          <div className="lg:col-span-5 relative">
            <div className="relative">
              {/* Main Image */}
              <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-white p-3">
                <img 
                  src="https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=800&q=80" 
                  alt="Modern school campus building and library environment" 
                  className="w-full aspect-[4/5] object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Years Badge overlay */}
              <div 
                className="absolute -bottom-6 -right-6 p-5 rounded-2xl shadow-xl border text-white flex flex-col items-center justify-center w-28 h-28 sm:w-32 sm:h-32 text-center"
                style={{ backgroundColor: config.primaryColor, borderColor: "rgba(255, 255, 255, 0.2)" }}
              >
                <span className="text-3xl sm:text-4xl font-extrabold font-display leading-none text-amber-400">25+</span>
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider mt-1 text-gray-200">
                  Years of trust
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Mission and Statistics details */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-amber-600">
                Welcome To Our Campus
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-gray-900 mt-2 leading-tight">
                Nurturing Potential, Inspiring Excellence
              </h2>
              <div 
                className="h-1 w-16 mt-4 rounded-full" 
                style={{ backgroundColor: config.primaryColor }}
              />
            </div>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Our School is committed to nurturing young minds through innovative teaching methodologies, strong moral values, and holistic multi-disciplinary development. We strive to prepare students for future success in a global community while actively encouraging their natural curiosity, creativity, and self-confidence.
            </p>

            <div className="space-y-3.5 py-2">
              {bulletPoints.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-700" />
                    </div>
                    <span className="text-sm text-gray-700 font-medium leading-tight">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Statistics Bento Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-gray-200">
              {stats.map((stat, idx) => (
                <div key={idx} className="p-4 bg-white rounded-xl border border-gray-100 school-shadow-sm text-center">
                  <h4 className={`text-xl sm:text-2xl font-black font-display ${stat.color}`}>
                    {stat.value}
                  </h4>
                  <p className="text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mt-1 leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
