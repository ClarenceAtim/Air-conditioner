/** Static marketing content: testimonials, FAQs and team members. */

export interface Testimonial {
  name: string;
  location: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Sophie Laurent",
    location: "Lyon, France",
    quote:
      "The Polar Pro 12000 cooled our top-floor flat through the worst of the summer. Setup took five minutes and the app control is brilliant.",
    rating: 5,
  },
  {
    name: "Markus Weber",
    location: "Munich, Germany",
    quote:
      "Ordered an EverCool split system — free shipping arrived in three days and the installer they recommended was excellent. Whisper quiet.",
    rating: 5,
  },
  {
    name: "Olivia Bennett",
    location: "Manchester, United Kingdom",
    quote:
      "I was nervous buying online but the email order process was so simple and they replied within an hour. The tower fan is gorgeous and silent.",
    rating: 4,
  },
  {
    name: "Mateo Rossi",
    location: "Milan, Italy",
    quote:
      "Fantastic value and genuine EU support. The evaporative cooler is perfect for our climate and barely touches the electricity bill.",
    rating: 5,
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "Which countries do you ship to?",
    answer:
      "We ship free across the EU and UK, including France, Germany, Spain, Italy and the United Kingdom. Most orders arrive within 2–5 working days.",
  },
  {
    question: "How does ordering by email work?",
    answer:
      "Add items to your cart and tap “Complete Order by Email”, or use “Buy Now via Email” on any product. Your email app opens with the order details pre-filled — just add your delivery address and send. We reply within 24 hours to confirm and share secure payment instructions.",
  },
  {
    question: "What warranty do your products come with?",
    answer:
      "Every cooling system comes with a 2-year warranty as standard, and our split systems include a 5-year compressor warranty. If anything goes wrong, contact us and we'll make it right.",
  },
  {
    question: "Can I return a product if it's not right for me?",
    answer:
      "Yes. We offer 30-day returns on unused items in their original packaging. Get in touch and we'll arrange a collection or return label.",
  },
  {
    question: "Do portable units need installation?",
    answer:
      "No — portable air conditioners, fans and evaporative coolers work straight out of the box. Just attach the window-venting kit (included with portable ACs) and plug in. Split systems require professional installation, and we can recommend certified installers across Europe.",
  },
  {
    question: "Are the units energy efficient?",
    answer:
      "Absolutely. Our range spans energy classes A to A+++, and our inverter split systems and evaporative coolers are designed to keep running costs low. Each product page lists its energy class and power draw.",
  },
];

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export const team: TeamMember[] = [
  {
    name: "Elena Fischer",
    role: "Founder & CEO",
    bio: "After one too many sleepless summer nights, Elena set out to make premium cooling affordable and accessible across Europe.",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "James Carter",
    role: "Head of Product",
    bio: "James personally tests every unit we stock, obsessing over noise levels, efficiency and build quality so you don't have to.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Amara Okafor",
    role: "Customer Care Lead",
    bio: "Amara and her team answer every email within 24 hours, guiding customers from first question to cool, comfortable home.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
  },
];
