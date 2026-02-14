import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/globals.css';
import Header from './components/Header';
import CTA from './pages/sections/CTA';
import Architecture from './pages/sections/Architecture';
import Features from './pages/sections/Features';
import Footer from './pages/layout/Footer';
import Hero from './pages/sections/Hero';
import Integrations from './pages/sections/Integrations';
import SimpleFooter from './pages/layout/SimpleFooter';
import Testimonials from './pages/sections/Testimonials';
import ArchitecturePage from './pages/ArchitecturePage';
import ContentPage from './pages/ContentPage';
import DeveloperPage from './pages/DeveloperPage';
import GetStartedPage from './pages/GetStartedPage';

const App: React.FC = () => {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <main>
                  <Hero />
                  <Features />
                  <Integrations />
                  <Architecture />
                  <Testimonials />
                  <CTA />
                </main>
                <Footer />
              </>
            }
          />
          <Route path="/architecture" element={<ArchitecturePage />} />
          <Route
            path="/developer"
            element={
              <>
                <main>
                  <DeveloperPage />
                </main>
                <SimpleFooter />
              </>
            }
          />
          <Route path="/get-started" element={<GetStartedPage />} />
          <Route
            path="/integrations"
            element={
              <>
                <main className="pt-20">
                  <Integrations />
                </main>
                <SimpleFooter />
              </>
            }
          />
          <Route path="/agents" element={<ContentPage eyebrow="Product" title="Agents" description="Build, deploy, and orchestrate marketing agents across your campaign lifecycle." />} />
          <Route path="/changelog" element={<ContentPage eyebrow="Product" title="Changelog" description="Track product updates, quality improvements, and newly released workflows." />} />
          <Route path="/about" element={<ContentPage eyebrow="Company" title="About" description="We build AI-native tooling that helps marketing teams move faster with less overhead." />} />
          <Route path="/blog" element={<ContentPage eyebrow="Company" title="Blog" description="Insights on AI marketing operations, experimentation, and growth systems." />} />
          <Route path="/careers" element={<ContentPage eyebrow="Company" title="Careers" description="Join us in building the operating system for modern marketing teams." />} />
          <Route path="/contact" element={<ContentPage eyebrow="Company" title="Contact" description="Tell us about your use case and we will help you choose the right plan and workflow." />} />
          <Route path="/privacy-policy" element={<ContentPage eyebrow="Legal" title="Privacy Policy" description="Learn how we collect, process, and protect your data on our platform." />} />
          <Route path="/terms-of-service" element={<ContentPage eyebrow="Legal" title="Terms of Service" description="Review the terms that govern your use of Raycast products and services." />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
