export type FaqItem = { q: string; a: string };

const cost = { q: "How much does it cost?", a: "Quotes are free. Call or text a list or a photo of what needs to go and we'll give you a price." };
const dumping = { q: "Is dumping included?", a: "Yes. Trash and dumping are included in our service." };
const area = { q: "Where do you work?", a: "Temple, TX and surrounding areas. If you're not sure we cover you, call and ask." };
const home = { q: "Do I need to be home?", a: "Not always. We offer curbside pickup and contactless service. Ask about it when you call." };
const pay = { q: "How can I pay?", a: "We take Visa, Mastercard, American Express and Discover." };
const insured = { q: "Are you licensed and insured?", a: "Yes, both." };
const size = { q: "Is my job too small, or too big?", a: "No job is too small or too large. We pick up single items and clear out whole houses." };
const days = { q: "What days are you open?", a: "Every day of the week, 8 am to 7 pm." };

export const homeFaqs: FaqItem[] = [cost, dumping, size, home, area, pay];
export const serviceFaqs: FaqItem[] = [cost, dumping, home, size, insured];
export const contactFaqs: FaqItem[] = [cost, home, area, days, pay, insured];
export const trailerFaqs: FaqItem[] = [
  { q: "What does the trailer cost to rent?", a: "Call or text with the weekend you need and we'll give you the price for it." },
  { q: "Is the trailer free on my weekend?", a: "Text us the date and we'll check. If it's booked, ask which weekend is open next." },
  { q: "What if I don't want to load it?", a: "Then we'll do the work for you. Tell us what needs to go and we'll quote the whole job." },
  { q: "What can I put in it?", a: "Tell us what you're loading when you call and we'll let you know if anything needs different handling." },
  area,
];
