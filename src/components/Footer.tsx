import { Facebook, Twitter, Instagram, Linkedin, GraduationCap, MapPin, Phone, Mail } from "lucide-react";
import { SchoolConfig } from "../types";

interface FooterProps {
  config: SchoolConfig;
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ config, onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const links = [
    { id: "about", label: "About Campus" },
    { id: "academics", label: "Academics" },
    { id: "facilities", label: "Facilities" },
    { id: "gallery", label: "Gallery" },
    { id: "admissions", label: "Admissions" },
    { id: "contact", label: "Contact Us" }
  ];

  return (
    <footer className="bg-slate-950 text-gray-300 pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-12 border-b border-slate-900 text-left">
          
          {/* Column 1: School Brand Brief */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div 
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white"
                style={{ backgroundColor: config.primaryColor }}
              >
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black font-display text-white tracking-tight">
                {config.name}
              </h3>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              We are dedicated to building bright futures by providing academic excellence, critical logical reasoning, sports capabilities, and strong moral roots in a secure environment.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
              <a href="#facebook" className="w-8 h-8 rounded bg-slate-900 flex items-center justify-center hover:text-white hover:bg-blue-600 transition-all text-gray-400">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#twitter" className="w-8 h-8 rounded bg-slate-900 flex items-center justify-center hover:text-white hover:bg-sky-500 transition-all text-gray-400">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#instagram" className="w-8 h-8 rounded bg-slate-900 flex items-center justify-center hover:text-white hover:bg-pink-600 transition-all text-gray-400">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#linkedin" className="w-8 h-8 rounded bg-slate-900 flex items-center justify-center hover:text-white hover:bg-blue-700 transition-all text-gray-400">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-black uppercase text-white tracking-wider font-display">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    id={`footer-nav-${link.id}`}
                    className="text-xs text-gray-400 hover:text-white transition-colors cursor-pointer text-left block"
                  >
                    • {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Accreditations / Boards */}
          <div className="space-y-4">
            <h4 className="text-sm font-black uppercase text-white tracking-wider font-display">
              Affiliation Status
            </h4>
            <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-900 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30 inline-block">
                {config.board}
              </span>
              <p className="text-xs text-gray-400 leading-normal">
                Strictly mapped with latest CBSE curriculums and NCERT directives. ISO 9001:2015 safety certified campus.
              </p>
            </div>
          </div>

          {/* Column 4: Contact Shortcuts */}
          <div className="space-y-4">
            <h4 className="text-sm font-black uppercase text-white tracking-wider font-display">
              Contact Desk
            </h4>
            <ul className="space-y-3">
              <li className="flex gap-2.5 items-start text-xs text-gray-400">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{config.address}</span>
              </li>
              <li className="flex gap-2.5 items-center text-xs text-gray-400">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{config.phone}</span>
              </li>
              <li className="flex gap-2.5 items-center text-xs text-gray-400">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{config.email}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright Details */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-medium">
          <p>© {currentYear} {config.name}. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-gray-300">Privacy Policy</a>
            <span>|</span>
            <a href="#terms" className="hover:text-gray-300">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
