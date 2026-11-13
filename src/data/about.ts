// About page copy. Written in first person, short sentences, no adjective clichés.
// Career paragraphs run in reverse chronological order (most recent first),
// matching the Fall 2026 resume. Working belief in "belief" is Venkat's own
// team finding from the Airbnb project.
export const about = {
  paragraphs: [
    {
      key: "now",
      body: "Right now I'm finishing my MS in Information Systems & AI at UMD's Robert H. Smith School of Business (GPA 3.94, Terrapin Scholar), graduating in December 2026. For my capstone I'm the Evaluation Lead on a five-person team building an automated evaluation and regression-testing framework for enterprise generative AI agents. I design the golden datasets, define the metrics (recall@k, source coverage, hallucination rate, cost), and set up LLM-as-judge scoring so a regression gets flagged the moment an agent's configuration changes. This fall I was also a Teaching Assistant for BUDT 731 and BMGT 301, building rubrics, grading real-world data analyses, and teaching Excel, Tableau, and generative AI tools.",
    },
    {
      key: "summer",
      body: "Last summer I led a five-person team in UMD's Impact Consulting Fellowship through a nine-week market-entry engagement for a climate-tech startup. The most useful thing I built was a cost-and-capacity model comparing two fabricators from 5 to 50 units a year. It showed that switching suppliers buys throughput, not savings, which reframed the client's growth plan around production capacity. I also designed their governed-AI operating model: a three-tier human-in-the-loop workflow and an audit trail aligned with the NIST AI RMF.",
    },
    {
      key: "accordion",
      body: "Before UMD, I spent a year and a half at Accordion India, a private-equity consulting hub, first as a Technical Associate Intern and then as a Data Engineer. I built SSIS pipelines pulling HubSpot, Google Analytics, and UKG data for a US portfolio company, automated reconciliation work with UiPath and Power Automate, and shipped Power BI dashboards for portfolio stakeholders. It taught me faster than anything else that a data product only matters if a decision actually gets made from it. That started at Manipal Institute of Technology, where I did my B.Tech. in Computer Science.",
    },
    {
      key: "belief",
      body: "The thread through all of it is closing the loop between data and decisions. In my Airbnb quality-classification project, our team's finding was that feature engineering moved the needle far more than model choice. I think that generalizes, and it's why evaluation work pulls me in: the interesting problem is usually one layer earlier than where people are looking. Get the pipeline, the features, and the way you measure right, and the model is almost incidental.",
    },
    {
      key: "outside-work",
      body: "Outside work I'm a Barça culer through and through, and I watch football tactically: pressing structures, rest defence, why a shape works for sixty minutes and then breaks. I still play whenever I can. I play poker, which is mostly decision-making under uncertainty with a bankroll attached. And I break down films the same way I watch matches, looking for why a scene works rather than just whether it does.",
    },
  ],
} as const;
