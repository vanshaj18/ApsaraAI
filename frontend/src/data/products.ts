export type Product = {
  slug: string;
  name: string;
  purpose: string;
  summary: string;
  explore: string;
};

export const products: Product[] = [
  {
    slug: "marketing",
    name: "Aika Marketing",
    purpose: "Marketing Intelligence",
    summary:
      "Unify marketing data across channels, campaigns and customer touchpoints. Analyse performance, measure campaign effectiveness and identify opportunities to optimise marketing investment.",
    explore: "Explore Marketing",
  },
  {
    slug: "gtm",
    name: "Aika GTM",
    purpose: "Sales & Revenue Intelligence",
    summary:
      "Connect pipeline, sales activity and revenue data to gain a comprehensive view of go-to-market performance. Improve pipeline visibility, evaluate sales effectiveness and identify revenue opportunities.",
    explore: "Explore GTM",
  },
  {
    slug: "customer",
    name: "Aika Customer Success",
    purpose: "Customer Intelligence",
    summary:
      "Consolidate customer interactions, engagement data and account information to develop a comprehensive view of the customer lifecycle. Identify customer needs, monitor account health and improve retention and engagement.",
    explore: "Explore Customer",
  },
  {
    slug: "market",
    name: "Aika Market",
    purpose: "Market & Competitive Intelligence",
    summary:
      "Monitor market developments, industry trends and competitive activity alongside internal business data. Identify emerging opportunities, assess competitive positioning and support strategic decision-making.",
    explore: "Explore Market",
  },
  {
    slug: "ai",
    name: "Aika AI",
    purpose: "AI & Agent Intelligence",
    summary:
      "Connect AI applications, voice systems and autonomous agents across business workflows. Monitor performance, analyse interactions and manage agent activity through centralised permissions and oversight.",
    explore: "Explore AI",
  },
  {
    slug: "business",
    name: "Aika Business",
    purpose: "Business Intelligence",
    summary:
      "Consolidate operational, financial and organisational data into a unified view of business performance. Enable cross-functional analysis, executive reporting and informed decision-making.",
    explore: "Explore Business",
  },
  {
    slug: "connect",
    name: "Aika Connect",
    purpose: "Data Integration & Orchestration",
    summary:
      "Integrate applications, data sources and business systems through a unified connectivity layer. Manage data flows, synchronise information and enable controlled interaction across connected platforms and agents.",
    explore: "Explore Connect",
  },
];

export const productPath = (slug: string) => `/products/${slug}`;
