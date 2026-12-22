import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const typedPhrases = ["decisions.", "growth.", "informed."];

const TypedPhrase: React.FC = () => {
  const [text, setText] = useState(typedPhrases[0]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    let phraseIndex = 0;
    let charIndex = typedPhrases[0].length;
    let deleting = true;
    let timer = 0;

    const typeNext = () => {
      const phrase = typedPhrases[phraseIndex];
      if (!deleting) {
        charIndex += 1;
        setText(phrase.slice(0, charIndex));
        if (charIndex >= phrase.length) {
          deleting = true;
          timer = window.setTimeout(typeNext, 1600);
          return;
        }
        timer = window.setTimeout(typeNext, 68);
        return;
      }

      charIndex -= 1;
      setText(phrase.slice(0, Math.max(charIndex, 0)));
      if (charIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % typedPhrases.length;
        timer = window.setTimeout(typeNext, 280);
        return;
      }
      timer = window.setTimeout(typeNext, 34);
    };

    timer = window.setTimeout(typeNext, 1600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <span className="lp-type-line">
      <span className="lp-accent">Better {text}</span>
      <span className="lp-caret" />
    </span>
  );
};

const Hero: React.FC = () => (
  <section className="lp-hero lp-shell">
    <span className="lp-pill-tag">
      <span className="lp-dot" /> Human intelligence × Artificial intelligence
    </span>
    <h1>
      <span className="sr-only">
        Your business. Better Connected. Better informed. Better decisions. Better growth.
      </span>
      <span aria-hidden="true">
        Your business.
        <span className="lp-type-line">
          <span className="lp-accent">Better Connected.</span>
        </span>
        <TypedPhrase />
      </span>
    </h1>
    <p className="lp-hero-copy">
      Bring your systems, data and workflows together. Build a clearer understanding of your business and make every
      connection count.
    </p>
    <div className="lp-hero-actions">
      <a href="#platform" className="lp-btn lp-btn-primary">
        Explore Aika <ArrowRight size={16} aria-hidden="true" />
      </a>
      <Link to="/architecture" className="lp-btn lp-btn-secondary">
        Discover how it works
      </Link>
    </div>
    <div className="lp-hero-art" aria-hidden="true">
      <span>Human judgment + machine capability</span>
    </div>
    <p className="lp-caption">Human judgment and machine capability, working together.</p>
  </section>
);

export default Hero;
