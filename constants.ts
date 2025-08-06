import { Feature, Testimonial, TrustBadge } from './types';

export const FEATURES: Feature[] = [
  {
    icon: "💧",
    title: "Rapid Rehydration",
    description: "Instantly replenishes fluids and electrolytes to combat dehydration, the main cause of hangover symptoms."
  },
  {
    icon: "😵",
    title: "Headache & Nausea Relief",
    description: "Includes powerful, fast-acting medication to eliminate pounding headaches and settle your stomach."
  },
  {
    icon: "⚡",
    title: "Energy & Vitamin Boost",
    description: "A potent cocktail of B-vitamins and other essential nutrients to restore your energy levels and clear brain fog."
  },
  {
    icon: "✨",
    title: "Detox & Cleanse",
    description: "Helps your body flush out alcohol-related toxins, accelerating your recovery process."
  },
  {
    icon: "🏠",
    title: "We Come To You",
    description: "Our certified medical team brings discreet, professional IV therapy right to your villa or hotel, anywhere in Bali."
  },
  {
    icon: "⏱️",
    title: "Quick & Convenient",
    description: "The entire treatment takes about 45-60 minutes. Feel better fast without leaving your room."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    text: "One too many cocktails in Seminyak. I was useless the next morning. The Mounty team was a lifesaver. The IV had me feeling clear-headed and ready for brunch in an hour. Absolute magic!",
    author: "Alex R.",
    location: "Tourist, Seminyak",
    rating: 5
  },
  {
    text: "My head was pounding after a big night out. This service is a game-changer. So professional and fast. I was back by the pool feeling 100% in no time. Don't waste a day of your holiday being hungover!",
    author: "Sarah W.",
    location: "Traveler, Canggu",
    rating: 5
  },
  {
    text: "We had a bachelor party and the next day was rough for everyone. We booked Mounty for the group. Best decision ever. The nurse was amazing and got us all sorted out. Highly, highly recommend.",
    author: "Mike P.",
    location: "Bachelor Party, Kuta",
    rating: 5
  },
  {
    text: "I felt so dehydrated and nauseous. Drinking water wasn't cutting it. The Hangover IV was exactly what I needed. I felt the difference almost immediately. So grateful for this service!",
    author: "Emily T.",
    location: "Visitor, Uluwatu",
    rating: 5
  },
  {
    text: "Discreet, professional, and incredibly effective. If you're planning a big night in Bali, book this in advance. You won't regret it. It saved my vacation day.",
    author: "Ben C.",
    location: "Digital Nomad, Ubud",
    rating: 5
  },
  {
    text: "Honestly, I was skeptical, but the results speak for themselves. From feeling like death to feeling completely refreshed in under an hour. It's 100% worth it.",
    author: "Laura G.",
    location: "Tourist, Nusa Dua",
    rating: 5
  },
];

export const TRUST_BADGES: TrustBadge[] = [
  {
    icon: "✓",
    text: "Licensed Doctors & Nurses",
    subtext: "Fully certified & professional"
  },
  {
    icon: "✓",
    text: "Top-Quality Nutrients",
    subtext: "Safe and effective ingredients"
  },
  {
    icon: "✓",
    text: "Available 24/7",
    subtext: "We're always on call for you"
  },
  {
    icon: "✓",
    text: "We Come To You",
    subtext: "Serving all of Bali"
  }
];

export const WHATSAPP_LINK = "https://api.whatsapp.com/send?phone=6285142740977&text=Hello%20I%20want%20to%20consult%20about%20the%20treatment%20in%20Mounty%20Clinics%20%23WEB";