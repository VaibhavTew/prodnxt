/** Team profiles supplied for the About page. Logos describe previous experience. */
export const supportingTeam = [
  {
    name: "Aanchal",
    role: "Product Analyst",
    focus: "Product insights & analytics",
    image: "/team/aanchal.webp",
    companies: [
      { name: "HDFC Bank", logo: "/logos/companies/hdfc.webp" },
      { name: "Citi", logo: "/logos/companies/citi.svg" },
    ],
  },
  {
    name: "Anushka",
    role: "Forward Deployed Engineer",
    focus: "Applied engineering & delivery",
    image: "/team/anushka.webp",
    companies: [
      { name: "Sapiens", logo: "/logos/companies/sapiens.webp" },
      { name: "BlackRock", logo: "/logos/companies/blackrock.svg" },
    ],
  },
  {
    name: "Rachit",
    role: "AI Scientist",
    focus: "AI research & applied modelling",
    image: "/team/rachit.webp",
    companies: [
      { name: "Genpact", logo: "/logos/companies/genpact.png" },
      { name: "American Express", logo: "/logos/companies/american-express.svg" },
    ],
  },
  {
    name: "Saksham",
    role: "Product Marketing Analyst",
    focus: "Market insights & product positioning",
    image: "/team/saksham.webp",
    companies: [
      { name: "Crisil", logo: "/logos/companies/crisil.png" },
      { name: "EKA Software Solutions", logo: "/logos/companies/eka.png" },
      { name: "JAGGAER", logo: "/logos/companies/jaggaer.png" },
    ],
  },
  {
    name: "Prakhar",
    role: "Data Engineer",
    focus: "Data pipelines & engineering",
    image: "/team/prakhar.webp",
    companies: [
      { name: "Tredence", logo: "/logos/companies/tredence.svg" },
      { name: "dunnhumby", logo: "/logos/companies/dunnhumby.svg" },
    ],
  },
] as const;

export type SupportingTeamMember = (typeof supportingTeam)[number];
