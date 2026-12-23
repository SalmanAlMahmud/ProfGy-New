export interface PersonaItem {
  id: string;
  role: string;
  description: string;
  video: string;
  poster: string;
}

export const personasContent = {
  headline: "Great professionals. Stronger personal brands.",
  personas: [
    {
      id: "social-media-educator",
      role: "Social Media Educator",
      description: "Shares quick Instagram privacy and messaging tips in Persian.",
      video: "/videos/professions/video1.mp4",
      poster: "/videos/professions/posters/social-media-educator.jpg",
    },
    {
      id: "cosmetic-dentist",
      role: "Cosmetic Dentist",
      description: "Compares composite and Emax veneers for patients choosing between treatments.",
      video: "/videos/professions/video5.mp4",
      poster: "/videos/professions/posters/cosmetic-dentist.jpg",
    },
    {
      id: "logistics-entrepreneur",
      role: "Logistics Entrepreneur",
      description: "Explains order fulfilment and shipping for growing online businesses in Arabic.",
      video: "/videos/professions/video4.mp4",
      poster: "/videos/professions/posters/logistics-entrepreneur.jpg",
    },
    {
      id: "business-storyteller",
      role: "Business Storyteller",
      description: "Breaks down how McDonald’s built its business empire, in Portuguese.",
      video: "/videos/professions/video6.mp4",
      poster: "/videos/professions/posters/business-storyteller.jpg",
    },
    {
      id: "ai-design-creator",
      role: "AI Design Creator",
      description: "Shows how to turn AI-generated visuals into a polished UI animation.",
      video: "/videos/professions/video2.mp4",
      poster: "/videos/professions/posters/ai-design-creator.jpg",
    },
    {
      id: "dentist",
      role: "Dentist",
      description: "Introduces a modern dental clinic and the technology behind patient care.",
      video: "/videos/professions/video8.mp4",
      poster: "/videos/professions/posters/dentist.jpg",
    },
    {
      id: "creator",
      role: "Creator",
      description: "Shares a candid personal reflection straight to camera in Spanish.",
      video: "/videos/professions/video3.mp4",
      poster: "/videos/professions/posters/creator.jpg",
    },
    {
      id: "content-strategist",
      role: "Content Strategist",
      description: "Explains YouTube growth, virality scoring, and when not to automate content.",
      video: "/videos/professions/video7.mp4",
      poster: "/videos/professions/posters/content-strategist.jpg",
    },
  ] as PersonaItem[],
};
