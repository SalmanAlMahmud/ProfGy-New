// Offer shesh hole false likho: kata dam, "25% OFF" ar offer er lekha chole jabe.
const SHOW_OFFER = true;

export interface PricingPackage {
  // Purono id rakha hoyeche, jate email o database er code na bhange.
  id: "starter" | "growth" | "authority";
  label: string;
  price: string;
  offerPrice?: string;
  offerNote?: string;
  unit: string;
  tagline: string;
  features: string[];
  bestFor: string;
  tiers?: { name: string; price: string }[];
  featured?: boolean;
}

export interface PricingContent {
  headline: string;
  subtext: string;
  ctaText: string;
  campaignTermsTitle: string;
  campaignTerms: string[];
  label: string;
  note?: string;
  packages: PricingPackage[];
}

export const pricingContent: PricingContent = {
  headline: "Pricing built for serious growth.",
  subtext: "Build your personal brand with us, or come to us just for video editing.",
  ctaText: "Book a discovery call",
  campaignTermsTitle: "Package terms",
  campaignTerms: [
    ...(SHOW_OFFER
      ? ["25% off Personal Branding: the Foundation program, and the first 6 months of Ongoing"]
      : []),
    "Video editing quotes depend on duration, complexity, animation and turnaround time",
    "Paid advertising/media buying is not included",
    "Results and views are not guaranteed; strategy is continuously optimized based on performance",
  ],
  label: "Remote Personal Branding",
  note: "International clients are responsible for recording and providing raw footage. ProfGy provides recording guidance and remote production direction.",
  packages: [
    {
      id: "starter",
      label: "Foundation",
      price: "$3,600",
      offerPrice: SHOW_OFFER ? "$2,700" : undefined,
      unit: "/90 days",
      tagline: "Build your personal brand from the ground up.",
      features: [
        "Personal brand strategy & positioning",
        "Audience and competitor research",
        "Unique value proposition",
        "Content pillars & 90-day roadmap",
        "36 short-form videos",
        "12 carousel posts",
        "Research & scriptwriting",
        "Creative direction & visual identity",
        "Social profile optimization",
        "Personal portfolio website",
        "Content distribution on selected platforms",
        "Monthly performance review",
      ],
      bestFor: "Founders, professionals and experts building a strong online presence.",
    },
    {
      id: "growth",
      label: "Ongoing",
      price: "$1,500",
      offerPrice: SHOW_OFFER ? "$1,125" : undefined,
      unit: "/month",
      featured: true,
      tagline: "Stay consistent, keep growing, build lasting authority.",
      features: [
        "Monthly brand strategy",
        "Content research & topic planning",
        "Monthly content calendar",
        "Professional scriptwriting",
        "Short-form video production & editing",
        "Carousel content design",
        "Creative direction & storytelling",
        "Social media distribution",
        "Performance tracking & analysis",
        "Continuous optimization",
      ],
      bestFor:
        "Professionals with a brand foundation who want consistent content. Portfolio website not included.",
    },
    {
      id: "authority",
      label: "Video Editing",
      price: "$50",
      unit: "/video",
      tagline: "Your footage. Our creative execution.",
      features: [
        "Video cutting & editing",
        "Subtitles & captions",
        "Motion graphics & animation",
        "Sound design & audio enhancement",
        "Color correction & grading",
        "B-roll & visual storytelling",
        "Transitions & visual effects",
        "Reels, Shorts & LinkedIn videos",
        "Long-form video editing",
        "Custom styles for your brand",
      ],
      bestFor: "Creators, businesses and agencies needing reliable editing.",
    },
  ],
};

// ---------- Bangladesh (BDT) pricing ----------

const [intlFoundation, intlOngoing, intlEditing] = pricingContent.packages;

export const localTerms: string[] = [
  ...(SHOW_OFFER ? ["25% launch offer applies to the Foundation program only"] : []),
  "Editing price per reel depends on the level of editing needed",
  "Paid advertising/media buying is not included",
  "Results and views are not guaranteed; strategy is continuously optimized based on performance",
];

export const localPackages: PricingPackage[] = [
  {
    ...intlFoundation,
    price: "৳75,000",
    offerPrice: SHOW_OFFER ? "৳56,250" : undefined,
    features: [
      "36 professionally edited reels",
      "16 carousels",
      "3 professional shooting sessions",
      "Personal brand positioning",
      "Content strategy & planning",
      "Scriptwriting",
      "Social media optimization",
      "Reel covers",
      "Content calendar",
    ],
  },
  {
    ...intlOngoing,
    price: "৳25,000",
    offerPrice: undefined,
    offerNote: undefined,
  },
  {
    ...intlEditing,
    price: "৳1,500",
    unit: "/reel",
    tiers: [
      { name: "Basic", price: "৳1,500" },
      { name: "Advanced", price: "৳2,000" },
      { name: "Premium", price: "৳3,000+" },
    ],
  },
];
