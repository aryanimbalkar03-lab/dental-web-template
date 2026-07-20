import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ArrowRight, RotateCcw, Check, ShieldCheck, ClipboardList } from "lucide-react";
import { quizQuestions } from "../data";

interface QuizCardProps {
  onBookTreatment: (serviceId: string) => void;
}

export default function QuizCard({ onBookTreatment }: QuizCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQuestion = quizQuestions[currentIndex];

  const handleSelectOption = (optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handleNext = () => {
    if (!answers[currentQuestion.id]) return; // Must select an answer to progress
    
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setAnswers({});
    setQuizCompleted(false);
  };

  // Analyze answers and generate custom insights
  const generateInsights = () => {
    const flossing = answers[1]; // daily, weekly, rarely
    const goal = answers[2]; // whitening, alignment, health
    const bleeding = answers[3]; // never, sometimes, often
    const sensitivity = answers[4]; // none, mild, severe
    const lastVisit = answers[5]; // recent, moderate, old

    let recommendationTitle = "";
    let recommendationDescription = "";
    let primaryServiceId = "pro-clean";
    let score = 100;

    // Deduct oral hygiene score based on clinical answers
    if (flossing === "weekly") score -= 15;
    if (flossing === "rarely") score -= 30;
    if (bleeding === "sometimes") score -= 15;
    if (bleeding === "often") score -= 30;
    if (lastVisit === "moderate") score -= 10;
    if (lastVisit === "old") score -= 25;

    // Determine care focus
    if (goal === "whitening") {
      recommendationTitle = "Advanced Laser Whitening & Pro Scale Care";
      recommendationDescription = "Based on your focus on brightening, we recommend a combination of a foundational professional cleaning to clear surface plaque, followed immediately by our high-performance Whitening treatment. This yields a shade change of up to 8 tones in a single visit.";
      primaryServiceId = "whitening";
    } else if (goal === "alignment") {
      recommendationTitle = "Clear Aligner Orthodontic Discovery";
      recommendationDescription = "To address your straightening goals, we suggest booking a specialized Consultation for clear aligner Braces. We can capture a full 3D scan of your arches to design your digital movement map.";
      primaryServiceId = "braces";
    } else {
      recommendationTitle = "Clinical Hygiene Restoration & Scaling";
      recommendationDescription = "Your oral score highlights a need for structural scaling. A Lumina Pro Clean is strongly recommended to eliminate hardened calculus and support healthy gum attachment, resolving bleeding and minor irritation.";
      primaryServiceId = "pro-clean";
    }

    if (sensitivity === "severe") {
      recommendationTitle += " & Sensitivity Check";
      recommendationDescription += " Because you report severe tooth sensitivity, our clinical team will also conduct a focused pulp health test during your visit to rule out enamel cracking or deep decay.";
    }

    return {
      score,
      title: recommendationTitle,
      description: recommendationDescription,
      primaryServiceId,
    };
  };

  const selectedOption = answers[currentQuestion?.id] || "";
  const insights = quizCompleted ? generateInsights() : null;

  return (
    <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 h-full shadow-[0_20px_50px_-15px_rgba(26,26,26,0.06)] hover:shadow-[0_30px_60px_-15px_rgba(26,26,26,0.08)] transition-all duration-300 flex flex-col justify-between relative border border-outline-variant/15 overflow-hidden">
      
      <AnimatePresence mode="wait">
        {!quizCompleted ? (
          <motion.div
            key={`question-${currentQuestion.id}`}
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -25 }}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
            className="flex-grow flex flex-col justify-between h-full"
          >
            {/* Header section */}
            <div className="flex justify-between items-center mb-6">
              <span className="font-headline text-xs font-bold bg-primary-container text-on-primary-container px-3.5 py-1.5 rounded-full tracking-wider uppercase">
                Step {currentIndex + 1} of {quizQuestions.length}
              </span>
              <button 
                title="Oral Health Advisory Information"
                className="text-outline hover:text-secondary transition-colors"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Title section */}
            <div className="flex-grow flex flex-col justify-center py-4">
              <h3 className="font-headline text-xl md:text-2xl font-extrabold text-on-surface mb-8 text-center leading-tight">
                {currentQuestion.text}
              </h3>

              {/* Options selection stack */}
              <div className="flex flex-col gap-3.5 max-w-md mx-auto w-full">
                {currentQuestion.options.map((option) => {
                  const isChecked = selectedOption === option.id;
                  return (
                    <label key={option.id} className="group cursor-pointer select-none">
                      <input
                        type="radio"
                        name={`quiz-option-${currentQuestion.id}`}
                        value={option.id}
                        checked={isChecked}
                        onChange={() => handleSelectOption(option.id)}
                        className="peer sr-only"
                      />
                      <div className={`p-4.5 rounded-2xl border-2 hover:bg-surface-container-high transition-all duration-200 flex items-center justify-between ${
                        isChecked 
                          ? "border-secondary bg-secondary-fixed/15 shadow-sm" 
                          : "border-transparent bg-surface-container"
                      }`}>
                        <span className="font-headline font-bold text-sm text-on-surface">
                          {option.label}
                        </span>
                        
                        <div className={`w-5.5 h-5.5 rounded-full border-2 flex items-center justify-center transition-all ${
                          isChecked 
                            ? "border-secondary bg-secondary" 
                            : "border-outline group-hover:border-secondary"
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 text-on-secondary stroke-[3px]" />}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Bottom Next/Progress bar action bar */}
            <div className="mt-8 pt-6 border-t border-outline-variant/10 flex justify-between items-center">
              <div className="flex gap-1.5">
                {quizQuestions.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx <= currentIndex ? "w-6 bg-secondary" : "w-1.5 bg-surface-container-high"
                    }`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleNext}
                disabled={!selectedOption}
                className="bg-secondary text-on-secondary font-headline font-bold text-sm px-6 py-3 rounded-full hover:bg-on-secondary-container transition-all shadow-sm flex items-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {currentIndex === quizQuestions.length - 1 ? "Submit Plan" : "Next"}{" "}
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        ) : (
          /* QUIZ REPORT VIEW */
          <motion.div
            key="quiz-report"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex-grow flex flex-col justify-between h-full gap-5 text-left"
          >
            <div className="flex justify-between items-center border-b border-outline-variant/15 pb-3">
              <div>
                <h3 className="font-headline text-lg font-extrabold text-on-surface flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-secondary" /> Quiz Health Discovery
                </h3>
                <p className="text-[10px] font-mono text-outline uppercase tracking-wider">
                  Oral Health Diagnostics
                </p>
              </div>
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 text-xs font-headline font-bold text-secondary hover:text-on-secondary-container transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Restart
              </button>
            </div>

            <div className="flex-grow space-y-4">
              {/* Score Display */}
              <div className="flex items-center gap-4 bg-surface-container rounded-2xl p-4.5 border border-outline-variant/10">
                <div className="relative shrink-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full border-4 border-secondary/20 flex items-center justify-center">
                    <span className="font-headline text-lg font-extrabold text-secondary">
                      {insights?.score}
                    </span>
                  </div>
                  <div className="absolute inset-0 rounded-full border-4 border-secondary border-r-transparent animate-spin-slow pointer-events-none" />
                </div>
                <div>
                  <h4 className="font-headline font-extrabold text-sm text-on-surface">
                    Oral Wellness Index Score
                  </h4>
                  <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                    {insights && insights.score >= 80 
                      ? "Excellent foundational wellness. Slight modifications recommended to maximize brightness." 
                      : insights && insights.score >= 50
                      ? "Moderate concern. Focused hygiene cleanup is recommended to support tissue resilience."
                      : "Direct clinical care needed. Scheduling scaling prevents localized gum tissue recessions."}
                  </p>
                </div>
              </div>

              {/* Insights recommendation card */}
              {insights && (
                <div className="bg-secondary/5 border border-secondary/20 rounded-2xl p-5">
                  <h4 className="font-headline font-extrabold text-sm text-secondary flex items-center gap-1.5 mb-2">
                    <ShieldCheck className="w-4 h-4" /> Recommended Program: {insights.title}
                  </h4>
                  <p className="text-xs text-on-surface leading-relaxed mb-4">
                    {insights.description}
                  </p>
                  
                  <button
                    onClick={() => onBookTreatment(insights.primaryServiceId)}
                    className="bg-secondary text-on-secondary px-5 py-2.5 rounded-full text-xs font-headline font-bold hover:bg-on-secondary-container transition-all cursor-pointer shadow-md inline-flex items-center gap-1.5"
                  >
                    Auto-Fill Appointment & Book <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            <div className="text-[10px] font-sans text-outline italic border-t border-outline-variant/15 pt-3 leading-tight">
              *Disclaimer: This survey does not represent clinical evaluation. Always book a dentist checkup for complete bone and pocket probing diagnostics.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
