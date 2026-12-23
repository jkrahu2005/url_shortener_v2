import { useEffect, useState } from "react";
import {
  Link2,
  MousePointerClick,
  Users,
  CalendarDays,
} from "lucide-react";

import { getPublicStats } from "../../api/urlApi";

function formatNumber(value) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "—";
  }

  return value.toLocaleString();
}

function Metrics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    async function fetchPublicStats() {
      try {
        setLoading(true);
        setError(false);

        const response = await getPublicStats();

        if (!isCancelled) {
          setStats(response.data?.data ?? null);
        }
      } catch (err) {
        console.error("Public Stats Error:", err);
        if (!isCancelled) {
          setError(true);
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    fetchPublicStats();

    return () => {
      isCancelled = true;
    };
  }, []);

  const metrics = [
    {
      icon: Link2,
      value: formatNumber(stats?.totalLinks),
      label: "Short Links Created",
    },
    {
      icon: MousePointerClick,
      value: formatNumber(stats?.totalClicks),
      label: "Total Redirects",
    },
    {
      icon: Users,
      value: formatNumber(stats?.totalUsers),
      label: "Registered Users",
    },
    {
      icon: CalendarDays,
      value: formatNumber(stats?.linksCreatedToday),
      label: "Created Today",
    },
  ];

  return (
    <section
      id="stats"
      className="border-b border-base-300 bg-base-200 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              Live Platform Activity
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">
              Adopted by builders sharing links every day
            </h2>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-base-300 bg-base-100 px-3.5 py-1.5 text-xs font-semibold text-base-content/70">
            <span className={`h-2 w-2 rounded-full ${error ? "bg-error" : "bg-success"}`} />
            {error ? "Unavailable" : "Live from database"}
          </span>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-base-300 bg-base-100 sm:grid-cols-2 lg:grid-cols-4">
          {loading
            ? [1, 2, 3, 4].map((item, idx) => (
                <div
                  key={item}
                  className={`p-7 ${
                    idx !== 0 ? "border-t border-base-300 lg:border-l lg:border-t-0" : ""
                  }`}
                >
                  <div className="h-5 w-5 animate-pulse rounded bg-base-200" />
                  <div className="mt-5 h-10 w-24 animate-pulse rounded bg-base-200" />
                  <div className="mt-2 h-4 w-32 animate-pulse rounded bg-base-200" />
                </div>
              ))
            : metrics.map((metric, idx) => {
                const Icon = metric.icon;

                return (
                  <div
                    key={metric.label}
                    className={`p-7 transition-colors hover:bg-base-200/50 ${
                      idx === 1 ? "border-t border-base-300 sm:border-l sm:border-t-0" : ""
                    } ${
                      idx === 2 ? "border-t border-base-300 lg:border-l lg:border-t-0" : ""
                    } ${
                      idx === 3 ? "border-t border-base-300 sm:border-l lg:border-t-0" : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon size={20} />
                    </div>

                    <p className="mt-5 text-4xl font-extrabold tracking-tight tabular-nums text-secondary">
                      {metric.value}
                    </p>

                    <p className="mt-1.5 text-sm font-medium text-base-content/60">
                      {metric.label}
                    </p>
                  </div>
                );
              })}
        </div>

        {!loading && error && (
          <p className="mt-4 text-center text-sm text-base-content/60">
            Unable to load live statistics right now.
          </p>
        )}
      </div>
    </section>
  );
}

export default Metrics;