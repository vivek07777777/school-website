import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import { DEFAULT_SCHOOL_CONFIG, SchoolConfig } from "./types";
import Header from "./components/Header";
import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import AboutSchool from "./components/AboutSchool";
import AcademicPrograms from "./components/AcademicPrograms";
import Facilities from "./components/Facilities";
import TrustFactors from "./components/TrustFactors";
import Gallery from "./components/Gallery";
import PrincipalMessage from "./components/PrincipalMessage";
import Testimonials from "./components/Testimonials";
import AdmissionProcess from "./components/AdmissionProcess";
import CTA from "./components/CTA";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  const [config] = useState<SchoolConfig>(DEFAULT_SCHOOL_CONFIG);
  const [activeSection, setActiveSection] = useState("home");

  // Dynamically set CSS variables so tailwind utility classes adapt to customized school colours
  useEffect(() => {
    document.documentElement.style.setProperty("--primary-color", config.primaryColor);
    document.documentElement.style.setProperty("--primary-color-dark", config.primaryColor + "dd");
    document.documentElement.style.setProperty("--secondary-color", config.secondaryColor);
    document.documentElement.style.setProperty("--accent-color", config.accentColor);
  }, [config]);

  // Monitor scrolling to highlight the active section link in the Header
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "academics", "facilities", "gallery", "admissions", "contact"];
      const scrollPosition = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset scroll height for the sticky header
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans antialiased text-gray-800 bg-white">
      
      {/* Sticky Header */}
      <Header 
        config={config} 
        onNavigate={handleNavigate}
        activeSection={activeSection}
      />

      {/* Main Sections */}
      <main className="flex-1">
        <Hero config={config} onNavigate={handleNavigate} />
        <WhyChooseUs config={config} />
        <AboutSchool config={config} />
        <AcademicPrograms config={config} onNavigate={handleNavigate} />
        <Facilities config={config} />
        <TrustFactors config={config} />
        <Gallery config={config} />
        <PrincipalMessage config={config} />
        <Testimonials config={config} />
        <AdmissionProcess config={config} onNavigate={handleNavigate} />
        <CTA config={config} onNavigate={handleNavigate} />
        <ContactSection config={config} />
      </main>

      {/* Footer */}
      <Footer config={config} onNavigate={handleNavigate} />

    </div>
  );
}
