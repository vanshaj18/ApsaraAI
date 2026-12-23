import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Building2,
  ChevronDown,
  ChevronRight,
  Compass,
  Layers,
  Lightbulb,
  Megaphone,
  Plug,
  Radar,
  TrendingUp,
  Users,
  Workflow,
  BarChart3,
  Cable,
  Briefcase,
  Code2,
  Factory,
  HeartPulse,
  Landmark,
  ListChecks,
  Monitor,
  ShoppingBag,
  Wallet,
  FileText,
  Podcast,
  Heart,
  CircleHelp,
} from 'lucide-react';
import { groupIsActive, navGroups, type NavGroup, type NavItem } from '../data/navigation';
import { integrations } from '../data/integrations';
import BrandLogo from './BrandLogo';

const featuredIntegrations = ["Google Workspace", "Microsoft 365", "Slack", "Notion", "OpenAI Agents", "Salesforce"]
  .map((name) => integrations.find((item) => item.name === name))
  .filter((item): item is (typeof integrations)[number] => Boolean(item));

const icons: Record<NavItem['icon'], React.ReactNode> = {
  core: <Layers size={16} aria-hidden="true" />,
  connect: <Cable size={16} aria-hidden="true" />,
  intelligence: <Compass size={16} aria-hidden="true" />,
  orchestration: <Workflow size={16} aria-hidden="true" />,
  marketing: <Megaphone size={16} aria-hidden="true" />,
  gtm: <TrendingUp size={16} aria-hidden="true" />,
  customer: <Users size={16} aria-hidden="true" />,
  agents: <Bot size={16} aria-hidden="true" />,
  market: <Radar size={16} aria-hidden="true" />,
  business: <BarChart3 size={16} aria-hidden="true" />,
  growing: <Building2 size={16} aria-hidden="true" />,
  'marketing-team': <Megaphone size={16} aria-hidden="true" />,
  revenue: <TrendingUp size={16} aria-hidden="true" />,
  'ai-company': <Bot size={16} aria-hidden="true" />,
  documentation: <BookOpen size={16} aria-hidden="true" />,
  integrations: <Plug size={16} aria-hidden="true" />,
  insights: <Lightbulb size={16} aria-hidden="true" />,
  about: <Building2 size={16} aria-hidden="true" />,
  founders: <Users size={18} aria-hidden="true" />,
  operations: <ListChecks size={18} aria-hidden="true" />,
  finance: <Wallet size={18} aria-hidden="true" />,
  technology: <Code2 size={18} aria-hidden="true" />,
  software: <Monitor size={18} aria-hidden="true" />,
  services: <Briefcase size={18} aria-hidden="true" />,
  'financial-services': <Landmark size={18} aria-hidden="true" />,
  retail: <ShoppingBag size={18} aria-hidden="true" />,
  healthcare: <HeartPulse size={18} aria-hidden="true" />,
  manufacturing: <Factory size={18} aria-hidden="true" />,
  blog: <FileText size={20} aria-hidden="true" />,
  webinars: <Podcast size={20} aria-hidden="true" />,
  stories: <Heart size={20} aria-hidden="true" />,
  updates: <Megaphone size={20} aria-hidden="true" />,
  developers: <Code2 size={20} aria-hidden="true" />,
  help: <CircleHelp size={20} aria-hidden="true" />,
};

const ResourcesMenu: React.FC<{
  group: NavGroup;
  onNavigate?: () => void;
  mega?: boolean;
}> = ({ group, onNavigate, mega = false }) => (
  <div className={mega ? 'nav-mega-panel nav-resources-menu' : 'nav-resources-menu nav-resources-mobile'}>
    <div className="nav-resources-layout">
      <div className="nav-resources-grid">
        {group.items.map((item) => (
          <Link key={item.to} to={item.to} className="nav-resources-item" onClick={onNavigate}>
            <span className="nav-resources-icon">{icons[item.icon]}</span>
            <span>
              <strong>{item.label}</strong>
              {item.description && <small>{item.description}</small>}
            </span>
          </Link>
        ))}
      </div>
      <aside className="nav-resources-integrations" aria-label="Integrations">
        <div className="nav-resources-int-head">
          <strong>Integrations</strong>
          <Link to="/integrations" className="nav-resources-int-link" onClick={onNavigate}>
            Explore all
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <p className="nav-resources-int-copy">
          Connect the applications, data sources and AI tools your business already uses.
        </p>
        <div className="nav-resources-logos">
          {featuredIntegrations.map((item) => (
            <Link
              key={item.name}
              to="/integrations"
              className="nav-resources-logo"
              aria-label={item.name === 'OpenAI Agents' ? 'OpenAI' : item.name}
              title={item.name === 'OpenAI Agents' ? 'OpenAI' : item.name}
              onClick={onNavigate}
            >
              <BrandLogo name={item.name} domain={item.domain} />
            </Link>
          ))}
        </div>
        <div className="nav-resources-int-bottom">
          <span className="nav-resources-status" aria-hidden="true" />
          Applications · APIs · AI · Custom tools
        </div>
      </aside>
    </div>
  </div>
);

