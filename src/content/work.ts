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
      mockup: {},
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
      type: "video",
      tag: "Concept work",
      youtubeId: "X1Hk3eXbRvA",
      mockup: {},
      overlay: {
        title: "Real estate tips videos",
        description:
          "Short, practical tips that help buyers and sellers and show that you know your market.",
        deliverables: [
          "Topic research and scripts",
          "Short-form video editing",
          "Captions and on-screen text",
        ],
      },
    },
    {
      id: "entrepreneur-brand",
      type: "video",
      tag: "Concept work",
      youtubeId: "sLpsYOX4H_s",
      mockup: {},
      overlay: {
        title: "Brand promotion videos",
        description:
          "Short, polished edits that show what your brand does and why it matters.",
        deliverables: [
          "Promotional video editing",
          "Motion graphics and captions",
          "Sound design and color",
        ],
      },
    },
        {
      id: "legal-brand",
      type: "video",
      tag: "Concept work",
      youtubeId: "jVSJYVsmYV4",
      mockup: {},
      overlay: {
        title: "Videos for lawyers",
        description:
          "Plain-language explainers that make legal topics easier to understand.",
        deliverables: [
          "Topic research and scripts",
          "Short-form video editing",
          "Captions and on-screen text",
        ],
      },
    },
  ] as WorkItem[],
};