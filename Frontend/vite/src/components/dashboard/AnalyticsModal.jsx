import { useRef } from "react";
import QRCode from "react-qr-code";
import toast from "react-hot-toast";
import { X, MousePointerClick, Calendar, Download } from "lucide-react";

import { downloadQrPng, downloadQrSvg } from "../../utils/downloadQr";

function AnalyticsModal({
  open,
  onClose,
  analytics,
}) {
  const qrRef = useRef(null);

  if (!open || !analytics) return null;

  const handleDownloadPng = async () => {
    const ok = await downloadQrPng(
      qrRef.current,
      `shortly-${analytics.shortCode || "qr"}.png`
    );
    if (ok) toast.success("QR PNG downloaded!");
  };

  const handleDownloadSvg = () => {
    const ok = downloadQrSvg(
      qrRef.current,
      `shortly-${analytics.shortCode || "qr"}.svg`
    );
    if (ok) toast.success("QR SVG downloaded!");
  };

  return (
    <dialog className="modal modal-open">
      <div className="modal-box max-w-2xl rounded-2xl border border-base-300 p-6 sm:p-8">
        <button
          onClick={onClose}
          className="btn btn-circle btn-ghost btn-sm absolute right-4 top-4"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <h2 className="text-2xl font-extrabold tracking-tight text-secondary">
          Link Analytics
        </h2>

        <div className="mt-6 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-start">
          <div className="min-w-0 space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-base-content/50">
                Short URL
              </p>
              <a
                href={analytics.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block break-all text-lg font-bold text-primary hover:underline"
              >
                {analytics.shortUrl}
              </a>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-base-content/50">
                Original URL
              </p>
              <a
                href={analytics.longUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block break-all text-sm font-medium text-base-content/75 hover:text-secondary"
              >
                {analytics.longUrl}
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-base-300 bg-base-200/70 p-3">
            <div ref={qrRef} className="rounded-lg bg-white p-2">
              <QRCode value={analytics.shortUrl} size={96} />
            </div>
            <div className="mt-2.5 flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="btn btn-xs rounded-md border-base-300 bg-white text-secondary hover:bg-base-200"
              >
                <Download size={12} />
                PNG
              </button>
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="btn btn-xs rounded-md border-base-300 bg-white text-secondary hover:bg-base-200"
              >
                <Download size={12} />
                SVG
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-base-300 bg-base-200/60 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-base-content/60">
              <MousePointerClick size={16} className="text-accent" />
              <span>Total Clicks</span>
            </div>
            <h3 className="mt-2 text-3xl font-extrabold tabular-nums text-secondary">
              {analytics.clickCount}
            </h3>
          </div>

          <div className="rounded-xl border border-base-300 bg-base-200/60 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-base-content/60">
              <Calendar size={16} className="text-primary" />
              <span>Created</span>
            </div>
            <h3 className="mt-2 text-xl font-bold text-secondary">
              {new Date(analytics.createdAt).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </h3>
          </div>
        </div>
      </div>

      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  );
}

export default AnalyticsModal;