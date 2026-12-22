import React, { useState } from "react";

// Logo.dev publishable key (safe for browsers). Set VITE_LOGO_DEV_TOKEN in .env.
const LOGO_TOKEN = import.meta.env.VITE_LOGO_DEV_TOKEN as string | undefined;

const BrandLogo: React.FC<{ name: string; domain: string }> = ({ name, domain }) => {
  const [failed, setFailed] = useState(false);

  if (!LOGO_TOKEN || failed) {
    return (
      <span aria-hidden="true" className="lp-logo-fallback">
        {name.charAt(0)}
      </span>
    );
  }

  return (
    <img
      className="lp-logo"
      src={`https://img.logo.dev/${domain}?token=${LOGO_TOKEN}&size=64&format=png`}
      alt=""
      width={24}
      height={24}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
};

export default BrandLogo;
