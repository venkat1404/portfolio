import type { SiteMeta } from "./types";

// Source of truth for site metadata, contact info, and default SEO strings.
// Every fact here is verified against the resume PDF.
export const site: SiteMeta = {
  name: "Venkat Gollangi",
  role: "Data Engineer | Analytics | AI Evaluation",
  location: "College Park, MD",
  email: "venkat14@umd.edu",
  phone: "(240) 886-9396",
  linkedinUrl: "https://www.linkedin.com/in/venkat-gollangi/",
  githubUrl: "https://github.com/venkat1404",
  resumeUrl: "/resume.pdf",
  availability:
    "Graduating December 2026. Available for full-time roles starting January 2027.",
  workAuthorization: "Authorized to work in the U.S. under F-1 OPT",
};

// Target role list - used in hero subline keyword optimization and SEO.
export const targetRoles = [
  "Data Engineer",
  "BI Engineer",
  "Business Intelligence Engineer",
  "Analytics Engineer",
  "Data Analyst",
  "Entry-level Data Scientist",
  "AI Evaluation Engineer",
] as const;

// Default SEO metadata. Per-route overrides live in each route's layout/page.
export const seo = {
  titleTemplate: "%s · Venkat Gollangi",
  defaultTitle: "Venkat Gollangi · Data Engineer | Analytics | AI Evaluation",
  defaultDescription:
    "MS Information Systems & AI at UMD Smith (GPA 3.94, Terrapin Scholar). Built production ETL pipelines at Accordion India, now leading evaluation on an AI-agent regression-testing capstone.",
  siteUrl: "https://venkatagollangi.netlify.app",
} as const;
