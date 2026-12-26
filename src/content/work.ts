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
  headline: "A closer look at our approach.",
  note: "These are concept projects, made to show how we work. They are not real clients or results.",
  projects: [
    {
      id: "lawyer-brand",
      type: "video",
      tag: "Concept",
      youtubeId: "uVQx18jjp5s",
      mockup: {},
      overlay: {
        title: "Talking head",
        description: "Clear, natural videos that help people get to know you.",
        deliverables: ["Script", "Guidance", "Captions"],
      },
    },
    {
      id: "doctor-brand",
      type: "video",
      tag: "Concept",
      youtubeId: "X1Hk3eXbRvA",
      mockup: {},
      overlay: {
        title: "Real estate tips",
        description: "Short, practical advice for buyers and sellers.",
        deliverables: ["Research", "Editing", "Captions"],
      },
    },
    {
      id: "entrepreneur-brand",
      type: "video",
      tag: "Concept",
      youtubeId: "sLpsYOX4H_s",
      mockup: {},
      overlay: {
        title: "Brand promotion",
        description: "A polished edit that shows what your brand does.",
        deliverables: ["Editing", "Motion", "Sound"],
      },
    },
    {
      id: "legal-brand",
      type: "video",
      tag: "Concept",
      youtubeId: "jVSJYVsmYV4",
      mockup: {},
      overlay: {
        title: "Legal explainer",
        description: "Legal topics explained in plain, simple language.",
        deliverables: ["Research", "Script", "Editing"],
      },
    },
  ] as WorkItem[],
};
