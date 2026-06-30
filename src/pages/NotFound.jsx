import { Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";

export default function NotFound() {
  return (
    <PageWrapper>
      <section className="section-padding">
        <div className="container-page">
          <div className="glass-card mx-auto max-w-2xl p-8 text-center sm:p-10">
            <p className="section-kicker">404</p>
            <h1 className="section-title mt-3">Page not found</h1>
            <p className="mt-4 text-sm leading-7 text-gray-600">
              The page you requested is not available.
            </p>
            <Link to="/" className="btn-primary mt-7">
              Back home
            </Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
