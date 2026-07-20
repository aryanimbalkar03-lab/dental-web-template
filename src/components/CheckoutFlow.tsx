import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Sun, Shield, Layers, Trash2, Check,
  Apple, CreditCard, Lock, Calendar, Clock, User, Mail, 
  CheckCircle2, ArrowRight, ShieldCheck, Heart
} from "lucide-react";
import { DentalService } from "../types";
import { dentalServices } from "../data";

interface CheckoutFlowProps {
  selectedServiceId: string;
  setSelectedServiceId: (id: string) => void;
  selectedDay: number;
  setSelectedDay: (day: number) => void;
  selectedTime: string;
  setSelectedTime: (time: string) => void;
  patient: { firstName: string; lastName: string; email: string };
  setPatient: (patient: any) => void;
  card: { number: string; expiry: string; cvc: string };
  setCard: (card: any) => void;
  onSubmitBooking: () => void;
}

// Map database icons to custom React Lucide renderers
const renderServiceIcon = (iconName: string, isChecked: boolean) => {
  const css = `w-8 h-8 transition-transform duration-300 group-hover:scale-110 ${
    isChecked ? "text-secondary" : "text-primary"
  }`;
  switch (iconName) {
    case "Sparkles": return <Sparkles className={css} />;
    case "Sun": return <Sun className={css} />;
    case "Shield": return <Shield className={css} />;
    case "Layers": return <Layers className={css} />;
    case "Trash2": return <Trash2 className={css} />;
    default: return <Sparkles className={css} />;
  }
};

