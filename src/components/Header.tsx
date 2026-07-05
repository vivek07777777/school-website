import { useState, useEffect } from "react";
import { Menu, X, GraduationCap, Phone, Mail, Sparkles } from "lucide-react";
import { SchoolConfig } from "../types";

interface HeaderProps {
  config: SchoolConfig;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ config, onNavigate, activeSection }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "academics", label: "Academics" },
    { id: "facilities", label: "Facilities" },
    { id: "gallery", label: "Gallery" },
    { id: "admissions", label: "Admissions" },
    { id: "contact", label: "Contact" }
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300">
      {/* Top Utility Bar - Hidden on small mobile */}
      <div className="hidden sm:flex bg-[#111827] text-gray-300 py-1.5 px-4 text-xs font-medium justify-between items-center border-b border-gray-800">
        <div className="flex items-center gap-4 max-w-7xl mx-auto w-full justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>{config.phone}</span>
            </span>
            <span className="h-3 w-[1px] bg-gray-700"></span>
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-amber-500" />
              <span>{config.email}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border border-amber-500/20">
              {config.board}
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 border-b ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md py-3 shadow-md border-gray-200"
            : "bg-white py-4 border-gray-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo & School Name */}
          <div 
            onClick={() => handleItemClick("home")}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div 
              className="flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-300 shadow-sm"
              style={{ backgroundColor: config.primaryColor }}
            >
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 
                className="text-base sm:text-lg font-bold font-display tracking-tight text-gray-900 group-hover:opacity-85 transition-opacity"
                style={{ color: config.primaryColor }}
              >
                {config.name}
              </h1>
              <p className="text-[10px] uppercase tracking-wider text-amber-600 font-semibold leading-none mt-0.5">
                {config.board.split(" ")[0] || "ACCREDITED"} SCHOOL
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  id={`nav-link-${item.id}`}
                  className={`text-[14px] font-medium transition-all duration-200 cursor-pointer relative py-1.5 ${
                    isActive ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-gray-900"
                  }`}
                  style={{ color: isActive ? config.primaryColor : undefined }}
                >
                  {item.label}
                  {isActive && (
                    <span 
                      className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                      style={{ backgroundColor: config.primaryColor }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* CTA & Mobile Action */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleItemClick("admissions")}
              id="cta-header-admission-btn"
              className="hidden sm:flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              style={{ backgroundColor: config.primaryColor }}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>Admission Open 2026</span>
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-gray-900/40 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}>
          <div 
            className="fixed top-[48px] sm:top-[88px] left-0 right-0 bg-white shadow-xl border-t border-gray-100 flex flex-col p-5 space-y-4 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  id={`mobile-nav-${item.id}`}
                  className={`w-full text-left py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === item.id 
                      ? "bg-blue-50 text-blue-700 font-semibold" 
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                  style={activeSection === item.id ? { backgroundColor: `${config.primaryColor}0c`, color: config.primaryColor } : {}}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
              <div className="flex flex-col gap-1 text-xs text-gray-500 px-4">
                <p>📞 {config.phone}</p>
                <p>✉️ {config.email}</p>
                <p className="mt-1 text-[10px] uppercase font-bold text-amber-600">{config.board}</p>
              </div>
              <button
                onClick={() => handleItemClick("admissions")}
                id="mobile-drawer-cta-btn"
                className="w-full text-center py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-white shadow"
                style={{ backgroundColor: config.primaryColor }}
              >
                Apply for Admission (2026-27)
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
