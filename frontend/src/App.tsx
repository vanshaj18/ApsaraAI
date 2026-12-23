import React from 'react';
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';
import './styles/globals.css';
import { AuthProvider } from './auth/AuthProvider';
import RequireAuth from './auth/RequireAuth';
import Header from './components/Header';
import ScrollToTop from './components/ScrollToTop';
import CTA from './pages/sections/CTA';
import Features from './pages/sections/Features';
import Footer from './pages/layout/Footer';
import Hero from './pages/sections/Hero';
import Testimonials from './pages/sections/Testimonials';
import ArchitecturePage from './pages/ArchitecturePage';
import ContentPage from './pages/ContentPage';
import DeveloperPage from './pages/DeveloperPage';
import GetStartedPage from './pages/GetStartedPage';
import AboutPage from './pages/AboutPage';
import OrchestrationPage from './pages/OrchestrationPage';
import IntelligencePage from './pages/IntelligencePage';
import IntegrationsPage from './pages/IntegrationsPage';
import ProductPage from './pages/ProductPage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import AppHomePage from './pages/AppHomePage';
import { placeholderPages } from './data/placeholders';
import { solutionSections } from './data/navigation';
import SolutionsPage from './pages/SolutionsPage';

const SlugPage: React.FC = () => {
  const { slug = '' } = useParams();
  const page = placeholderPages[slug];
  if (!page) return <NotFoundPage />;
  return <ContentPage eyebrow={page.eyebrow} title={page.title} description={page.description} />;
};

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <div className="min-h-screen bg-brand-background text-ink">
          <Header />
          <Routes>
            <Route
              path="/"
              element={
                <main>
                  <Hero />
                  <Features />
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
            <Route path="/platform/intelligence" element={<IntelligencePage />} />
            <Route path="/platform/orchestration" element={<OrchestrationPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/solutions/growing-businesses" element={<ContentPage eyebrow="Solutions" title="For growing businesses" description="Unify your expanding data ecosystem." />} />
            <Route path="/solutions/ai-first-companies" element={<ContentPage eyebrow="Solutions" title="For AI-first companies" description="Connect agents and business activity." />} />
            {solutionSections.flatMap((section) => section.items).map((item) => (
              <Route
                key={item.to}
                path={item.to}
                element={<ContentPage eyebrow="Solutions" title={item.label} description={item.description ?? ""} />}
              />
            ))}
            <Route path="/documentation" element={<ContentPage eyebrow="Resources" title="Documentation" description="Learn how Aika works." />} />
            <Route path="/insights" element={<ContentPage eyebrow="Resources" title="Insights" description="Ideas and perspectives." />} />
            <Route path="/integrations" element={<IntegrationsPage />} />
            <Route path="/resources/webinars" element={<ContentPage eyebrow="Resources" title="Podcasts & Webinars" description="Conversations on intelligence, automation and AI." />} />
            <Route path="/resources/customer-stories" element={<ContentPage eyebrow="Resources" title="Customer Stories" description="See how organisations connect systems and improve operations." />} />
            <Route path="/p/:slug" element={<SlugPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/agents" element={<ContentPage eyebrow="Product" title="Agents" description="Assign AI agents a defined responsibility inside a workspace." />} />
            <Route path="/changelog" element={<ContentPage eyebrow="Product" title="Changelog" description="Product updates, quality improvements, and newly released workflows." />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/pricing" element={<ContentPage eyebrow="Pricing" title="Pricing" description="Plans for connecting your systems, data and workflows in one intelligence layer." />} />
            <Route path="/blog" element={<ContentPage eyebrow="Company" title="Blog" description="Notes on operating marketing and business workflows with AI and human review." />} />
            <Route path="/careers" element={<ContentPage eyebrow="Company" title="Careers" description="Help build the operating system for companies that run on connected tools." />} />
            <Route path="/contact" element={<ContentPage eyebrow="Company" title="Contact" description="Tell us about your company and we will help you choose a starting workflow." />} />
            <Route path="/privacy-policy" element={<ContentPage eyebrow="Legal" title="Privacy Policy" description="How Aika collects, processes, and protects data." />} />
            <Route path="/terms-of-service" element={<ContentPage eyebrow="Legal" title="Terms of Service" description="The terms that govern use of Aika." />} />
            <Route element={<RequireAuth />}>
              <Route path="/app" element={<AppHomePage />} />
              <Route path="/app/*" element={<AppHomePage />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
};

export default App;
