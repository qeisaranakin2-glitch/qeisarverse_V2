import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";

export default function NotFound() {
  return (
    <PageTransition title="Page not found">
      <section className="flex min-h-[100svh] items-center pb-20 pt-32">
        <div className="page-x">
          <p className="meta">Error 404</p>
          <h1 className="mt-6 text-[clamp(3rem,10vw,8rem)] font-bold text-ink">Page not found.</h1>
          <p className="mt-6 max-w-lg text-[17px] text-ink2 md:text-[19px]">
            The page you're looking for doesn't exist or has moved. Head back home or browse the projects.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className="btn-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to home
            </Link>
            <Link to="/projects" className="btn-secondary">View projects</Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
