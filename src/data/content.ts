export type Testimonial = { quote: string; name: string; context: string; rating: number; image?: string; };
export const TESTIMONIALS: Testimonial[] = [
  { quote: "Alexis didn't just find us a house — she understood exactly what we were trying to build for our family and negotiated like it was her own money on the line.", name: "Marguerite & Thomas Ellison", context: "Purchased in South of Broad, 2025", rating: 5 },
  { quote: "We interviewed four agents before listing. Alexis was the only one who came in with a pricing strategy backed by real data instead of a number designed to win the listing.", name: "David Ahn", context: "Sold in Wraggborough, 2024", rating: 5 },
  { quote: "Discreet, sharp, and completely unflappable during a multiple-offer situation that could have gone sideways fast. That's exactly what you want on your side.", name: "Priya Chandrasekaran", context: "Purchased on Sullivan's Island, 2025", rating: 5 },
];
export type Stat = { value: number; suffix?: string; prefix?: string; label: string; };
export const STATS: Stat[] = [
  { value: 412, prefix: "$", suffix: "M+", label: "In career transaction volume" },
  { value: 168, suffix: "+", label: "Properties closed" },
  { value: 11, label: "Years serving the Lowcountry" },
  { value: 21, label: "Average days on market" },
];
export type FaqItem = { question: string; answer: string };
export const HOME_FAQS: FaqItem[] = [
  { question: "Do you work with both buyers and sellers?", answer: "Yes. Most of our clients come through referral for one side of a transaction and return for the other years later — the same strategic approach applies whether we're positioning your home for sale or negotiating on your behalf as a buyer." },
  { question: "What areas do you cover?", answer: "We focus on the Charleston peninsula, the barrier islands, and the surrounding Lowcountry — South of Broad, Wraggborough, Cannonborough-Elliottborough, Sullivan's Island, and Isle of Palms." },
  { question: "How quickly can we schedule a consultation?", answer: "Most initial consultations happen within 48 hours of first contact. We reply personally to every inquiry — never an automated queue." },
  { question: "Do you handle off-market or discreet sales?", answer: "Regularly. For clients who value privacy, we can position a property with a curated group of qualified buyers before it ever reaches the open market." },
];
export type ProcessStep = { step: string; title: string; description: string; };
export const PROCESS_STEPS: ProcessStep[] = [
  { step: "01", title: "Strategic consultation", description: "We start by understanding your goals, timeline, and non-negotiables — not by pushing a pre-built plan." },
  { step: "02", title: "Market positioning", description: "Every listing is priced and presented using current comparable data, not intuition or a number designed to win your business." },
  { step: "03", title: "Considered negotiation", description: "We negotiate the way we'd want someone negotiating on our own behalf — firmly, transparently, and without unnecessary friction." },
  { step: "04", title: "Closing & beyond", description: "Our relationship doesn't end at closing. Clients return to us for their next move, and refer the people they trust most." },
];
export type Award = { name: string; year: string; issuer: string };
export const AWARDS: Award[] = [
  { name: "Top 1% Agent, Charleston MLS", year: "2023–2025", issuer: "Charleston Trident MLS" },
  { name: "Best of Lowcountry — Real Estate", year: "2024", issuer: "Charleston City Paper" },
  { name: "RealTrends Verified", year: "2025", issuer: "RealTrends" },
  { name: "Featured Agent", year: "2024", issuer: "Southern Living" },
];