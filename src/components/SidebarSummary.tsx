import { ShieldCheck } from "lucide-react";
import { dentalServices } from "../data";

interface SidebarSummaryProps {
  selectedServiceId: string;
  selectedDay: number;
  selectedTime: string;
}

export default function SidebarSummary({
  selectedServiceId,
  selectedDay,
  selectedTime
}: SidebarSummaryProps) {
  
  const selectedService = dentalServices.find((s) => s.id === selectedServiceId) || dentalServices[0];

  const price = selectedService.price;
  const isConsultation = price === "Consultation";

  // Calculate taxes and totals dynamically
  const subtotal = isConsultation ? 0 : (price as number);
  const tax = isConsultation ? 0 : subtotal * 0.08;
  const total = isConsultation ? "Consultation" : subtotal + tax;

  return (
    <div className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/20 shadow-lg sticky top-28 transition-all duration-300 hover:shadow-xl">
      <h3 className="font-headline text-base md:text-lg font-extrabold text-on-surface mb-6 border-b border-outline-variant/15 pb-4">
        Order Summary
      </h3>

      <div className="space-y-5 mb-6">
        
        {/* Active Line Item */}
        <div className="flex justify-between items-start">
          <div>
            <p className="font-headline text-sm font-bold text-on-surface">
              Lumina {selectedService.name}
            </p>
            <p className="font-sans text-xs text-on-surface-variant mt-1">
              Oct {selectedDay}, {selectedTime}
            </p>
          </div>
          <p className="font-mono text-xs font-bold text-on-surface">
            {isConsultation ? "—" : `₹${subtotal.toLocaleString("en-IN")}`}
          </p>
        </div>

        {/* GST/Tax Line Item */}
        <div className="flex justify-between items-center text-on-surface-variant">
          <p className="font-sans text-xs font-medium">Tax (GST 8%)</p>
          <p className="font-mono text-xs font-bold">
            {isConsultation ? "—" : `₹${tax.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          </p>
        </div>

      </div>

      {/* Grand Total Row */}
      <div className="border-t border-outline-variant/15 pt-4 flex justify-between items-center mb-6">
        <p className="font-headline text-sm font-bold text-on-surface">Total</p>
        <p className="font-headline text-base md:text-lg font-extrabold text-secondary tracking-tight transition-transform hover:scale-102">
          {typeof total === "number" ? `₹${total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}` : total}
        </p>
      </div>

      {/* Stripe Verification Security Trust Box */}
      <div className="bg-primary-container/30 rounded-xl p-4 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
        <p className="font-sans text-[11px] text-on-surface-variant leading-relaxed">
          Secure, encrypted checkout. Your clinical deposit and payment information is processed securely by Stripe with AES-256 protocols.
        </p>
      </div>
    </div>
  );
}
