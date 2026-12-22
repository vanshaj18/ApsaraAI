import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage: React.FC = () => {
  return (
    <main className="section-padding">
      <section className="container-max max-w-reading">
        <p className="eyebrow mb-4">Aika</p>
        <h1 className="text-page mb-5">Page not found.</h1>
        <p className="mb-8 text-body text-brand-neutral">That address is not a published Aika page.</p>
        <Link to="/" className="btn-primary no-underline">
          Back to home
        </Link>
      </section>
    </main>
  );
};

export default NotFoundPage;
