import { motion } from "motion/react";
import { Stethoscope, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  currentTab: "home" | "checkout";
  setCurrentTab: (tab: "home" | "checkout") => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Navbar({ currentTab, setCurrentTab, onScrollToSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setCurrentTab("home");
    setMobileMenuOpen(false);
    // Let the route settle before scrolling
    setTimeout(() => {
      onScrollToSection(sectionId);
    }, 100);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-[20px] border-b border-outline-variant/10 shadow-[0_12px_40px_-15px_rgba(26,26,26,0.04)] transition-all duration-300">
      <div className="flex justify-between items-center px-6 md:px-16 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <div 
          onClick={() => setCurrentTab("home")}
          className="flex items-center gap-2 cursor-pointer font-headline text-2xl font-extrabold text-on-surface tracking-tight"
        >
          <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-on-secondary shadow-sm">
            <Stethoscope className="w-5 h-5" />
          </div>
          <span>Lumina Dental</span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex gap-8 items-center font-headline text-sm font-semibold">
          <button
            onClick={() => handleNavClick("home")}
            className={`transition-colors duration-200 cursor-pointer ${
              currentTab === "home"
                ? "text-on-surface hover:text-secondary"
                : "text-on-surface-variant hover:text-secondary"
            }`}
          >
            Treatments
          </button>
          <button
            onClick={() => handleNavClick("scan-section")}
            className={`transition-all duration-300 relative py-1 cursor-pointer hover:text-secondary ${
              currentTab === "home" ? "text-secondary font-bold" : "text-on-surface-variant"
            }`}
          >
            AI Scan
            {currentTab === "home" && (
              <motion.div
                layoutId="nav-underline-scan"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary"
              />
            )}
          </button>
          <button
            onClick={() => handleNavClick("quiz-section")}
            className={`transition-all duration-300 relative py-1 cursor-pointer hover:text-secondary ${
              currentTab === "home" ? "text-secondary font-bold" : "text-on-surface-variant"
            }`}
          >
            Quiz
            {currentTab === "home" && (
              <motion.div
                layoutId="nav-underline-quiz"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary mt-1"
              />
            )}
          </button>
        </nav>

        {/* Book Appointment CTA Button */}
        <div className="hidden md:block">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setCurrentTab("checkout")}
            className={`font-headline text-sm font-bold px-6 py-3 rounded-full transition-all duration-300 cursor-pointer shadow-sm ${
              currentTab === "checkout"
                ? "bg-secondary-container text-on-secondary-container hover:bg-secondary-container/80"
                : "bg-secondary text-on-secondary hover:bg-on-secondary-container"
            }`}
          >
            Book Appointment
          </motion.button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-on-surface hover:text-secondary transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden absolute top-full left-0 right-0 bg-surface border-b border-outline-variant/20 shadow-lg px-6 py-6 flex flex-col gap-4 font-headline"
        >
          <button
            onClick={() => handleNavClick("home")}
            className="text-left py-2 text-on-surface font-medium hover:text-secondary"
          >
            Treatments
          </button>
          <button
            onClick={() => handleNavClick("scan-section")}
            className="text-left py-2 text-on-surface font-medium hover:text-secondary"
          >
            AI Scan
          </button>
          <button
            onClick={() => handleNavClick("quiz-section")}
            className="text-left py-2 text-on-surface font-medium hover:text-secondary"
          >
            Quiz
          </button>
          <hr className="border-outline-variant/10 my-1" />
          <button
            onClick={() => {
              setCurrentTab("checkout");
              setMobileMenuOpen(false);
            }}
            className="w-full text-center bg-secondary text-on-secondary py-3 rounded-full font-bold shadow-md"
          >
            Book Appointment
          </button>
        </motion.div>
      )}
    </header>
  );
}
