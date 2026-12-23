import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ArrowRight } from "lucide-react";

function CTA() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <section className="bg-base-100 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-8 py-16 text-center text-white sm:px-14">
          <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-primary/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              More than a free link shortener
            </h2>

            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              Create, organize, and track every short link and QR code in one
              place.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to={isAuthenticated ? "/dashboard" : "/register"}
                className="btn btn-lg rounded-lg border-accent bg-accent px-8 text-base font-semibold text-white shadow-none hover:border-[#d8541b] hover:bg-[#d8541b]"
              >
                {isAuthenticated ? "Go to Dashboard" : "Get started for free"}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;