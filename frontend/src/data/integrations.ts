export type IntegrationCategory =
  | "AI & Agents"
  | "Productivity"
  | "Social"
  | "Marketing"
  | "Sales"
  | "Customer"
  | "Analytics"
  | "Finance"
  | "Developer";

export type Integration = {
  name: string;
  category: IntegrationCategory;
  description: string;
  domain: string;
};

export const integrationFilters: { label: string; category: "All" | IntegrationCategory }[] = [
  { label: "All integrations", category: "All" },
  { label: "AI & Agents", category: "AI & Agents" },
  { label: "Productivity", category: "Productivity" },
  { label: "Social & Communities", category: "Social" },
  { label: "Marketing & Advertising", category: "Marketing" },
  { label: "Sales & CRM", category: "Sales" },
  { label: "Customer Experience", category: "Customer" },
  { label: "Data & Analytics", category: "Analytics" },
  { label: "Finance & Commerce", category: "Finance" },
  { label: "Developer & Infrastructure", category: "Developer" },
];

export const integrations: Integration[] = [
  { name: "Google Workspace", category: "Productivity", description: "Docs, Sheets, Drive and Calendar.", domain: "workspace.google.com" },
  { name: "Microsoft 365", category: "Productivity", description: "Excel, Word, OneDrive, Outlook and Teams.", domain: "microsoft.com" },
  { name: "Notion", category: "Productivity", description: "Internal knowledge and documentation.", domain: "notion.so" },
  { name: "Slack", category: "Productivity", description: "Team conversations and collaboration.", domain: "slack.com" },
  { name: "ChatGPT", category: "AI & Agents", description: "AI-assisted work and business context.", domain: "chatgpt.com" },
  { name: "Claude", category: "AI & Agents", description: "AI research, knowledge and workflows.", domain: "claude.ai" },
  { name: "Vapi", category: "AI & Agents", description: "Voice agent activity and call outcomes.", domain: "vapi.ai" },
  { name: "Retell AI", category: "AI & Agents", description: "AI calling conversations and performance.", domain: "retellai.com" },
  { name: "ElevenLabs", category: "AI & Agents", description: "Voice generation and conversational AI.", domain: "elevenlabs.io" },
  { name: "OpenAI Agents", category: "AI & Agents", description: "Agent activity and tool interactions.", domain: "openai.com" },
  { name: "Instagram", category: "Social", description: "Social engagement and audience activity.", domain: "instagram.com" },
  { name: "Facebook", category: "Social", description: "Community, audience and advertising activity.", domain: "facebook.com" },
  { name: "Reddit", category: "Social", description: "Community conversations and market signals.", domain: "reddit.com" },
  { name: "LinkedIn", category: "Social", description: "Professional engagement and company signals.", domain: "linkedin.com" },
  { name: "YouTube", category: "Social", description: "Video engagement and audience activity.", domain: "youtube.com" },
  { name: "Google Ads", category: "Marketing", description: "Advertising spend and campaign performance.", domain: "ads.google.com" },
  { name: "Meta Ads", category: "Marketing", description: "Paid social campaigns and conversions.", domain: "meta.com" },
  { name: "Google Analytics", category: "Analytics", description: "Website behaviour and conversion data.", domain: "analytics.google.com" },
  { name: "Search Console", category: "Analytics", description: "Search visibility and organic performance.", domain: "search.google.com" },
  { name: "HubSpot", category: "Sales", description: "Contacts, companies and pipeline activity.", domain: "hubspot.com" },
  { name: "Salesforce", category: "Sales", description: "Customer relationships and opportunities.", domain: "salesforce.com" },
  { name: "Pipedrive", category: "Sales", description: "Sales activities and deal progression.", domain: "pipedrive.com" },
  { name: "Apollo", category: "Sales", description: "Prospecting and enrichment data.", domain: "apollo.io" },
  { name: "Clay", category: "Sales", description: "Enrichment and GTM workflow information.", domain: "clay.com" },
  { name: "Intercom", category: "Customer", description: "Customer conversations and support activity.", domain: "intercom.com" },
  { name: "Zendesk", category: "Customer", description: "Customer support and service information.", domain: "zendesk.com" },
  { name: "Mixpanel", category: "Analytics", description: "Product events and user behaviour.", domain: "mixpanel.com" },
  { name: "Amplitude", category: "Analytics", description: "Product analytics and customer journeys.", domain: "amplitude.com" },
  { name: "BigQuery", category: "Analytics", description: "Existing data warehouse information.", domain: "cloud.google.com" },
  { name: "Stripe", category: "Finance", description: "Transactions, subscriptions and revenue.", domain: "stripe.com" },
  { name: "PostgreSQL", category: "Developer", description: "Structured data from your databases.", domain: "postgresql.org" },
  { name: "Snowflake", category: "Developer", description: "Enterprise data warehouse information.", domain: "snowflake.com" },
];
