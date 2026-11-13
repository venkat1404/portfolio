import type { ExperienceEntry } from "./types";

// Ordered newest-first. Every bullet is outcome-led (result first, mechanism second).
// Copy is adapted from the resume - same facts, tightened for scannability.
export const experience: ExperienceEntry[] = [
  {
    company: "University of Maryland · Robert H. Smith School of Business",
    location: "College Park, MD",
    roles: [
      {
        title: "Teaching Assistant",
        startDate: "2026-08",
        endDate: "2026-10",
        bullets: [
          "Built rubrics and graded real-world data analyses for graduate and undergraduate students in Data Models & Decisions (BUDT 731) and Information Systems, AI & Digital Transformation (BMGT 301).",
          "Taught Excel, Tableau, and generative AI tools (Gemini, NotebookLM) in hands-on sessions.",
        ],
        tech: ["Excel", "Tableau", "Gemini", "NotebookLM"],
      },
    ],
  },
  {
    company: "Impact Consulting Fellowship",
    subtitle: "UMD Center for Social Value Creation",
    location: "College Park, MD",
    roles: [
      {
        title: "Team Lead",
        startDate: "2026-06",
        endDate: "2026-08",
        bullets: [
          "Led a 5-person cross-functional team through a 9-week commercialization and market-entry engagement for a climate-tech startup, delivering the final strategy report and presentation to the client's leadership.",
          "Showed that switching fabricators raises throughput rather than cutting cost by building a cost-and-capacity scaling model from 5 to 50 units a year, capping annual gross margin at $157K to $235K under current production.",
          "Designed a governed-AI operating model: a 3-tier human-in-the-loop workflow, an audit-trail framework aligned with the NIST AI RMF, and a scored opportunity-sourcing spec that treats production capacity as a hard constraint.",
        ],
        tech: ["Excel", "Financial modeling", "NIST AI RMF"],
      },
    ],
  },
  {
    company: "Accordion India",
    location: "Hyderabad, India",
    subtitle: "Global Private Equity Consulting & Analytics Hub",
    roles: [
      {
        title: "Data Engineer",
        startDate: "2024-06",
        endDate: "2025-06",
        bullets: [
          "Accelerated downstream reporting 40% by building SSIS ETL pipelines that ingest HubSpot, Google Analytics, and UKG data for a US private-equity portfolio company.",
          "Saved 20+ hours of manual work a month by automating recurring data-extraction and reconciliation workflows with UiPath and Power Automate.",
          "Cut new-pipeline build time 35% by standardizing ingestion processes.",
          "Contributed to a 20% increase in client NPS with Power BI dashboards tracking KPIs for portfolio-company stakeholders.",
        ],
        tech: ["SSIS", "SQL", "Power BI", "UiPath", "Power Automate", "SSMS"],
      },
      {
        title: "Technical Associate Intern",
        startDate: "2024-01",
        endDate: "2024-06",
        bullets: [
          "Cut execution time 25% by optimizing SQL queries in critical reporting pipelines.",
          "Raised pipeline success rate 30% by monitoring ETL job failures and fixing recurring schema-mismatch and timeout issues.",
        ],
        tech: ["SQL", "SSIS", "SSMS"],
      },
    ],
  },
  {
    company: "Get9nine Soft Private Ltd",
    roles: [
      {
        title: "Data Analyst Intern",
        startDate: "2023-06",
        endDate: "2023-08",
        bullets: [
          "Achieved 88% accuracy on a multiclass sensor classification system for automated food-quality inspection using Scikit-learn (KNN, SVM, Random Forest) on IoT sensor data from a Bosch BME688.",
          "Collaborated with a three-member team on sensor calibration, feature extraction, and classification-pipeline development.",
        ],
        tech: ["Python", "Scikit-learn", "IoT"],
      },
    ],
  },
  {
    // NOTE: Resume categorizes Chords & Co. under "Leadership and Volunteer Experience."
    // I've placed it in Experience per v1 pattern - the A/B testing + analytics work is
    // legitimately data-relevant. Flagged in CONTENT_GAPS.md §7 for approval.
    company: "Chords & Co.",
    roles: [
      {
        title: "Content Analytics Lead",
        startDate: "2022-07",
        endDate: "2023-05",
        bullets: [
          "Grew the account 40% in three months by running A/B tests on content formats and posting schedules, using Instagram Insights to isolate the variables that drove follower growth.",
          "Pushed average post reach up 60% and engagement rate 25% by building a weekly performance-tracking cadence across reach, engagement, and impressions.",
        ],
        tech: ["Instagram Insights", "A/B testing", "Analytics"],
      },
    ],
    volunteer: true,
  },
];
