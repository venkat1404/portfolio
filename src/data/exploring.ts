import type { ExploringEntry } from "./types";

// "Currently Exploring" section (spec §5.3): 3–4 refined cards demonstrating
// curiosity, momentum, and growth. Each `why` connects the learning to the
// target Data Engineer / Analytics / AI Evaluation roles.
export const exploring: ExploringEntry[] = [
  {
    title: "AWS Certified Data Engineer, Associate",
    status: "Studying toward",
    why: "The gap between SSIS-on-Azure work at Accordion and modern cloud-native pipelines (Glue, Kinesis, Redshift) is the biggest single gap I want to close.",
    iconKey: "cloud",
  },
  {
    title: "Evaluating and regression-testing AI agents",
    status: "Building · capstone",
    why: "Building agents is the easy part. Knowing whether a prompt or config change made one worse is the hard part. Golden datasets, LLM-as-judge scoring, and retrieval metrics are how a team ships agents without regressions.",
    iconKey: "sparkles",
  },
  {
    title: "Modern gradient boosting for tabular data",
    status: "Studying",
    why: "The Airbnb project confirmed LightGBM beats deep-learning tabular baselines when features are engineered well. Going deeper into monotonic constraints, quantile regression, and probability calibration for decision-support use cases.",
    iconKey: "line-chart",
  },
];
