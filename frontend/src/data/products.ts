export type Product = {
  slug: string;
  name: string;
  purpose: string;
  summary: string;
};

export const products: Product[] = [
  {
    slug: "marketing",
    name: "Aika Marketing",
    purpose: "Marketing intelligence",
    summary: "Connect brand, campaign, and channel signals so marketing decisions start from shared context.",
  },
  {
    slug: "gtm",
    name: "Aika GTM",
    purpose: "Sales and revenue intelligence",
    summary: "Bring pipeline, revenue, and go-to-market activity into one view for sales teams.",
  },
  {
    slug: "customer",
    name: "Aika Customer",
    purpose: "Customer intelligence",
    summary: "See customer conversations, engagement, and account context in one place.",
  },
  {
    slug: "market",
    name: "Aika Market",
    purpose: "Market and competitive intelligence",
    summary: "Track market movement and competitive signals alongside your own business context.",
  },
  {
    slug: "ai",
    name: "Aika AI",
    purpose: "AI, voice and agent intelligence",
    summary: "Coordinate AI, voice, and agents with the permissions and review your teams set.",
  },
  {
    slug: "business",
    name: "Aika Business",
    purpose: "Company-wide intelligence",
    summary: "Give leaders one company view across knowledge, decisions, and execution.",
  },
  {
    slug: "connect",
    name: "Aika Connect",
    purpose: "Integrations, data orchestration and agent connectivity",
    summary: "Connect applications, orchestrate data, and let agents work through approved integrations.",
  },
];

export const productPath = (slug: string) => `/products/${slug}`;
