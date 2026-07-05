import { FileText, Compass, MessagesSquare, CheckCircle, ArrowDown } from "lucide-react";
import { SchoolConfig } from "../types";

interface AdmissionProcessProps {
  config: SchoolConfig;
  onNavigate: (sectionId: string) => void;
}

export default function AdmissionProcess({ config, onNavigate }: AdmissionProcessProps) {
  const steps = [
    {
      stepNum: "01",
      title: "Fill Enquiry Form",
      description: "Submit the quick enquiry form on our website or visit the help desk for general registration catalogs.",
      icon: FileText,
      color: "border-blue-200 bg-blue-50 text-blue-700"
    },
    {
      stepNum: "02",
      title: "Campus Visit & Counseling",
      description: "Tour our classrooms, digital IT hubs, science laboratories, and consult with academic counselors.",
      icon: Compass,
      color: "border-amber-200 bg-amber-50 text-amber-700"
    },
    {
      stepNum: "03",
      title: "Student-Parent Interaction",
      description: "A friendly, casual discussion with teachers to assess the child's readiness and clarify program pathways.",
      icon: MessagesSquare,
      color: "border-purple-200 bg-purple-50 text-purple-700"
    },
    {
      stepNum: "04",
      title: "Admission Confirmation",
      description: "Upon evaluation, complete standard documentation, settle fee catalogs, and receive school uniform/books.",
      icon: CheckCircle,
      color: "border-emerald-200 bg-emerald-50 text-emerald-700"
    }
  ];

  return (
    <section id="admissions" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-amber-600">
            Secure Your Child's Place
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-gray-900 mt-2">
            Simple 4-Step Admission Process
          </h2>
          <div 
            className="h-1 w-16 mx-auto mt-4 rounded-full" 
            style={{ backgroundColor: config.primaryColor }}
          />
          <p className="text-sm sm:text-base text-gray-500 mt-3">
            We strive to make our registration process transparent, helpful, and smooth for all parents. No stress, pure guidance.
          </p>
        </div>

        {/* Visual Timeline Stepper */}
        <div className="relative">
          
          {/* Connecting Line - Hidden on Mobile */}
          <div className="hidden lg:block absolute top-[68px] left-[10%] right-[10%] h-0.5 bg-gray-200 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => {
              const IconComponent = step.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 school-shadow-md flex flex-col items-center lg:items-start text-center lg:text-left group relative hover:shadow-xl transition-all duration-300"
                >
                  {/* Step Badge & Icon */}
                  <div className="flex items-center justify-between w-full mb-6 flex-col sm:flex-row lg:flex-row gap-4">
                    <div className={`p-3.5 rounded-2xl border ${step.color} transition-transform duration-300 group-hover:scale-110`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-black font-display text-slate-200 group-hover:text-amber-500/20 transition-colors">
                      {step.stepNum}
                    </span>
                  </div>

                  {/* Text details */}
                  <h3 className="text-lg font-bold text-gray-900 font-display mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Down Arrow for Mobile timeline flow */}
                  {idx < 3 && (
                    <div className="lg:hidden absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white border border-gray-100 p-1.5 rounded-full z-10 text-gray-400">
                      <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

        {/* Dynamic Interactive Call to Action button */}
        <div className="mt-14 text-center">
          <button
            onClick={() => onNavigate("contact")}
            id="admission-process-cta-btn"
            className="px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest text-white shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            style={{ backgroundColor: config.primaryColor }}
          >
            Submit Admissions Enquiry Form
          </button>
        </div>

      </div>
    </section>
  );
}
