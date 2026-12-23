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
    <section className="bg-base-200/40 py-20">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-4">
        {loading
          ? [1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-48 animate-pulse rounded-2xl border border-base-300 bg-base-100 shadow-lg"
              />
            ))
          : metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <div
                  key={metric.label}
                  className="card border border-base-300 bg-base-100 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="card-body items-center text-center">
                    <div className="rounded-xl bg-primary/10 p-4 text-primary">
                      <Icon size={28} />
                    </div>

                    <h3 className="mt-4 text-4xl font-bold">
                      {metric.value}
                    </h3>

                    <p className="text-base-content/60">
                      {metric.label}
                    </p>
                  </div>
                </div>
              );
            })}
      </div>

      {!loading && error && (
        <p className="mt-6 text-center text-sm text-base-content/60">
          Unable to load live statistics right now.
        </p>
      )}
    </section>
  );
}

export default Metrics;