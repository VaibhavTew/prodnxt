export type Audience = "college" | "company";
export type PartnerOffering = {
  id: string;
  title: string;
  description: string;
};
export type AudienceInfo = {
  label: string;
  title: string;
  description: string;
  offerings: PartnerOffering[];
};

export const AUDIENCES: Record<Audience, AudienceInfo> = {
  college: {
    label: "Colleges & universities",
    title: "Help students put their skills to work.",
    description: "Complement your curriculum with live Product Management and AI teaching, academic support and preparation for campus placements.",
    offerings: [
      {
        id: "future-ready-skills",
        title: "Product & AI teaching modules",
        description: "Teach product discovery, analytics and applied AI through guided labs that fit your academic calendar.",
      },
      {
        id: "product-development",
        title: "Capstones and buildathons",
        description: "Take student teams from a real problem to a working prototype, with instructor feedback at demo time.",
      },
      {
        id: "placement-readiness",
        title: "Placement preparation",
        description: "Support your placement team with mock interviews, feedback and Product and AI case practice.",
      },
      {
        id: "resume-training",
        title: "Résumé & portfolio training",
        description: "Help students tailor résumés to target roles and show their work through reviewed portfolio projects.",
      },
      {
        id: "doubt-clearing",
        title: "Live doubt-clearing sessions",
        description: "Get help with difficult topics and assignments through live Q&A and guided debugging.",
      },
      {
        id: "ai-news",
        title: "AI news & tool briefings",
        description: "Follow key AI developments and see how new tools apply to coursework and workplace tasks.",
      },
    ],
  },
  company: {
    label: "Organisations",
    title: "Give employees room to practise new skills.",
    description: "Plan training with your learning and development team around the roles, tools and problems employees encounter at work.",
    offerings: [
      {
        id: "ai-training",
        title: "Applied AI training",
        description: "Practise role-specific prompting, workflows and AI prototyping in guided labs based on your team’s work.",
      },
      {
        id: "product-training",
        title: "Product management training",
        description: "Give teams a shared approach to customer research, roadmaps, product metrics and experimentation.",
      },
    ],
  },
};
