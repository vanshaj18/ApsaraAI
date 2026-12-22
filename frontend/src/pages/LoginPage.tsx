import React, { useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAuth } from "../auth/AuthProvider";
import { safeInternalPath } from "../auth/safeRedirect";
import { loginUrl } from "../auth/session";

const LoginPage: React.FC = () => {
  const { status } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = safeInternalPath(params.get("redirect"));

  useEffect(() => {
    if (status === "authenticated") navigate(redirect, { replace: true });
  }, [status, redirect, navigate]);

  return (
    <main className="section-padding">
      <section className="container-max max-w-reading">
        <p className="eyebrow mb-4">Account</p>
        <h1 className="text-page mb-5">Sign in to Aika.</h1>
        <p className="mb-8 text-body text-brand-neutral">
          Authentication is handled by your identity provider. Aika does not store or check passwords.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={loginUrl(redirect, "login")} className="btn-primary no-underline">
            Continue to sign in
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href={loginUrl(redirect, "signup")} className="btn-secondary no-underline">
            Create an account
          </a>
        </div>
        <p className="mt-8 text-body text-brand-neutral">
          Return to the <Link to="/">public site</Link>.
        </p>
      </section>
    </main>
  );
};

export default LoginPage;
