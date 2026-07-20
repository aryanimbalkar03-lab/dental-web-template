import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Stethoscope, Clock, CalendarDays, 
  ShieldCheck, ArrowRight, RotateCcw, Heart, Star, CheckCircle2, Copy, Check
} from "lucide-react";

// Import modular components & data
import Navbar from "./components/Navbar";
import AIScanCard from "./components/AIScanCard";
import QuizCard from "./components/QuizCard";
import CheckoutFlow from "./components/CheckoutFlow";
import SidebarSummary from "./components/SidebarSummary";
import { dentalServices } from "./data";

export default function App() {
  const [currentTab, setCurrentTab] = useState<"home" | "checkout">("home");
  
  // Checkout Booking State
  const [selectedServiceId, setSelectedServiceId] = useState<string>("pro-clean");
  const [selectedDay, setSelectedDay] = useState<number>(3);
  const [selectedTime, setSelectedTime] = useState<string>("10:30 AM");
  const [patient, setPatient] = useState({ firstName: "", lastName: "", email: "" });
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "" });
  
  // Success states
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 90; // account for fixed navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleBookTreatment = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setCurrentTab("checkout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText("LUM-2026-9042");
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleSubmitBooking = () => {
    setBookingSuccess(true);
  };

  const handleResetBooking = () => {
    setBookingSuccess(false);
    setPatient({ firstName: "", lastName: "", email: "" });
    setCard({ number: "", expiry: "", cvc: "" });
    setSelectedServiceId("pro-clean");
    setSelectedDay(3);
    setSelectedTime("10:30 AM");
    setCurrentTab("home");
  };

  const activeService = dentalServices.find(s => s.id === selectedServiceId) || dentalServices[0];

  return (
    <div className="bg-background text-on-background font-sans min-h-screen flex flex-col selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      {/* Top Header Navigation */}
      <Navbar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        onScrollToSection={handleScrollToSection}
      />

      <AnimatePresence mode="wait">
        {currentTab === "home" ? (
          
          /* ---------------- HOME TAB VIEW ---------------- */
          <motion.main
            key="home-tab"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-grow pt-[110px] pb-24"
          >
            {/* Hero Header Section */}
            <section className="pt-12 pb-16 md:pt-20 md:pb-24 px-6 max-w-7xl mx-auto relative">
              {/* Subtle top background decorative glow */}
              <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary/3 rounded-full blur-3xl pointer-events-none z-0" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                {/* Left side: Premium Copywriting */}
                <div className="lg:col-span-7 space-y-6 text-left">
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-6"
                  >
                    <motion.span 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1, duration: 0.5 }}
                      className="inline-flex items-center gap-2 px-3.5 py-1 bg-surface-container-high/80 text-primary border border-surface-variant/40 rounded-full font-sans text-xs font-semibold tracking-wide"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" />
                      <span>Clinical Smile Intelligence</span>
                    </motion.span>

                    <h1 className="font-serif text-5xl md:text-6.5xl font-light text-on-surface tracking-tight leading-[1.1] max-w-3xl">
                      The future of your smile,<br />
                      <span className="font-normal text-primary">calibrated with clinical precision.</span>
                    </h1>

                    <p className="font-sans text-base md:text-lg text-on-surface-variant/95 max-w-xl leading-relaxed font-light">
                      Experience elite dental diagnostics and bespoke restorative care from the comfort of your home. 
                      Provide a simple photo for instant, professional smile diagnostics, or complete our health 
                      assessment to instantly unlock a tailored treatment program.
                    </p>

                    {/* Refined Action Button Group */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                      <motion.button
                        whileHover={{ scale: 1.02, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleScrollToSection("scan-section")}
                        className="w-full sm:w-auto bg-primary text-on-primary font-sans font-bold text-sm px-8 py-4 rounded-full transition-all duration-300 shadow-md hover:bg-primary/95 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 text-secondary-fixed-dim" /> Analyze My Smile
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.02, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleScrollToSection("treatments")}
                        className="w-full sm:w-auto bg-surface-container-high/90 text-on-surface hover:text-primary font-sans font-bold text-sm px-8 py-4 rounded-full transition-all duration-300 border border-surface-variant/30 hover:bg-surface-container-highest flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        Explore Treatments <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>

                    {/* Subtle trust signal */}
                    <div className="flex items-center gap-6 pt-6 font-sans text-[11px] text-on-surface-variant/60 tracking-wider uppercase font-semibold">
                      <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-primary" /> Fully Encrypted</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-surface-variant" />
                      <span className="flex items-center gap-1.5"><Heart className="w-4 h-4 text-primary" /> Clinical Precision</span>
                    </div>
                  </motion.div>
                </div>

                {/* Right side: High-resolution realistic dental workspace image */}
                <div className="lg:col-span-5 relative">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-primary/5 rounded-[2rem] transform translate-x-3 translate-y-3 -z-10" />
                    <div className="relative rounded-[2rem] overflow-hidden border border-surface-variant/40 shadow-xl bg-surface-container-lowest">
                      <img 
                        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                        alt="High-end modern dental workspace and diagnostic equipment" 
                        className="w-full h-[380px] md:h-[450px] object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 via-black/30 to-transparent text-white">
                        <p className="font-serif text-base md:text-lg font-light leading-snug">
                          "Precision-led diagnostics redefine how we cultivate dental harmony."
                        </p>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-fixed-dim/90 mt-2 block">
                          Lumina Clinical Standard
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* AI Scan & Dental Quiz Bento Grid */}
            <section id="scan-section" className="px-6 md:px-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Column: AI Smile Scanner */}
              <div className="lg:col-span-7 h-full flex flex-col justify-between">
                <AIScanCard onBookTreatment={handleBookTreatment} />
              </div>

              {/* Right Column: Dental Health Quiz */}
              <div id="quiz-section" className="lg:col-span-5 h-full flex flex-col justify-between">
                <QuizCard onBookTreatment={handleBookTreatment} />
              </div>
            </section>

            {/* Treatments Highlight Showcase Section */}
            <section id="treatments" className="px-6 md:px-16 max-w-7xl mx-auto mt-24 pt-16 border-t border-outline-variant/15">
              <div className="text-center mb-12">
                <h2 className="font-headline text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight mb-4">
                  Elite Restorative Treatments
                </h2>
                <p className="font-sans text-sm md:text-base text-on-surface-variant max-w-xl mx-auto">
                  Explore professional clinical care programs mapped to your custom dental scan coordinates.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {dentalServices.slice(0, 3).map((service) => (
                  <div 
                    key={service.id}
                    className="bg-surface-container-low rounded-3xl p-6 border border-outline-variant/10 flex flex-col justify-between hover:shadow-md transition-all duration-300"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-full bg-secondary/15 flex items-center justify-center text-secondary mb-4">
                        <Stethoscope className="w-5 h-5" />
                      </div>
                      <h3 className="font-headline text-lg font-bold text-on-surface mb-2">
                        {service.name}
                      </h3>
                      <p className="font-sans text-xs text-on-surface-variant leading-relaxed mb-6">
                        {service.description} Advanced clinical scaling equipment guarantees absolute precision and pain-free removal of calcified surface contaminants.
                      </p>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-outline-variant/5">
                      <span className="font-mono text-xs font-bold text-secondary">
                        {typeof service.price === "number" ? `₹${service.price.toLocaleString("en-IN")}` : service.price}
                      </span>
                      <button
                        onClick={() => handleBookTreatment(service.id)}
                        className="text-xs font-headline font-bold text-secondary hover:text-on-secondary-container inline-flex items-center gap-1 cursor-pointer"
                      >
                        Book Program <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </motion.main>
        ) : (
          
          /* ---------------- CHECKOUT TAB VIEW ---------------- */
          <motion.main
            key="checkout-tab"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-grow pt-[80px]"
          >
            {/* Booking Hero Banner */}
            <section className="relative w-full h-[55vh] min-h-[420px] flex items-center justify-center overflow-hidden bg-on-background">
              <img 
                alt="High-end, professional dental photography of a clean, healthy, white smile." 
                className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay scale-102 filter brightness-[0.8]" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8MqaCnD3R_rLogsokUS5-JqgvsN3NSOsIKM8YQ8KmntqEYkl7ct3EucKI9Ged2QJDTFeGuFdsw172KJtDuqf7leKRwmthICQiupodIP2hUTic1vC7QxJCFRerqazVucG4zsEqNdphFsET-G5dy4MwL8eM-hj5CvaQFWGVHMNCnBm2fXsom0rDvY85ifZp-WW0UcCVjfO8vtXaX4QkfteWMuiaBsplFDi-8FYWYlP4R5jHC0ng1sXP"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-background via-on-background/70 to-transparent"></div>
              
              <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                <span className="inline-block px-4 py-1.5 bg-secondary/25 text-secondary-fixed border border-secondary/35 rounded-full font-mono text-xs font-semibold mb-6 tracking-wider uppercase backdrop-blur-sm">
                  High-Performance Wellness
                </span>
                <h1 className="font-headline text-4xl md:text-6xl font-extrabold text-surface-container-lowest mb-6 tracking-tight leading-tight">
                  Our tooth is more than just a beautiful smile
                </h1>
                <p className="font-sans text-base md:text-lg text-surface-variant/85 max-w-xl mx-auto leading-relaxed">
                  It's our confidence, our health, and our identity.
                </p>
              </div>
            </section>

            {/* Interactive Checkout Grid */}
            <section className="relative z-20 px-6 md:px-16 max-w-7xl mx-auto -mt-20 pb-24">
              <AnimatePresence mode="wait">
                {!bookingSuccess ? (
                  
                  /* ACTIVE CHECKOUT STEP */
                  <motion.div
                    key="checkout-flow"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                  >
                    {/* Steps Container */}
                    <div className="lg:col-span-8">
                      <CheckoutFlow
                        selectedServiceId={selectedServiceId}
                        setSelectedServiceId={setSelectedServiceId}
                        selectedDay={selectedDay}
                        setSelectedDay={setSelectedDay}
                        selectedTime={selectedTime}
                        setSelectedTime={setSelectedTime}
                        patient={patient}
                        setPatient={setPatient}
                        card={card}
                        setCard={setCard}
                        onSubmitBooking={handleSubmitBooking}
                      />
                    </div>

                    {/* Dynamic Order Summary Sidebar */}
                    <div className="lg:col-span-4 lg:sticky lg:top-28">
                      <SidebarSummary
                        selectedServiceId={selectedServiceId}
                        selectedDay={selectedDay}
                        selectedTime={selectedTime}
                      />
                    </div>
                  </motion.div>
                ) : (
                  
                  /* CONFIRMED BOOKING RECEIPT TICKET */
                  <motion.div
                    key="booking-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="max-w-2xl mx-auto bg-surface-container-lowest border border-outline-variant/20 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden"
                  >
                    {/* Glowing Accent */}
                    <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-secondary-fixed to-secondary" />

                    <div className="flex flex-col items-center text-center gap-6">
                      <div className="w-16 h-16 rounded-full bg-secondary/15 text-secondary flex items-center justify-center animate-bounce mt-4">
                        <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                      </div>

                      <div>
                        <h2 className="font-headline text-2xl md:text-3xl font-extrabold text-on-surface">
                          Booking Confirmed!
                        </h2>
                        <p className="font-sans text-sm text-on-surface-variant mt-1.5">
                          Excellent decision, {patient.firstName}! Your premium care appointment is scheduled.
                        </p>
                      </div>

                      {/* Ticket Pass design */}
                      <div className="w-full bg-surface-container rounded-2xl p-6 border border-outline-variant/15 flex flex-col gap-4 text-left font-mono text-xs">
                        <div className="flex justify-between border-b border-outline-variant/15 pb-3 font-headline font-bold text-sm text-on-surface">
                          <span>Appointment Ticket</span>
                          <span className="text-secondary font-mono text-xs">CONFIRMED</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-outline block uppercase tracking-wider text-[10px]">Patient</span>
                            <span className="font-sans font-bold text-sm text-on-surface mt-0.5 block">
                              {patient.firstName} {patient.lastName}
                            </span>
                          </div>
                          <div>
                            <span className="text-outline block uppercase tracking-wider text-[10px]">Email</span>
                            <span className="font-sans font-semibold text-xs text-on-surface mt-0.5 block truncate">
                              {patient.email}
                            </span>
                          </div>
                          <div>
                            <span className="text-outline block uppercase tracking-wider text-[10px]">Treatment</span>
                            <span className="font-sans font-bold text-sm text-secondary mt-0.5 block">
                              Lumina {activeService.name}
                            </span>
                          </div>
                          <div>
                            <span className="text-outline block uppercase tracking-wider text-[10px]">Date &amp; Time</span>
                            <span className="font-sans font-bold text-sm text-on-surface mt-0.5 block">
                              Oct {selectedDay}, 2026 @ {selectedTime}
                            </span>
                          </div>
                        </div>

                        {/* Confirmation Code */}
                        <div className="border-t border-outline-variant/15 pt-3.5 flex justify-between items-center">
                          <div>
                            <span className="text-outline block uppercase tracking-wider text-[10px]">Confirmation PIN</span>
                            <span className="font-sans font-bold text-base text-on-surface mt-0.5 block">
                              LUM-2026-9042
                            </span>
                          </div>
                          <button
                            onClick={handleCopyCode}
                            className="bg-surface-container-lowest border border-outline-variant/40 hover:border-secondary hover:text-secondary px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all text-[11px] font-headline font-bold cursor-pointer"
                          >
                            {copiedCode ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-secondary" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" /> Copy Code
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Helpful Checklist */}
                      <div className="text-left bg-primary-container/20 rounded-2xl p-5 w-full border border-secondary/15 space-y-3">
                        <h4 className="font-headline font-bold text-xs text-secondary flex items-center gap-1.5 uppercase tracking-wider">
                          <ShieldCheck className="w-4 h-4" /> Pre-appointment checklist
                        </h4>
                        <ul className="space-y-2 font-sans text-xs text-on-surface-variant">
                          <li className="flex items-start gap-2">
                            <span className="text-secondary mt-0.5 font-bold">✔</span>
                            <span>Please arrive 10 minutes early at our clinical hub to complete high-performance dental mapping.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-secondary mt-0.5 font-bold">✔</span>
                            <span>No pre-treatment fasting is required for standard Pro Clean or laser-activated Whitening.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-secondary mt-0.5 font-bold">✔</span>
                            <span>A confirmation calendar link has been sent to <strong>{patient.email}</strong>.</span>
                          </li>
                        </ul>
                      </div>

                      <div className="flex gap-4 w-full justify-center mt-2">
                        <button
                          onClick={handleResetBooking}
                          className="bg-secondary text-on-secondary font-headline font-bold text-sm px-8 py-3.5 rounded-full hover:bg-on-secondary-container transition-all cursor-pointer shadow-md flex items-center gap-2"
                        >
                          <RotateCcw className="w-4 h-4" /> Book Another Appointment
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Footer Block */}
      <footer className="w-full pt-16 pb-10 border-t border-outline-variant/10 bg-surface-container-low dark:bg-surface-container-lowest mt-auto transition-colors duration-300">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 md:px-16 max-w-7xl mx-auto">
          
          {/* Brand Col */}
          <div className="flex flex-col gap-4">
            <div className="font-headline text-lg md:text-xl font-extrabold text-on-surface flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-on-secondary shadow-sm">
                <Stethoscope className="w-4 h-4" />
              </div>
              <span>Lumina Dental</span>
            </div>
            <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
              © 2024 Lumina Dental. Excellence in Clinical Dental Care & High-Performance Oral Wellness.
            </p>
          </div>

          {/* Links Col */}
          <nav className="flex flex-col gap-3 font-sans text-xs md:text-sm text-on-surface-variant">
            <h4 className="font-headline font-extrabold text-secondary uppercase tracking-wider mb-1">Connect</h4>
            <a onClick={() => handleScrollToSection("home")} className="hover:text-secondary cursor-pointer transition-colors">Contact Support</a>
            <a onClick={() => handleScrollToSection("scan-section")} className="hover:text-secondary cursor-pointer transition-colors">AI Dental Scanner</a>
            <a onClick={() => handleScrollToSection("quiz-section")} className="hover:text-secondary cursor-pointer transition-colors">Oral Diagnostics Quiz</a>
          </nav>

          {/* Secure certification Col */}
          <div className="flex flex-col gap-4">
            <div className="bg-surface-container rounded-2xl p-4 border border-outline-variant/10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container/40 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h5 className="font-headline font-bold text-xs text-on-surface">Verified Care Provider</h5>
                <p className="font-sans text-[10px] text-on-surface-variant mt-0.5">
                  Lumina Hubs are clinical partners fully audited for absolute sanitization & hygiene protocols.
                </p>
              </div>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
