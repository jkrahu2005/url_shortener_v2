import { useEffect, useState } from "react";
import {
  Link2,
  MousePointerClick,
  Activity,
  CalendarDays,
} from "lucide-react";

import { getDashboardStats } from "../../api/urlApi";
import StatCard from "./StatCard";

function StatsCards({ refreshKey = 0 }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    async function fetchDashboardStats() {
      try {
        setLoading(true);

        const response = await getDashboardStats();

        if (!isCancelled) {
          setStats(response.data.data);
        }
      } catch (err) {
        console.error("Dashboard Stats Error:", err);
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    fetchDashboardStats();

    return () => {
      isCancelled = true;
    };
  }, [refreshKey]);

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-28 animate-pulse rounded-xl border border-base-300 bg-base-100"
          />
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: "Total Links",
      value: stats?.totalLinks ?? 0,
      icon: Link2,
      color: "text-primary",
      trend: "",
    },
    {
      title: "Total Clicks",
      value: stats?.totalClicks ?? 0,
      icon: MousePointerClick,
      color: "text-accent",
      trend: "",
    },
    {
      title: "Active Links",
      value: stats?.activeLinks ?? 0,
      icon: Activity,
      color: "text-success",
      trend: "",
    },
    {
      title: "Created Today",
      value: stats?.linksCreatedToday ?? 0,
      icon: CalendarDays,
      color: "text-secondary",
      trend: "",
    },
  ];

  return (
    <section>
      <div className="mb-5">
        <h2 className="text-xl font-extrabold tracking-tight text-secondary">
          Overview
        </h2>

        <p className="mt-0.5 text-sm text-base-content/60">
          A quick summary of your link performance.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((item) => (
          <StatCard
            key={item.title}
            {...item}
          />
        ))}
      </div>
    </section>
  );
}

export default StatsCards;