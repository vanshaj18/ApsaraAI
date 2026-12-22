import React from "react";

const steps = [
  {
    title: "Connect",
    description: "Authenticate a workspace connection and sync the records that workflow needs.",
  },
  {
    title: "Understand",
    description: "Retrieve Company Brain and Workspace Brain context with source references.",
  },
  {
    title: "Decide",
    description: "Let an agent draft the work, then pause for a member to approve it.",
  },
  {
    title: "Execute",
    description: "Run the approved action and record it in the workspace audit history.",
  },
];

const Architecture: React.FC = () => {
  return (
    <section id="architecture" className="section-padding">
      <div className="container-max">
        <div className="mb-8 max-w-2xl">
          <p className="eyebrow mb-3">Architecture</p>
          <h2 className="text-section mb-3">From connected data to an approved action.</h2>
          <p className="text-body text-brand-neutral">
            Each step stays inside one workspace. Agents use only the knowledge and tools they are allowed to use.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {steps.map((step, index) => (
            <li key={step.title} className="card">
              <p className="font-mono text-meta mb-2">0{index + 1}</p>
              <h3 className="text-card-title mb-2">{step.title}</h3>
              <p className="text-body text-brand-neutral">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Architecture;
