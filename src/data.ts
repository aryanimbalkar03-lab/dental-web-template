import { DentalService, QuizQuestion } from "./types";

export const dentalServices: DentalService[] = [
  {
    id: "pro-clean",
    name: "Pro Clean",
    description: "Advanced ultrasonic scaling.",
    price: 1500,
    iconName: "Sparkles",
  },
  {
    id: "whitening",
    name: "Whitening",
    description: "Laser-activated brightness.",
    price: 3000,
    iconName: "Sun",
  },
  {
    id: "implants",
    name: "Implants",
    description: "Titanium root replacement.",
    price: "Consultation",
    iconName: "Shield",
  },
  {
    id: "braces",
    name: "Braces",
    description: "Clear aligner therapy.",
    price: "Consultation",
    iconName: "Layers",
  },
  {
    id: "tooth-removal",
    name: "Tooth Removal",
    description: "Safe and painless extraction.",
    price: 4500,
    iconName: "Trash2",
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    text: "How often do you floss?",
    options: [
      { id: "daily", label: "Daily" },
      { id: "weekly", label: "Weekly" },
      { id: "rarely", label: "Rarely" },
    ],
  },
  {
    id: 2,
    text: "What is your primary smile goal?",
    options: [
      { id: "whitening", label: "Brightening & Whitening" },
      { id: "alignment", label: "Straightening & Alignment" },
      { id: "health", label: "General Hygiene & Health" },
    ],
  },
  {
    id: 3,
    text: "Do your gums bleed when brushing or flossing?",
    options: [
      { id: "never", label: "Never" },
      { id: "sometimes", label: "Occasionally" },
      { id: "often", label: "Frequently" },
    ],
  },
  {
    id: 4,
    text: "Do you experience tooth sensitivity to hot or cold?",
    options: [
      { id: "none", label: "No sensitivity" },
      { id: "mild", label: "Mild sensitivity" },
      { id: "severe", label: "Severe sensitivity" },
    ],
  },
  {
    id: 5,
    text: "When was your last professional dental cleaning?",
    options: [
      { id: "recent", label: "Within the last 6 months" },
      { id: "moderate", label: "6 to 12 months ago" },
      { id: "old", label: "Over a year ago" },
    ],
  },
];
