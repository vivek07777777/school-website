import { Star, Quote } from "lucide-react";
import { SchoolConfig, TESTIMONIALS } from "../types";

interface TestimonialsProps {
  config: SchoolConfig;
}

export default function Testimonials({ config }: TestimonialsProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-amber-600">
            Voices of Satisfaction
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-gray-900 mt-2">
            What Parents Say About Us
          </h2>
          <div 
            className="h-1 w-16 mx-auto mt-4 rounded-full" 
            style={{ backgroundColor: config.primaryColor }}
          />
          <p className="text-sm sm:text-base text-gray-500 mt-3">
            Read real, heartfelt experiences shared by parents regarding our administrative support, teaching staff, and campus culture.
          </p>
        </div>

        {/* 3-Column Testimonial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div 
              key={t.id}
              className="bg-[#F8FAFC] border border-gray-100 p-8 rounded-3xl relative flex flex-col justify-between school-shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 group hover:translate-y-[-4px]"
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-6 right-8 text-blue-200/50 group-hover:text-blue-200 transition-colors">
                <Quote className="w-8 h-8" />
              </div>

              <div>
                {/* Visual Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="text-xs sm:text-sm text-gray-600 italic leading-relaxed text-left">
                  "{t.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-gray-100 pt-5 mt-6 flex items-center gap-3 text-left">
                {/* Clean Letter Avatar */}
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white shrink-0"
                  style={{ backgroundColor: config.primaryColor }}
                >
                  {t.name.split(" ").pop()?.charAt(0) || t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 font-display leading-tight">
                    {t.name}
                  </h4>
                  <p className="text-[10px] text-amber-600 font-semibold uppercase tracking-wider mt-0.5">
                    {t.relation}
                  </p>
                  <p className="text-[10px] text-gray-400 font-medium">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
