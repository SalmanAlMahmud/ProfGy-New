export interface WorkItem {
  id: string;
  type: "video" | "carousel" | "profile";
  tag: string;
  youtubeId?: string;
  mockup: {
    title?: string;
    meta?: string;
    slides?: string[];
  };
  overlay: {
    title: string;
    description: string;
    deliverables: string[];
  };
}

export const workContent = {
  headline: "Ideas transformed into personal brands.",
  note: "Concept work. These are demo projects made to show our approach. They are not real clients or results.",
  projects: [
    {
      id: "lawyer-brand",
      type: "video",
      tag: "Concept work",
      youtubeId: "uVQx18jjp5s",
      mockup: {
        title: "Three questions to ask before you hire a lawyer",
        meta: "Talking-head video",
      },
      overlay: {
        title: "Talking-head videos",
        description:
          "Speak straight to the camera and explain what you know in plain language, so people get to know you before they call.",
        deliverables: [
          "Hook and script writing",
          "Recording guidance",
          "Editing with captions",
        ],
      },
    },
    {
      id: "doctor-brand",
      type: "carousel",
      tag: "Concept work",
      mockup: {
        slides: [
          "Questions for your next checkup",
          "Read the label, not the claim",
          "Myth or habit?",
        ],
      },
      overlay: {
        title: "A doctor’s educational content",
        description: "Carousels that explain health topics clearly and point to a professional for advice.",
        deliverables: [
          "Educational carousel series",
          "Reusable slide templates",
        ],
      },
    },
    {
      id: "entrepreneur-brand",
      type: "profile",
      tag: "Concept work",
      mockup: {},
      overlay: {
        title: "An entrepreneur’s presence",
        description: "A profile, story, and content grid that tell one consistent founder story.",
        deliverables: [
          "Profile and bio rewrite",
          "Founder story series",
        ],
      },
    },
  ] as WorkItem[],
};