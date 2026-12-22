import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Layers, RefreshCw, Sparkles } from "lucide-react";

const principles = [
  {
    num: "01",
    title: "Embrace evolution",
    copy: "Businesses should have the freedom to choose their tools, develop their workflows and adopt new capabilities without being constrained by a single ecosystem.",
    icon: <RefreshCw size={18} aria-hidden="true" />,
  },
  {
    num: "02",
    title: "Connect the context",
    copy: "Bring together information across systems, teams, applications and workflows. Unify fragmented data and establish the relationships that make individual pieces of information meaningful in the context of the wider business.",
    icon: <Layers size={18} aria-hidden="true" />,
  },
  {
    num: "03",
    title: "Make intelligence continuous",
    copy: "As the business evolves, its understanding should evolve with it. Continuously capture context, uncover relationships and turn connected information into intelligence that supports decisions and action.",
    icon: <Sparkles size={18} aria-hidden="true" />,
  },
];

const AboutPage: React.FC = () => {
  return (
    <main>
      <header className="lp-band lp-band-base ab-hero">
        <div className="lp-shell ab-hero-content">
          <span className="lp-kicker">About Aika</span>
          <h1>Growth should create possibility, not fragmentation.</h1>
          <p>
            Businesses are constantly evolving. New ideas lead to new workflows. New capabilities bring new tools.
            Teams adopt systems that help them move faster and solve increasingly complex problems.
          </p>
        </div>
      </header>

      <section className="lp-band lp-band-white lp-section" id="vision">
        <div className="lp-shell ab-reading">
          <span className="lp-kicker">Our Vision</span>
          <p>
            But as businesses grow, so does the distance between their systems, information and people. What begins
            as flexibility can gradually become fragmentation. Context gets scattered, relationships become harder to
            see, and understanding the business as a whole becomes more difficult.
          </p>
          <p>
            We believe businesses shouldn't have to choose between the freedom to evolve and the ability to stay
            connected.
          </p>
          <p>
            Our vision is to build a system that brings the entire business into context — connecting information,
            activities and intelligence across an ever-changing ecosystem, while preserving the flexibility to grow,
            adapt and innovate.
          </p>
        </div>
      </section>

      <section className="lp-band lp-band-dark ab-quote">
        <div className="lp-shell">
          <p>A business should be able to evolve without losing its connection to itself.</p>
        </div>
      </section>

      <section className="lp-band lp-band-base lp-section" id="approach">
        <div className="lp-shell">
          <div className="ab-approach">
            <div>
              <span className="lp-kicker">Our Approach</span>
              <h2 className="lp-h2">Flexibility in how you build. Connection in how you operate.</h2>
            </div>
            <div className="ab-approach-copy">
              <p>
                We believe the answer to fragmentation isn't another rigid, all-in-one system. It's a connected
                foundation that works across the systems businesses already use and the ones they will adopt as they
                grow.
              </p>
              <p>Our approach is built around three principles:</p>
            </div>
          </div>

          <div className="ab-principles">
            {principles.map((principle) => (
              <article key={principle.num} className="ab-principle">
                <div className="ab-principle-top">
                  <span className="ab-principle-icon">{principle.icon}</span>
                  <span className="ab-principle-num">{principle.num}</span>
                </div>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </article>
            ))}
          </div>

          <p className="ab-close">
            We are building for a world where businesses are not defined by the systems they use, but by how
            effectively those systems work together.
          </p>
        </div>
      </section>

      <section className="lp-band lp-band-accent ab-cta">
        <div className="lp-shell">
          <span className="lp-kicker">One connected business</span>
          <h2>Different systems. Shared context. One connected business.</h2>
          <Link to="/get-started" className="lp-btn lp-btn-primary">
            Get started <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
