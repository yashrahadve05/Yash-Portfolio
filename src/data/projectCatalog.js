import { portfolioData } from "./portfolio";
const details = {
  1: {
    name: "ResumeCraft AI",
    summary:
      "An AI-assisted resume builder that helps people create, edit and download professional, ATS-friendly resumes.",
    categoryIds: ["fullstack", "generativeai"],
    points: [
      "Guided editing and professional resume templates",
      "AI suggestions powered by Gemini and LangChain",
      "Account management with Clerk and MongoDB",
    ],
  },
  2: {
    name: "CodeMastery",
    summary:
      "An AI-powered coding practice platform with challenges, personalized hints and progress tracking.",
    categoryIds: ["fullstack", "generativeai"],
    points: [
      "AI-powered feedback and hints",
      "Role-based access and custom authentication",
      "PostgreSQL-backed learning progress",
    ],
  },
  3: {
    name: "Stocks Insights",
    summary:
      "A responsive market dashboard with real-time stock prices, historical trends and interactive charts.",
    categoryIds: ["fullstack"],
  },
  4: { name: "CryptoTracker", categoryIds: ["fullstack"] },
  5: {
    name: "BrainBox",
    summary: "Project details are being prepared.",
    categoryIds: ["experiments"],
    needsReview: true,
  },
  6: {
    name: "AI Career & Education Advisor",
    categoryIds: ["fullstack", "generativeai", "experiments"],
  },
};
export const validResource = (value) =>
  typeof value === "string" && /^https?:\/\//.test(value);
export const projectCatalog = portfolioData.projects.map((project) => {
  const extra = details[project.id] || {};
  return {
    ...project,
    ...extra,
    summary: extra.summary || project.description,
    resources: extra.needsReview
      ? []
      : [
          ["Visit website", project.link],
          ["Repository", project.github],
          ["Watch demo", project.video],
          ["Read article", project.article],
        ].filter(([, url]) => validResource(url)),
  };
});
export const featuredProjects = [1, 2].map((id) =>
  projectCatalog.find((p) => p.id === id),
);
