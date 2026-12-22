import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./AuthProvider";
import { safeInternalPath } from "./safeRedirect";

const RequireAuth: React.FC = () => {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return (
      <main className="section-padding">
        <section className="container-max max-w-reading">
          <p className="eyebrow mb-4">Account</p>
          <h1 className="text-page mb-5">Checking your session.</h1>
          <p className="text-body text-brand-neutral">Protected pages open only after the session is confirmed.</p>
        </section>
      </main>
    );
  }

  if (status !== "authenticated") {
    const redirect = safeInternalPath(`${location.pathname}${location.search}${location.hash}`);
    return <Navigate to={`/login?redirect=${encodeURIComponent(redirect)}`} replace />;
  }

  return <Outlet />;
};

export default RequireAuth;
