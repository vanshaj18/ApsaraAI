import React from "react";

type ContentPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

const ContentPage: React.FC<ContentPageProps> = ({ eyebrow, title, description }) => {
  return (
    <main className="section-padding">
      <section className="container-max max-w-reading">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="text-page mb-5">{title}</h1>
        <p className="text-body text-brand-neutral">{description}</p>
      </section>
    </main>
  );
};

export default ContentPage;
