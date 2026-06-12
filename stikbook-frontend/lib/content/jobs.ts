export type Job = {
  id: string;
  title: string;
  team: string;
  location: string;
  type: "Full-time" | "Internship";
  compRange: string;
  applyHref: string;
  summary: string;
};

export const JOBS: Job[] = [
  {
    id: "fullstack-engineer",
    title: "Full Stack Engineer (React + Node)",
    team: "Engineering",
    location: "Hyderabad or Remote",
    type: "Full-time",
    compRange: "Competitive",
    applyHref: "mailto:info@stikbook.com?subject=Application: Full Stack Engineer",
    summary:
      "Work across the stack on the product: feed, profiles, deals, safety tooling. React on the web, Node on the backend.",
  },
  {
    id: "ai-engineer",
    title: "AI Engineer (Moderation + Recommendations)",
    team: "Engineering",
    location: "Hyderabad or Remote",
    type: "Full-time",
    compRange: "Competitive",
    applyHref: "mailto:info@stikbook.com?subject=Application: AI Engineer",
    summary:
      "Build and run the systems that keep Stikbook safe and personal — content moderation, recommendations, and ranking.",
  },
  {
    id: "mobile-engineer",
    title: "Mobile Engineer (React Native)",
    team: "Engineering",
    location: "Hyderabad or Remote",
    type: "Full-time",
    compRange: "Competitive",
    applyHref: "mailto:info@stikbook.com?subject=Application: Mobile Engineer",
    summary:
      "Ship the iOS and Android app. We use React Native + TypeScript end-to-end.",
  },
  {
    id: "ui-ux-designer",
    title: "Product Designer",
    team: "Design",
    location: "Hyderabad or Remote",
    type: "Full-time",
    compRange: "Competitive",
    applyHref: "mailto:info@stikbook.com?subject=Application: Product Designer",
    summary:
      "Own end-to-end design for one or two product surfaces. Mobile-first, creator-first.",
  },
  {
    id: "growth-marketer",
    title: "Growth Marketer",
    team: "Marketing",
    location: "Toronto or Remote",
    type: "Full-time",
    compRange: "Competitive",
    applyHref: "mailto:info@stikbook.com?subject=Application: Growth Marketer",
    summary:
      "Run city launches, creator partnerships, and the loop that brings new users back every day.",
  },
];
