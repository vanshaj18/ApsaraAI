import React from "react";
import { Link } from "react-router-dom";

const AppHomePage: React.FC = () => {
  return (
    <main className="section-padding">
      <section className="container-max max-w-reading">
        <p className="eyebrow mb-4">Workspace</p>
        <h1 className="text-page mb-5">You are signed in.</h1>
        <p className="mb-8 text-body text-brand-neutral">
          This workspace area is available only with a confirmed Aika session.
        </p>
        <Link to="/" className="btn-secondary no-underline">
          Back to the public site
        </Link>
      </section>
    </main>
  );
};

export default AppHomePage;