export default function CheckoutFlow({
  selectedServiceId,
  setSelectedServiceId,
  selectedDay,
  setSelectedDay,
  selectedTime,
  setSelectedTime,
  patient,
  setPatient,
  card,
  setCard,
  onSubmitBooking
}: CheckoutFlowProps) {
  
  const [walletLoading, setWalletLoading] = useState<string | null>(null);
  const [walletNotice, setWalletNotice] = useState<string | null>(null);

  // Calendar parameters matching mockup
  const calendarDays = [
    { day: 28, active: false, currentMonth: false },
    { day: 29, active: false, currentMonth: false },
    { day: 30, active: false, currentMonth: false },
    { day: 1, active: true, currentMonth: true },
    { day: 2, active: true, currentMonth: true },
    { day: 3, active: true, currentMonth: true }, // Default selected
    { day: 4, active: true, currentMonth: true },
    { day: 5, active: true, currentMonth: true },
    { day: 6, active: true, currentMonth: true },
    { day: 7, active: true, currentMonth: true },
    { day: 8, active: true, currentMonth: true },
    { day: 9, active: true, currentMonth: true },
    { day: 10, active: true, currentMonth: true },
    { day: 11, active: true, currentMonth: true }
  ];

  const handleWalletClick = (wallet: string) => {
    setWalletLoading(wallet);
    setWalletNotice(null);
    setTimeout(() => {
      setWalletLoading(null);
      // Fill details
      setPatient({
        firstName: "Jane",
        lastName: "Doe",
        email: "jane.doe@example.com"
      });
      setWalletNotice(`Securely connected to ${wallet}! Patient details auto-filled.`);
      // Clear notice after 5 seconds
      setTimeout(() => setWalletNotice(null), 5000);
    }, 1200);
  };

  const handleInputChange = (field: string, value: string) => {
    setPatient((prev: any) => ({ ...prev, [field]: value }));
  };

  const handleCardChange = (field: string, value: string) => {
    setCard((prev: any) => ({ ...prev, [field]: value }));
  };

  const isFormValid = patient.firstName && patient.lastName && patient.email && card.number && card.expiry && card.cvc;

  return (
    <div className="space-y-12 relative w-full">
      
      {/* 1. SELECT SERVICE STEP */}
      <div className="bg-surface-container-lowest rounded-3xl shadow-[0_20px_50px_-15px_rgba(26,26,26,0.04)] p-6 md:p-10 border border-outline-variant/20 relative z-10 transition-all duration-300">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-headline font-bold text-sm shadow-md relative overflow-hidden shrink-0">
            <span className="relative z-10">1</span>
          </div>
          <h2 className="font-headline text-xl md:text-2xl font-extrabold text-on-surface">Select Service</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pl-0 md:pl-14">
          {dentalServices.map((service) => {
            const isChecked = selectedServiceId === service.id;
            return (
              <label key={service.id} className="cursor-pointer group select-none">
                <input
                  type="radio"
                  name="dental-service-radio"
                  value={service.id}
                  checked={isChecked}
                  onChange={() => setSelectedServiceId(service.id)}
                  className="peer sr-only"
                />
                <div className={`h-full p-5 rounded-2xl border-2 transition-all duration-300 bg-surface flex flex-col justify-between ${
                  isChecked 
                    ? "border-secondary bg-primary-container/20 shadow-sm scale-[1.01]" 
                    : "border-outline-variant/30 hover:border-secondary-fixed hover:translate-y-[-2px] hover:shadow-sm"
                }`}>
                  <div className="flex justify-between items-start mb-3">
                    {renderServiceIcon(service.iconName, isChecked)}
                    
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      isChecked 
                        ? "border-secondary bg-secondary" 
                        : "border-outline-variant group-hover:border-secondary"
                    }`}>
                      {isChecked && <Check className="w-3.5 h-3.5 text-on-secondary stroke-[3.5px]" />}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-headline font-extrabold text-base text-on-surface mb-1">
                      {service.name}
                    </h3>
                    <p className="font-sans text-xs text-on-surface-variant mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <p className="font-mono text-xs font-bold text-secondary">
                      {typeof service.price === "number" ? `₹${service.price.toLocaleString("en-IN")}` : service.price}
                    </p>
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* 2. DATE & TIME STEP */}
      <div className="bg-surface-container-lowest rounded-3xl shadow-[0_20px_50px_-15px_rgba(26,26,26,0.04)] p-6 md:p-10 border border-outline-variant/20 relative z-10 transition-all duration-300">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-headline font-bold text-sm shadow-md relative overflow-hidden shrink-0">
            <span className="relative z-10">2</span>
          </div>
          <h2 className="font-headline text-xl md:text-2xl font-extrabold text-on-surface">Date &amp; Time</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pl-0 md:pl-14">
          
          {/* Calendar Picker */}
          <div>
            <h3 className="font-headline text-xs font-bold text-outline-variant uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-secondary" /> October 2026 Calendar
            </h3>
            
            {/* Week Headers */}
            <div className="grid grid-cols-7 gap-2 text-center font-headline text-xs font-extrabold text-on-surface-variant mb-3">
              <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1.5 text-center font-mono text-xs font-medium">
              {calendarDays.map((item, idx) => {
                const isSelected = selectedDay === item.day && item.active;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={!item.active}
                    onClick={() => setSelectedDay(item.day)}
                    className={`py-2 rounded-xl transition-all duration-200 cursor-pointer ${
                      !item.active 
                        ? "text-outline/30 cursor-not-allowed" 
                        : isSelected
                        ? "bg-secondary text-on-secondary font-extrabold shadow-sm scale-105"
                        : "text-on-surface hover:bg-surface-container-high"
                    }`}
                  >
                    {item.day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Picker */}
          <div>
            <h3 className="font-headline text-xs font-bold text-outline-variant uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-secondary" /> Select Appointment Time
            </h3>

            <div className="grid grid-cols-2 gap-3.5">
              {["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM"].map((time, idx) => {
                const isSelected = selectedTime === time;
                const isDisabled = time === "02:30 PM"; // Disabled/Fully Booked representation
                
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 px-4 rounded-xl font-headline text-xs font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 border ${
                      isDisabled
                        ? "text-outline/40 border-outline-variant/20 bg-surface-container/50 cursor-not-allowed line-through"
                        : isSelected
                        ? "border-secondary bg-primary-container/20 text-secondary border-2"
                        : "border-outline-variant/30 text-on-surface hover:border-secondary hover:bg-primary-container/10"
                    }`}
                  >
                    {time} {isDisabled && "(Booked)"}
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* 3. PATIENT DETAILS & SECURE STRIPE CHECKOUT PAYMENT */}
      <div className="bg-surface-container-lowest rounded-3xl shadow-[0_20px_50px_-15px_rgba(26,26,26,0.04)] p-6 md:p-10 border border-outline-variant/20 relative z-10 transition-all duration-300">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-headline font-bold text-sm shadow-md relative overflow-hidden shrink-0">
            <span className="relative z-10">3</span>
          </div>
          <h2 className="font-headline text-xl md:text-2xl font-extrabold text-on-surface">Details &amp; Payment</h2>
        </div>

        {/* Patient Details Form Block */}
        <div className="space-y-6 mb-10 pl-0 md:pl-14">
          <h3 className="font-headline text-sm font-extrabold text-on-surface uppercase tracking-wider flex items-center gap-2">
            <User className="w-4 h-4 text-secondary" /> Patient Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block font-mono text-xs font-semibold text-on-surface-variant mb-2">First Name</label>
              <input
                type="text"
                value={patient.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                className="w-full bg-surface border border-outline-variant/50 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none"
                placeholder="Jane"
                required
              />
            </div>
            <div>
              <label className="block font-mono text-xs font-semibold text-on-surface-variant mb-2">Last Name</label>
              <input
                type="text"
                value={patient.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                className="w-full bg-surface border border-outline-variant/50 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none"
                placeholder="Doe"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-mono text-xs font-semibold text-on-surface-variant mb-2">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={patient.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="w-full bg-surface border border-outline-variant/50 rounded-xl pl-11 pr-4 py-3 text-sm focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none"
                  placeholder="jane.doe@example.com"
                  required
                />
                <Mail className="w-4 h-4 absolute left-4 top-3.5 text-outline" />
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods Block */}
        <div className="space-y-6 pl-0 md:pl-14">
          <h3 className="font-headline text-sm font-extrabold text-on-surface uppercase tracking-wider flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-secondary" /> Secure Payment Details
          </h3>

          {/* Express Wallet CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-2">
            <button
              type="button"
              onClick={() => handleWalletClick("Apple Pay")}
              disabled={walletLoading !== null}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border border-outline-variant hover:bg-surface-container-high transition-all hover:scale-[1.01] active:scale-98 bg-surface-container-lowest font-headline text-sm font-bold cursor-pointer disabled:opacity-55"
            >
              {walletLoading === "Apple Pay" ? (
                <div className="w-5 h-5 border-2 border-secondary border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Apple className="w-4 h-4 shrink-0" /> Pay
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleWalletClick("Google Pay")}
              disabled={walletLoading !== null}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border border-outline-variant hover:bg-surface-container-high transition-all hover:scale-[1.01] active:scale-98 bg-surface-container-lowest font-headline text-sm font-bold cursor-pointer disabled:opacity-55"
            >
              {walletLoading === "Google Pay" ? (
                <div className="w-5 h-5 border-2 border-secondary border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span className="font-extrabold text-primary shrink-0">Google</span> Pay
                </>
              )}
            </button>
          </div>

          <AnimatePresence>
            {walletNotice && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -10 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -10 }}
                className="bg-primary/5 text-primary border border-primary/10 rounded-xl p-3 text-xs font-medium flex items-center gap-2 mb-4"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 text-secondary" />
                <span>{walletNotice}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-outline-variant/20"></div>
            <span className="flex-shrink-0 mx-4 text-outline font-mono text-xs uppercase tracking-wider">
              or pay securely with credit card
            </span>
            <div className="flex-grow border-t border-outline-variant/20"></div>
          </div>

          {/* Custom Card Form Inputs */}
          <div className="space-y-4">
            <div>
              <label className="block font-mono text-xs font-semibold text-on-surface-variant mb-2">Card Number</label>
              <div className="relative">
                <input
                  type="text"
                  value={card.number}
                  onChange={(e) => handleCardChange("number", e.target.value)}
                  className="w-full bg-surface border border-outline-variant/50 rounded-xl pl-11 pr-4 py-3 text-sm focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none font-mono"
                  placeholder="4111 2222 3333 4444"
                  maxLength={19}
                  required
                />
                <CreditCard className="w-4 h-4 absolute left-4 top-3.5 text-outline" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block font-mono text-xs font-semibold text-on-surface-variant mb-2">Expiry Date</label>
                <input
                  type="text"
                  value={card.expiry}
                  onChange={(e) => handleCardChange("expiry", e.target.value)}
                  className="w-full bg-surface border border-outline-variant/50 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none font-mono"
                  placeholder="MM/YY"
                  maxLength={5}
                  required
                />
              </div>
              <div>
                <label className="block font-mono text-xs font-semibold text-on-surface-variant mb-2">Security CVC</label>
                <input
                  type="password"
                  value={card.cvc}
                  onChange={(e) => handleCardChange("cvc", e.target.value)}
                  className="w-full bg-surface border border-outline-variant/50 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none font-mono"
                  placeholder="123"
                  maxLength={4}
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Final Trigger Booking Button */}
        <div className="mt-10 flex justify-end pl-0 md:pl-14">
          <motion.button
            whileHover={isFormValid ? { scale: 1.02 } : {}}
            whileTap={isFormValid ? { scale: 0.98 } : {}}
            type="button"
            onClick={onSubmitBooking}
            disabled={!isFormValid}
            className={`w-full sm:w-auto relative overflow-hidden text-on-secondary font-headline font-bold text-sm px-10 py-4 rounded-full transition-all duration-300 shadow-md cursor-pointer flex items-center justify-center gap-2 ${
              isFormValid 
                ? "bg-secondary hover:bg-on-secondary-container hover:shadow-lg hover:scale-105" 
                : "bg-outline/30 cursor-not-allowed opacity-50"
            }`}
          >
            <span className="relative z-10 flex items-center gap-1.5">
              Complete Checkout <Lock className="w-4 h-4" />
            </span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2.5s_infinite]" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