const SolutionsMenu: React.FC<{
  group: NavGroup;
  onNavigate?: () => void;
  mega?: boolean;
}> = ({ group, onNavigate, mega = false }) => (
  <div className={mega ? 'nav-mega-panel nav-solutions-menu' : 'nav-solutions-menu nav-solutions-mobile'}>
    <div className="nav-solutions-inner">
      {(group.sections ?? []).map((section) => (
        <section key={section.label} className="nav-solutions-section" aria-label={section.label}>
          <div className="nav-solutions-heading">{section.label}</div>
          <div className="nav-solutions-grid">
            {section.items.map((item) => (
              <Link key={item.to} to={item.to} className="nav-solutions-item" onClick={onNavigate}>
                <span className="nav-solutions-icon">{icons[item.icon]}</span>
                <span className="nav-solutions-copy">
                  <strong>{item.label}</strong>
                  {item.description && <small>{item.description}</small>}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <div className="nav-solutions-bottom">
        <p>One connected platform. Adaptable across industries and teams.</p>
        <Link to="/solutions" className="nav-solutions-cta" onClick={onNavigate}>
          Explore all solutions
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  </div>
);

const NavMenu: React.FC<{
  group: NavGroup;
  onNavigate?: () => void;
  mega?: boolean;
}> = ({ group, onNavigate, mega = false }) => {
  if (group.sections) {
    return <SolutionsMenu group={group} onNavigate={onNavigate} mega={mega} />;
  }
  if (group.id === 'resources') {
    return <ResourcesMenu group={group} onNavigate={onNavigate} mega={mega} />;
  }
  return (
    <div className={mega ? 'nav-mega-panel' : 'nav-menu'}>
      <div
        className={mega ? `nav-mega-grid ${group.items.length > 4 ? 'nav-mega-grid-3' : 'nav-mega-grid-2'}` : 'nav-menu-list'}
        aria-label={group.label}
      >
        {group.items.map((item) => (
          <Link key={item.to} to={item.to} onClick={onNavigate}>
            {mega && <span className="nav-mega-icon">{icons[item.icon]}</span>}
            <span>
              <strong>
                {item.label}
                {mega && <ChevronRight size={14} aria-hidden="true" />}
              </strong>
              {item.description && <small>{item.description}</small>}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

const Header: React.FC = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<NavGroup['id'] | null>(null);
  const [mobileGroup, setMobileGroup] = useState<NavGroup['id'] | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const openMenu = navGroups.find((group) => group.id === openGroup);

  useEffect(() => {
    setOpenGroup(null);
    setIsMenuOpen(false);
    setMobileGroup(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!openGroup) return;
    const onPointer = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpenGroup(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenGroup(null);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [openGroup]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface">
      <div className="site-banner">
        <p>One connected intelligence layer for your business.</p>
      </div>
      <div ref={navRef} className="relative" onMouseLeave={() => setOpenGroup(null)}>
        <nav className="lp-shell relative flex h-[72px] items-center justify-between">
          <Link to="/" aria-label="Aika Home" className="flex items-center gap-2 text-ink no-underline">
            <span className="flex h-8 w-8 items-center justify-center rounded-control bg-brand-primary text-nav text-ink">
              A
            </span>
            <span className="text-card-title">Aika</span>
          </Link>

          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 min-[1100px]:flex">
            {navGroups.map((group) => {
              const open = openGroup === group.id;
              const active = open || groupIsActive(group, location.pathname);
              return (
                <div key={group.id} className="nav-dropdown" onMouseEnter={() => setOpenGroup(group.id)}>
                  <button
                    type="button"
                    className={`nav-dropdown-trigger text-nav ${active ? 'text-ink underline decoration-brand-primary decoration-2 underline-offset-4' : 'text-ink'}`}
                    aria-expanded={open}
                    aria-haspopup="true"
                    onClick={() => setOpenGroup(group.id)}
                  >
                    {group.label}
                    <ChevronDown size={14} aria-hidden="true" />
                  </button>
                </div>
              );
            })}
            <Link
              to="/pricing"
              className={`nav-dropdown-trigger text-nav no-underline ${location.pathname === '/pricing' ? 'text-ink underline decoration-brand-primary decoration-2 underline-offset-4' : 'text-ink'}`}
              aria-current={location.pathname === '/pricing' ? 'page' : undefined}
              onMouseEnter={() => setOpenGroup(null)}
              onClick={() => setOpenGroup(null)}
            >
              Pricing
            </Link>
          </div>

          <div className="hidden items-center gap-3 min-[1100px]:flex">
            <Link to="/login" className="btn-secondary no-underline">
              Login
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/get-started" className="btn-primary no-underline">
              Get started
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-control text-ink min-[1100px]:hidden"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {openMenu && (
          <div className="nav-mega">
            <NavMenu
              group={openMenu}
              mega
              onNavigate={() => setOpenGroup(null)}
            />
          </div>
        )}
      </div>

      {isMenuOpen && (
        <div className="border-t border-line bg-surface py-4 min-[1100px]:hidden">
          <div className="lp-shell">
            {navGroups.map((group) => {
              const open = mobileGroup === group.id;
              return (
                <div key={group.id}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-3 text-nav text-ink"
                    aria-expanded={open}
                    onClick={() => setMobileGroup(open ? null : group.id)}
                  >
                    {group.label}
                    {open ? <span>Close</span> : <ChevronDown size={14} aria-hidden="true" />}
                  </button>
                  {open && (
                    <NavMenu
                      group={group}
                      onNavigate={() => {
                        setMobileGroup(null);
                        setIsMenuOpen(false);
                      }}
                    />
                  )}
                </div>
              );
            })}
            <Link
              to="/pricing"
              className={`flex w-full items-center py-3 text-nav no-underline ${location.pathname === '/pricing' ? 'text-ink underline decoration-brand-primary decoration-2 underline-offset-4' : 'text-ink'}`}
              aria-current={location.pathname === '/pricing' ? 'page' : undefined}
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </Link>
            <div className="mt-4 flex gap-3">
              <Link to="/login" className="btn-secondary no-underline" onClick={() => setIsMenuOpen(false)}>
                Login
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/get-started" className="btn-primary no-underline" onClick={() => setIsMenuOpen(false)}>
                Get started
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
