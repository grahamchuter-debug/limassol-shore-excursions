import type { FAQ } from "./types";
import { getHomepageFaqs } from "./homepage";

export const extraFaqs: FAQ[] = [
  {
    question: "Where do cruise ships dock in Limassol?",
    answer:
      "At Limassol New Port / passenger terminal. Marina and old town are 10–15 minutes by taxi; island sights need coaches or taxis.",
  },
  {
    question: "How long does a Best of Cyprus shore excursion take?",
    answer:
      "Typically 6–7 hours door-to-door including Kourion, Kolossi and Aphrodite's Rock with return buffer to New Port.",
  },
  {
    question: "Can I visit Kourion without a shore excursion?",
    answer:
      "Yes by taxi from the port — agree wait times and price. Organised tours handle tickets, guides and multi-stop timing more reliably.",
  },
  {
    question: "What is the best Limassol excursion for first-time visitors?",
    answer:
      "Best of Cyprus — Kourion, Kolossi and Aphrodite's Rock — on 8+ hour calls, or half-day Kourion on shorter calls.",
  },
  {
    question: "Should I book excursions through my cruise line?",
    answer:
      "Ship tours guarantee the vessel waits if their excursion is late. Reputable independent operators track all-aboard with buffers — often smaller groups and more flexible routing.",
  },
  {
    question: "Is a Limassol port day long enough for Kourion and Troodos?",
    answer:
      "Not at depth on standard calls. Choose coastal classic or mountains — private long days can blend foothills with a short coastal stop only when hours are generous.",
  },
  {
    question: "How early should I return to the port from Aphrodite's Rock?",
    answer:
      "Allow 40–50 minutes drive plus a 60–90 minute buffer before all-aboard. Book excursions with ship-tracking for safest timing.",
  },
  {
    question: "What currency is used in Limassol?",
    answer:
      "The euro. Cards work widely in Limassol; carry some cash for taxis and small purchases if needed.",
  },
  {
    question: "Are Limassol shore excursions suitable for limited mobility?",
    answer:
      "Kourion paths are uneven and exposed. Private tours with shorter routes and vehicle drops work better than full group walking days. Kolossi keep stairs are narrow.",
  },
  {
    question: "When is peak cruise season in Limassol?",
    answer:
      "April through October, with heaviest ship traffic June to September. Book popular coastal combos before sailing in peak summer.",
  },
];

export function getAllFaqs(): FAQ[] {
  return [...getHomepageFaqs(), ...extraFaqs];
}
