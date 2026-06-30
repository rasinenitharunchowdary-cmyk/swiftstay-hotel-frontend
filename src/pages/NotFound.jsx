import { Link } from "react-router-dom";
import { Home, SearchX } from "lucide-react";
import PageWrapper from "../components/PageWrapper";

export default function NotFound() {
  return (
    <PageWrapper>
      <section className="section-padding">
        <div className="container-page">
          <div className="glass-card mx-auto max-w-2xl rounded-[2rem] p-8 text-center sm:p-10">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-clay/10 text-clay">
              <SearchX size={30} />
            </div>
            <p className="section-kicker mt-6">404</p>
            <h1 className="section-title mt-3">Page not found</h1>
            <p className="mt-4 text-sm leading-7 text-ink/60 dark:text-pearl/60">
              The route you requested is not available in the SwiftStay frontend.
            </p>
            <Link to="/" className="btn-primary mt-7">
              <Home size={18} /> Back home
            </Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
