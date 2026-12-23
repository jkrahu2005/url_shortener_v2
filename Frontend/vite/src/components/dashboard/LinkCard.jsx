import {
  Copy,
  BarChart3,
  Trash2,
  ExternalLink,
  Link2,
  MousePointerClick,
  Calendar,
} from "lucide-react";

import Button from "../common/Button";

function LinkCard({
  url,
  onCopy,
  onDelete,
  onAnalytics,
}) {
  const createdLabel = url.createdAt
    ? new Date(url.createdAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <div className="rounded-xl border border-base-300 bg-base-100 p-4 transition-all hover:border-primary/40 hover:shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Icon + URLs + Metadata */}
        <div className="flex min-w-0 flex-1 items-start gap-3.5">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-base-300 bg-base-200 text-secondary">
            <Link2 size={18} />
          </div>

          <div className="min-w-0 flex-1">
            <a
              href={url.shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center gap-1.5 truncate text-base font-bold text-primary hover:underline sm:text-lg"
            >
              <span className="truncate">{url.shortUrl}</span>
            </a>

            <a
              href={url.longUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-0.5 flex items-center gap-1.5 text-sm text-base-content/60 hover:text-secondary"
            >
              <span className="truncate">{url.longUrl}</span>
              <ExternalLink size={13} className="shrink-0 opacity-60" />
            </a>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-base-content/60">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-base-200 px-2.5 py-1 text-secondary">
                <MousePointerClick size={13} className="text-accent" />
                {url.clickCount} {url.clickCount === 1 ? "click" : "clicks"}
              </span>

              {createdLabel && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} />
                  {createdLabel}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex shrink-0 flex-wrap items-center gap-2 lg:pl-4">
          <Button
            size="sm"
            variant="secondary"
            leftIcon={<Copy size={14} />}
            onClick={() => onCopy(url)}
          >
            Copy
          </Button>

          <Button
            size="sm"
            variant="ghost"
            leftIcon={<BarChart3 size={14} />}
            onClick={() => onAnalytics(url)}
          >
            Analytics
          </Button>

          <Button
            size="sm"
            variant="danger"
            leftIcon={<Trash2 size={14} />}
            onClick={() => onDelete(url.id)}
            aria-label="Delete link"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}

export default LinkCard;