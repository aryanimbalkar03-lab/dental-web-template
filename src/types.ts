export interface ScanResult {
  alignment: string;
  shade: string;
  concerns: string;
  overallRecommendation: string;
}

export interface DentalService {
  id: string;
  name: string;
  description: string;
  price: number | "Consultation";
  iconName: string;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: {
    id: string;
    label: string;
  }[];
}

export interface BookingState {
  serviceId: string;
  date: string; // e.g. "2026-10-03"
  time: string; // e.g. "10:30 AM"
  patient: {
    firstName: string;
    lastName: string;
    email: string;
  };
  payment: {
    cardNumber: string;
    expiry: string;
    cvc: string;
  };
}
