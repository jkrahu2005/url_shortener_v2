import { useRef, useState } from "react";
import QRCode from "react-qr-code";
import toast from "react-hot-toast";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  X,
} from "lucide-react";

import { shortenUrl } from "../../api/urlApi";
import { downloadQrPng, downloadQrSvg } from "../../utils/downloadQr";
import Button from "../common/Button";

function CreateLinkModal({ open, onClose, onCreated }) {
  const [longUrl, setLongUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [createdLink, setCreatedLink] = useState(null);
  const [copied, setCopied] = useState(false);
  const qrRef = useRef(null);

  if (!open) return null;

  const handleClose = () => {
    setLongUrl("");
    setCreatedLink(null);
    setCopied(false);
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!longUrl.trim()) {
      toast.error("Please enter a URL.");
      return;
    }

    try {
      setLoading(true);
      const response = await shortenUrl({ longUrl: longUrl.trim() });
      const data = response.data.data;

      setCreatedLink(data);
      setLongUrl("");
      toast.success("Short link created!");
      onCreated?.(data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to shorten URL.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!createdLink?.shortUrl) return;
    try {
      await navigator.clipboard.writeText(createdLink.shortUrl);
      setCopied(true);
      toast.success("Short URL copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDownloadPng = async () => {
    const ok = await downloadQrPng(
      qrRef.current,
      `shortly-${createdLink?.shortCode || "qr"}.png`
    );
    if (ok) toast.success("QR PNG downloaded!");
  };

  const handleDownloadSvg = () => {
    const ok = downloadQrSvg(
      qrRef.current,
      `shortly-${createdLink?.shortCode || "qr"}.svg`
    );
    if (ok) toast.success("QR SVG downloaded!");
  };

  return (
    <dialog className="modal modal-open">
      <div className="modal-box max-w-xl rounded-2xl border border-base-300 p-6 sm:p-8">
        <button
          type="button"
          onClick={handleClose}
          className="btn btn-circle btn-ghost btn-sm absolute right-4 top-4"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <h2 className="text-2xl font-extrabold tracking-tight text-secondary">
          Create new link
        </h2>
        <p className="mt-1 text-sm text-base-content/60">
          Paste a long URL to generate a short link and QR code right away.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="dashboard-long-url"
              className="mb-2 block text-sm font-semibold text-secondary"
            >
              Destination URL
            </label>
            <input
              id="dashboard-long-url"
              type="text"
              autoFocus
              placeholder="https://example.com/your-long-url"
              className="input input-bordered h-12 w-full rounded-lg border-base-300 bg-base-100 px-4 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button type="button" variant="ghost" onClick={handleClose}>
              {createdLink ? "Done" : "Cancel"}
            </Button>
            <Button
              type="submit"
              loading={loading}
              rightIcon={!loading ? <ArrowRight size={16} /> : null}
            >
              Shorten link
            </Button>
          </div>
        </form>

        {createdLink && (
          <div className="mt-6 rounded-xl border border-success/30 bg-success/5 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-success">
              <CheckCircle2 size={18} />
              Short link ready
            </div>

            <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <a
                  href={createdLink.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-lg font-bold text-primary hover:underline"
                >
                  {createdLink.shortUrl}
                </a>
                <p className="mt-0.5 truncate text-xs text-base-content/60">
                  {createdLink.longUrl}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={handleCopy}
                    leftIcon={copied ? <Check size={14} /> : <Copy size={14} />}
                  >
                    {copied ? "Copied" : "Copy"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={handleDownloadPng}
                    leftIcon={<Download size={14} />}
                  >
                    PNG
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={handleDownloadSvg}
                    leftIcon={<Download size={14} />}
                  >
                    SVG
                  </Button>
                </div>
              </div>

              <div
                ref={qrRef}
                className="shrink-0 self-start rounded-xl border border-base-300 bg-white p-2.5 sm:self-center"
              >
                <QRCode value={createdLink.shortUrl} size={76} />
              </div>
            </div>
          </div>
        )}
      </div>

      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={handleClose}>
          close
        </button>
      </form>
    </dialog>
  );
}

export default CreateLinkModal;
