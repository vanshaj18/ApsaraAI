export type NavItem = {
  label: string;
  description?: string;
  to: string;
  icon: "core" | "connect" | "intelligence" | "orchestration" | "marketing" | "gtm" | "customer" | "agents" | "market" | "business" | "growing" | "marketing-team" | "revenue" | "ai-company" | "documentation" | "integrations" | "insights" | "about" | "blog" | "webinars" | "stories" | "updates" | "developers" | "help" | "founders" | "operations" | "finance" | "technology" | "software" | "services" | "financial-services" | "retail" | "healthcare" | "manufacturing";
};

export type NavSection = {
  label: string;
  items: NavItem[];
};

export type NavGroup = {
  id: "platform" | "products" | "solutions" | "resources";
  label: string;
  items: NavItem[];
  sections?: NavSection[];
};

export const solutionSections: NavSection[] = [
  {
    label: "By Role",
    items: [
      { label: "Founders & Leadership", description: "See the bigger picture and make informed decisions.", to: "/solutions/founders-leadership", icon: "founders" },
      { label: "Operations Teams", description: "Connect processes, systems and everyday operations.", to: "/solutions/operations-teams", icon: "operations" },
      { label: "Finance Teams", description: "Unify financial information and improve visibility.", to: "/solutions/finance-teams", icon: "finance" },
      { label: "Marketing Teams", description: "Understand performance across channels and campaigns.", to: "/solutions/marketing-teams", icon: "marketing-team" },
      { label: "Sales & Revenue Teams", description: "Connect pipeline, customer activity and revenue insights.", to: "/solutions/revenue-teams", icon: "revenue" },
      { label: "IT & Technology Teams", description: "Manage integrations, data access and automation.", to: "/solutions/it-technology-teams", icon: "technology" },
    ],
  },
  {
    label: "By Industry",
    items: [
      { label: "Software & Technology", description: "Connect products, teams, data and technical workflows.", to: "/solutions/software-technology", icon: "software" },
      { label: "Professional Services", description: "Coordinate clients, projects, resources and delivery.", to: "/solutions/professional-services", icon: "services" },
      { label: "Financial Services", description: "Bring financial systems, information and processes together.", to: "/solutions/financial-services", icon: "financial-services" },
      { label: "Retail & Ecommerce", description: "Connect sales, customers, inventory and commerce data.", to: "/solutions/retail-ecommerce", icon: "retail" },
      { label: "Healthcare & Life Sciences", description: "Coordinate information, services and operational workflows.", to: "/solutions/healthcare-life-sciences", icon: "healthcare" },
      { label: "Manufacturing & Logistics", description: "Connect supply chains, operations and performance data.", to: "/solutions/manufacturing-logistics", icon: "manufacturing" },
    ],
  },
];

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
    items: solutionSections.flatMap((section) => section.items),
    sections: solutionSections,
  },
  {
    id: "resources",
    label: "Resources",
    items: [
      { label: "Blogs & Guides", description: "Perspectives and practical guides for connected businesses.", to: "/blog", icon: "blog" },
      { label: "Product Updates", description: "Explore new capabilities, features and improvements.", to: "/changelog", icon: "updates" },
      { label: "Developer Resources", description: "API references, integration documentation and build guides.", to: "/developer", icon: "developers" },
      { label: "Help Centre", description: "Answers, setup instructions and product support.", to: "/p/help-center", icon: "help" },
    ],
  },
];

export const groupIsActive = (group: NavGroup, pathname: string) =>
  (group.id === "solutions" && (pathname === "/solutions" || pathname.startsWith("/solutions/"))) ||
  (group.id === "resources" && (pathname === "/integrations" || pathname.startsWith("/integrations/"))) ||
  group.items.some((item) => pathname === item.to || pathname.startsWith(`${item.to}/`));
