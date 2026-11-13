// Hero copy. Locked after Venkat approval (Phase 2 review).
// Structure per spec §8: eyebrow → H1 → subline → CTA row.
// Ban list is honored (no "passionate," "results-driven," etc.).
export const hero = {
  eyebrow: {
    statusDot: true, // renders a small green dot to signal availability
    text: "Graduating Dec 2026 · Available Jan 2027 for full-time roles · College Park, MD",
  },
  headline: "Data. Clarity. Decisions.",
  subline:
    "Data engineering, analytics, and AI evaluation. I built ETL pipelines and Power BI dashboards at Accordion that sped up reporting 40%, and now lead evaluation on an AI-agent regression-testing framework at UMD.",
  primaryCta: {
    label: "View projects",
    href: "#projects",
  },
  secondaryCta: {
    label: "Download resume",
    href: "/resume.pdf",
    download: true,
  },
} as const;
