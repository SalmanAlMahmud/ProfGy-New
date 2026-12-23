export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: "LinkedIn" | "Instagram" | "Facebook";
  href: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  tagline: string;
  description: string;
  email: string;
  hero: {
    headline: string;
    lead: string;
    primaryCta: {
      text: string;
      href: string;
    };
    secondaryCta: {
      text: string;
      href: string;
    };
    speechBubble: string;
    mascotQuotes: string[];
  };
  navigation: NavItem[];
  socialLinks: SocialLink[];
  finalCta: {
    headline: string;
    body: string;
    ctaText: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "ProfGy",
  title: "ProfGy - Personal branding for professionals",
  tagline: "Personal branding for professionals.",
  description:
    "We help professionals turn their knowledge, experience, and personality into a recognizable personal brand. Organic growth only: no paid ads, no media buying.",
  email: "profgyofficial@gmail.com",
  hero: {
    headline: "Your expertise deserves a stronger presence.",
    lead: "We help professionals turn their knowledge, experience, and personality into a recognizable personal brand.",
    primaryCta: {
      text: "Request a call",
      href: "#top",
    },
    secondaryCta: {
      text: "Explore concept work",
      href: "#work",
    },
    speechBubble: "Hi, I’m Prof. Let’s make you visible.",
    mascotQuotes: [
      "Hi, I’m Prof. Let’s make you visible.",
      "Your expertise is loud. Your profile should be too.",
      "Ask me anything. Well, ask the team.",
      "Great work gets lost without a clear brand.",
      "No paid ads. Just good ideas, published consistently.",
      "Move your mouse. I’m keeping an eye on you!",
    ],
  },
  navigation: [
    { label: "Who we help", href: "/#who" },
    { label: "What we do", href: "/#what" },
    { label: "Process", href: "/#proc" },
    { label: "Concept work", href: "/#work" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Why ProfGy", href: "/#why" },
    { label: "About", href: "/about" },
  ],
  socialLinks: [
    { platform: "LinkedIn", href: "https://www.linkedin.com/company/profgy/" },
    { platform: "Instagram", href: "https://www.instagram.com/profgyoffcial/" },
    { platform: "Facebook", href: "https://www.facebook.com/share/1G5DobMxL8/" },
  ],
  finalCta: {
    headline: "Ready to make your expertise visible?",
    body: "Let’s build a personal brand that reflects the value you bring.",
    ctaText: "Request a call",
  },
};
