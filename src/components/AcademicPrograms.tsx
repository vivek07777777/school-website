import { Smile, BookOpen, Layers, FlaskConical, Award, ArrowRight } from "lucide-react";
import { SchoolConfig, ACADEMIC_PROGRAMS } from "../types";

interface AcademicProgramsProps {
  config: SchoolConfig;
  onNavigate: (sectionId: string) => void;
}

export default function AcademicPrograms({ config, onNavigate }: AcademicProgramsProps) {
  // Map program ids to corresponding Lucide icons
  const getIcon = (id: string) => {
    switch (id) {
      case "pre-primary":
        return <Smile className="w-6 h-6 text-pink-600" />;
      case "primary":
        return <BookOpen className="w-6 h-6 text-blue-600" />;
      case "middle-school":
        return <Layers className="w-6 h-6 text-teal-600" />;
      case "secondary":
        return <FlaskConical className="w-6 h-6 text-purple-600" />;
      case "senior-secondary":
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <BookOpen className="w-6 h-6 text-blue-600" />;
    }
  };

  const getBorderColor = (id: string) => {
    switch (id) {
      case "pre-primary": return "hover:border-pink-300";
      case "primary": return "hover:border-blue-300";
      case "middle-school": return "hover:border-teal-300";
      case "secondary": return "hover:border-purple-300";
      case "senior-secondary": return "hover:border-amber-300";
      default: return "hover:border-gray-300";
    }
  };

  return (
    <section id="academics" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-amber-600">
            Education Pathways
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-gray-900 mt-2">
            Our Academic Programs
          </h2>
          <div 
            className="h-1 w-16 mx-auto mt-4 rounded-full" 
            style={{ backgroundColor: config.primaryColor }}
          />
          <p className="text-sm sm:text-base text-gray-500 mt-3">
            An extensive CBSE-aligned curriculum integrated with digital skills and character development, catering to all stages of youth.
          </p>
        </div>

        {/* Dynamic Grid of Programs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ACADEMIC_PROGRAMS.map((program) => (
            <div 
              key={program.id}
              className={`p-8 bg-white border border-gray-100 rounded-3xl transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px] flex flex-col justify-between school-shadow-sm group ${getBorderColor(program.id)}`}
            >
              <div>
                {/* Header Icon + Age tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-gray-100 group-hover:bg-white transition-colors duration-300">
                    {getIcon(program.id)}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-gray-600">
                    {program.ageGroup}
                  </span>
                </div>

                {/* Program Details */}
                <h3 className="text-xl font-bold text-gray-950 font-display">
                  {program.title}
                </h3>
                <p className="text-xs font-semibold text-blue-600 uppercase mt-1">
                  {program.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-4">
                  {program.description}
                </p>
              </div>

              {/* Bottom detail stats & CTA */}
              <div className="border-t border-gray-50 pt-5 mt-6 flex items-center justify-between">
                <span className="text-xs text-gray-500 font-medium">
                  Ratio: <strong className="text-gray-800 font-semibold">{program.ratio}</strong>
                </span>
                
                <button
                  onClick={() => onNavigate("admissions")}
                  id={`academic-enroll-btn-${program.id}`}
                  className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wider cursor-pointer group-hover:translate-x-1 transition-all"
                  style={{ color: config.primaryColor }}
                >
                  <span>Enquire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Curriculum Highlight Box */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-blue-50/50 border border-blue-100 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="max-w-2xl">
            <h4 className="text-base sm:text-lg font-bold text-slate-900 font-display">
              Looking for detailed curriculum outlines or fee structures?
            </h4>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Connect with our counseling desk to download stream catalogs, extra-curricular agendas, and step-by-step admission manuals.
            </p>
          </div>
          <button
            onClick={() => onNavigate("contact")}
            id="curriculum-enquire-btn"
            className="w-full md:w-auto px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-white shadow-sm hover:opacity-90 active:scale-95 transition-all cursor-pointer text-center"
            style={{ backgroundColor: config.primaryColor }}
          >
            Contact Admissions Desk
          </button>
        </div>

      </div>
    </section>
  );
}
