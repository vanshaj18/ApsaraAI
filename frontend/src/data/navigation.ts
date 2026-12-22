export type NavItem = {
  label: string;
  description?: string;
  to: string;
  icon: "core" | "connect" | "intelligence" | "orchestration" | "marketing" | "gtm" | "customer" | "agents" | "market" | "business" | "growing" | "marketing-team" | "revenue" | "ai-company" | "documentation" | "integrations" | "insights" | "about";
};

export type NavGroup = {
  id: "platform" | "products" | "solutions" | "resources";
  label: string;
  items: NavItem[];
};

export const navGroups: NavGroup[] = [
  {
    id: "platform",
    label: "Platform",
    items: [
      { label: "Aika Core", description: "Unified data and business context", to: "/platform/core", icon: "core" },
      { label: "Connect", description: "Integrations, APIs and data sources", to: "/platform/connect", icon: "connect" },
      { label: "Intelligence", description: "Cross-system insights and analysis", to: "/platform/intelligence", icon: "intelligence" },
      { label: "Orchestration", description: "Turn insights into coordinated action", to: "/platform/orchestration", icon: "orchestration" },
    ],
  },
  {
    id: "products",
    label: "Products",
    items: [
      { label: "Marketing Intelligence", description: "Understand marketing performance", to: "/products/marketing", icon: "marketing" },
      { label: "GTM Intelligence", description: "Connect pipeline and revenue", to: "/products/gtm", icon: "gtm" },
      { label: "Customer Intelligence", description: "Understand customer behaviour", to: "/products/customer", icon: "customer" },
      { label: "AI & Agent Intelligence", description: "Analyse AI and voice agent activity", to: "/products/ai", icon: "agents" },
      { label: "Market Intelligence", description: "Discover market signals", to: "/products/market", icon: "market" },
      { label: "Business Intelligence", description: "See company-wide performance", to: "/products/business", icon: "business" },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    items: [
      { label: "For growing businesses", description: "Unify your expanding data ecosystem", to: "/solutions/growing-businesses", icon: "growing" },
      { label: "For marketing teams", description: "Connect channels and campaign outcomes", to: "/solutions/marketing-teams", icon: "marketing-team" },
      { label: "For revenue teams", description: "Understand the complete pipeline", to: "/solutions/revenue-teams", icon: "revenue" },
      { label: "For AI-first companies", description: "Connect agents and business activity", to: "/solutions/ai-first-companies", icon: "ai-company" },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    items: [
      { label: "Documentation", description: "Learn how Aika works", to: "/documentation", icon: "documentation" },
      { label: "Integrations", description: "Explore connected platforms", to: "/integrations", icon: "integrations" },
      { label: "Insights", description: "Ideas and perspectives", to: "/insights", icon: "insights" },
      { label: "About Aika", description: "Our vision and approach", to: "/about", icon: "about" },
    ],
  },
];

export const groupIsActive = (group: NavGroup, pathname: string) =>
  group.items.some((item) => pathname === item.to || pathname.startsWith(`${item.to}/`));
