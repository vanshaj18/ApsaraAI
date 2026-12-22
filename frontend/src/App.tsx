import React from 'react';
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';
import './styles/globals.css';
import Header from './components/Header';
import CTA from './pages/sections/CTA';
import Features from './pages/sections/Features';
import Footer from './pages/layout/Footer';
import Hero from './pages/sections/Hero';
import Integrations from './pages/sections/Integrations';
import Testimonials from './pages/sections/Testimonials';
import ArchitecturePage from './pages/ArchitecturePage';
import ContentPage from './pages/ContentPage';
import DeveloperPage from './pages/DeveloperPage';
import GetStartedPage from './pages/GetStartedPage';
import AboutPage from './pages/AboutPage';
import IntegrationsPage from './pages/IntegrationsPage';
import ProductPage from './pages/ProductPage';

// Placeholder for footer pages that do not have dedicated content yet.
const SlugPage: React.FC = () => {
  const { slug = '' } = useParams();
  const title = slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return <ContentPage eyebrow="Aika" title={title} description="This page is coming soon." />;
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-brand-background text-ink">
        <Header />
        <Routes>
          <Route
            path="/"
            element={
              <main>
                <Hero />
                <Features />
                <Integrations />
                <Testimonials />
                <CTA />
              </main>
            }
          />
          <Route path="/architecture" element={<ArchitecturePage />} />
          <Route path="/developer" element={<DeveloperPage />} />
          <Route path="/get-started" element={<GetStartedPage />} />
          <Route path="/products/:slug" element={<ProductPage />} />
          <Route path="/platform/core" element={<ContentPage eyebrow="Platform" title="Aika Core" description="Unified data and business context." />} />
          <Route path="/platform/connect" element={<ContentPage eyebrow="Platform" title="Connect" description="Integrations, APIs and data sources." />} />
          <Route path="/platform/intelligence" element={<ContentPage eyebrow="Platform" title="Intelligence" description="Cross-system insights and analysis." />} />
          <Route path="/platform/orchestration" element={<ContentPage eyebrow="Platform" title="Orchestration" description="Turn insights into coordinated action." />} />
          <Route path="/solutions/growing-businesses" element={<ContentPage eyebrow="Solutions" title="For growing businesses" description="Unify your expanding data ecosystem." />} />
          <Route path="/solutions/marketing-teams" element={<ContentPage eyebrow="Solutions" title="For marketing teams" description="Connect channels and campaign outcomes." />} />
          <Route path="/solutions/revenue-teams" element={<ContentPage eyebrow="Solutions" title="For revenue teams" description="Understand the complete pipeline." />} />
          <Route path="/solutions/ai-first-companies" element={<ContentPage eyebrow="Solutions" title="For AI-first companies" description="Connect agents and business activity." />} />
          <Route path="/documentation" element={<ContentPage eyebrow="Resources" title="Documentation" description="Learn how Aika works." />} />
          <Route path="/insights" element={<ContentPage eyebrow="Resources" title="Insights" description="Ideas and perspectives." />} />
          <Route path="/integrations" element={<IntegrationsPage />} />
          <Route path="/p/:slug" element={<SlugPage />} />
          <Route path="/login" element={<ContentPage eyebrow="Account" title="Login" description="Sign in to your Aika workspace. Authentication is handled by your identity provider." />} />
          <Route path="/agents" element={<ContentPage eyebrow="Product" title="Agents" description="Assign AI agents a defined responsibility inside a workspace." />} />
          <Route path="/changelog" element={<ContentPage eyebrow="Product" title="Changelog" description="Product updates, quality improvements, and newly released workflows." />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<ContentPage eyebrow="Company" title="Blog" description="Notes on operating marketing and business workflows with AI and human review." />} />
          <Route path="/careers" element={<ContentPage eyebrow="Company" title="Careers" description="Help build the operating system for companies that run on connected tools." />} />
          <Route path="/contact" element={<ContentPage eyebrow="Company" title="Contact" description="Tell us about your company and we will help you choose a starting workflow." />} />
          <Route path="/privacy-policy" element={<ContentPage eyebrow="Legal" title="Privacy Policy" description="How Aika collects, processes, and protects data." />} />
          <Route path="/terms-of-service" element={<ContentPage eyebrow="Legal" title="Terms of Service" description="The terms that govern use of Aika." />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
