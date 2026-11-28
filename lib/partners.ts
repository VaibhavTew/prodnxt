// Offerings on the Partner with us page. Pricing is discussed directly with the team.
export type Audience = "college" | "company";
export type PartnerOffering = {
  id: string;
  title: string;
  description: string;
  points: string[];
};
export type AudienceInfo = {
  label: string;
  title: string;
  description: string;
  offerings: PartnerOffering[];
};

export const AUDIENCES: Record<Audience, AudienceInfo> = {
  college: {
    label: "Colleges",
    title: "Bring AI learning to your campus.",
    description: "Choose a way for students to get hands-on with AI, from their first lab exercise to presenting a project at demo day.",
    offerings: [
      {
        id: "future-ready-skills",
        title: "Build Future-Ready Skills",
        description: "Equip students with in-demand Product Management and AI capabilities that bridge the gap between classroom learning and industry expectations.",
        points: [
          "Hands-on Product Management and AI workshops",
          "Generative AI, AI agents and modern productivity tools",
          "Practical industry use cases and experiential learning",
        ],
      },
      {
        id: "product-development",
        title: "Turn Ideas into Real Products",
        description: "Give students a chance to solve real problems, build working products and present what they make.",
        points: [
          "AI-powered product development bootcamps",
          "Prodathon Buildathon and campus innovation challenges",
          "From problem discovery to working MVPs",
        ],
      },
      {
        id: "placement-readiness",
        title: "Accelerate Career & Placement Readiness",
        description: "Give students a competitive edge in placements through practical skills, industry-relevant projects and stronger professional portfolios.",
        points: [
          "Job-oriented learning and industry exposure",
          "Portfolio-worthy AI and Product Management projects",
          "Real-world case studies and problem-solving skills",
        ],
      },
    ],
  },
  company: {
    label: "Companies & startups",
    title: "Build skills. Strengthen your AI.",
    description: "Two focused services to help your team adopt AI and improve how it works.",
    offerings: [
      {
        id: "ai-training",
        title: "AI training bootcamps",
        description: "Help your team apply AI to everyday work through live, hands-on training.",
        points: ["AI tools & workflows", "Agents, MCP & rapid prototypes", "Projects built around your use cases"],
      },
      {
        id: "ai-auditing",
        title: "AI auditing",
        description: "Review your AI systems and workflows to identify gaps and opportunities for improvement.",
        points: ["Use-case & readiness review", "Quality, reliability & data practices", "Risks & prioritised recommendations"],
      },
    ],
  },
};
