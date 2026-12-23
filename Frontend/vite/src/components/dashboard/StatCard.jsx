import { TrendingUp } from "lucide-react";

function StatCard({
  title,
  value,
  icon: Icon,
  color = "text-primary",
  trend = "",
}) {
  return (
    <div className="rounded-xl border border-base-300 bg-base-100 p-5 transition-colors hover:border-primary/40">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-base-content/60">
            {title}
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight tabular-nums text-secondary">
            {typeof value === "number" ? value.toLocaleString() : value}
          </h2>
        </div>

        <div
          className={`shrink-0 rounded-lg bg-base-200 p-2.5 ${color}`}
        >
          <Icon size={20} />
        </div>
      </div>

      {trend && (
        <div className="mt-4 flex flex-wrap items-center gap-1.5 text-success">
          <TrendingUp size={15} />
          <span className="text-xs font-semibold">{trend}</span>
          <span className="text-xs text-base-content/50">this month</span>
        </div>
      )}
    </div>
  );
}

export default StatCard;