import React from "react";
import { Link } from "react-router-dom";

const layers = [
  { title: "Data sources", body: "Connected inputs from CRM, commerce, analytics, and work tools." },
  { title: "Unified data", body: "Normalized records with source, freshness, and workspace boundaries." },
  { title: "Company Brain", body: "Shared brand, policy, and operating knowledge for the company." },
  { title: "Workspace Brain", body: "Knowledge and context that belong to one workspace." },
  { title: "Agents and workflows", body: "Bounded AI work, coordinated steps, and human approval." },
];

const ArchitecturePage: React.FC = () => {
  return (
    <main className="section-padding">
      <div className="container-max">
        <p className="eyebrow mb-4">Architecture</p>
        <h1 className="text-page mb-5">Marketing infrastructure, built in layers.</h1>
        <p className="mb-10 max-w-2xl text-body text-brand-neutral">
          Aika connects company data, keeps context in the Brain, and runs approved workflows.
        </p>
        <div className="mb-14 flex flex-wrap gap-3">
          <Link to="/get-started" className="btn-primary no-underline">Schedule a demo</Link>
          <Link to="/developer" className="btn-secondary no-underline">Developer overview</Link>
        </div>

        <ol className="space-y-5">
          {layers.map((layer, index) => (
            <li key={layer.title} className="card">
              <p className="font-mono text-meta mb-2">0{index + 1}</p>
              <h2 className="text-card-title mb-2">{layer.title}</h2>
              <p className="text-body text-brand-neutral">{layer.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
};

export default ArchitecturePage;
