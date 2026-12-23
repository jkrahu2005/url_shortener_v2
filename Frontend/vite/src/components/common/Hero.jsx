import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import QRCode from "react-qr-code";
import toast from "react-hot-toast";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  LayoutDashboard,
  Link2,
  QrCode,
  ShieldCheck,
} from "lucide-react";

import { shortenUrl } from "../../api/urlApi";
import { downloadQrPng, downloadQrSvg } from "../../utils/downloadQr";
import Button from "./Button";

function Hero() {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [mode, setMode] = useState("link");
  const [url, setUrl] = useState("");
  const [qrInput, setQrInput] = useState("");
  const [qrValue, setQrValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [shortUrl, setShortUrl] = useState(null);
  const [copied, setCopied] = useState(false);
  const resultQrRef = useRef(null);
  const tabQrRef = useRef(null);

  const handleDownloadQr = async (container, format, name) => {
    if (format === "png") {
      const ok = await downloadQrPng(container, `${name}.png`);
      if (ok) toast.success("QR PNG downloaded!");
    } else {
      const ok = downloadQrSvg(container, `${name}.svg`);
      if (ok) toast.success("QR SVG downloaded!");
    }
  };

  const handleShorten = async (e) => {
    e?.preventDefault();

    if (!url.trim()) {
      toast.error("Please enter a URL.");
      return;
    }

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      const response = await shortenUrl({
        longUrl: url.trim(),
      });

      setShortUrl(response.data.data);
      toast.success("Short URL created successfully!");
      setUrl("");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQr = (e) => {
    e.preventDefault();

    const trimmed = qrInput.trim();
    if (!trimmed) {
      toast.error("Please enter a destination URL.");
      return;
    }

    const normalized =
      trimmed.startsWith("http://") || trimmed.startsWith("https://")
        ? trimmed
        : `https://${trimmed}`;

    setQrValue(normalized);
  };

  const handleCopy = async () => {
    if (!shortUrl?.shortUrl) return;

    try {
      await navigator.clipboard.writeText(shortUrl.shortUrl);
      setCopied(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Subtle architectural accent lines */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(42,91,215,0.22)_1px,transparent_1px)] bg-[size:32px_32px] opacity-40" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/90">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Built for faster, smarter links
          </div>

          <h1 className="mt-7 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
            Build stronger digital{" "}
            <span className="text-orange-signal">connections</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Shorten URLs, generate scannable QR codes, and track every click
            from one fast, clean workspace.
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="mt-10 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setMode("link")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
              mode === "link"
                ? "bg-white text-secondary shadow-sm"
                : "border border-white/20 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Link2 size={16} className={mode === "link" ? "text-accent" : ""} />
            Short link
          </button>

          <button
            type="button"
            onClick={() => setMode("qr")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
              mode === "qr"
                ? "bg-white text-secondary shadow-sm"
                : "border border-white/20 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <QrCode size={16} className={mode === "qr" ? "text-accent" : ""} />
            QR Code
          </button>
        </div>

        {/* Elevated White Interactive Card */}
        <div className="mx-auto mt-5 max-w-3xl rounded-2xl bg-base-100 p-6 text-base-content shadow-2xl sm:p-8">
          {mode === "link" ? (
            <>
              <div>
                <h2 className="text-xl font-bold text-secondary sm:text-2xl">
                  Shorten a long link
                </h2>
                <p className="mt-1 text-sm text-base-content/60">
                  No credit card required. Free forever.
                </p>
              </div>

              <form onSubmit={handleShorten} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="hero-long-url"
                    className="mb-2 block text-sm font-semibold text-secondary"
                  >
                    Paste your long link here
                  </label>
                  <input
                    id="hero-long-url"
                    type="text"
                    placeholder="https://example.com/my-long-campaign-url"
                    className="input input-bordered h-13 w-full rounded-lg border-base-300 bg-base-100 px-4 text-base text-base-content placeholder:text-base-content/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="h-12 w-full sm:w-auto sm:px-7"
                  loading={loading}
                  rightIcon={!loading ? <ArrowRight size={18} /> : null}
                >
                  Get your link for free
                </Button>
              </form>

              {shortUrl && (
                <div className="mt-6 rounded-xl border border-success/30 bg-success/5 p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-success">
                    <CheckCircle2 size={18} />
                    Short link ready
                  </div>

                  <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium uppercase tracking-wide text-base-content/50">
                        Your short link
                      </p>
                      <a
                        href={shortUrl.shortUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block truncate text-lg font-bold text-primary hover:underline"
                      >
                        {shortUrl.shortUrl}
                      </a>

                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={handleCopy}
                          leftIcon={
                            copied ? <Check size={15} /> : <Copy size={15} />
                          }
                        >
                          {copied ? "Copied" : "Copy link"}
                        </Button>

                        <Button
                          size="sm"
                          leftIcon={<LayoutDashboard size={15} />}
                          onClick={() => navigate("/dashboard")}
                        >
                          Open Dashboard
                        </Button>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-center gap-2">
                      <div
                        ref={resultQrRef}
                        className="rounded-xl border border-base-300 bg-white p-2.5"
                      >
                        <QRCode value={shortUrl.shortUrl} size={76} />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            handleDownloadQr(
                              resultQrRef.current,
                              "png",
                              `shortly-${shortUrl.shortCode || "qr"}`
                            )
                          }
                          className="btn btn-xs rounded-md border-base-300 bg-white text-secondary hover:bg-base-200"
                        >
                          <Download size={11} />
                          PNG
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleDownloadQr(
                              resultQrRef.current,
                              "svg",
                              `shortly-${shortUrl.shortCode || "qr"}`
                            )
                          }
                          className="btn btn-xs rounded-md border-base-300 bg-white text-secondary hover:bg-base-200"
                        >
                          <Download size={11} />
                          SVG
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div>
                <h2 className="text-xl font-bold text-secondary sm:text-2xl">
                  Create a QR Code
                </h2>
                <p className="mt-1 text-sm text-base-content/60">
                  Turn any link into an instant, scannable QR code.
                </p>
              </div>

              <div className="mt-5 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-start">
                <form onSubmit={handleGenerateQr} className="space-y-4">
                  <div>
                    <label
                      htmlFor="hero-qr-url"
                      className="mb-2 block text-sm font-semibold text-secondary"
                    >
                      Enter your destination URL
                    </label>
                    <input
                      id="hero-qr-url"
                      type="text"
                      placeholder="https://example.com/menu"
                      className="input input-bordered h-13 w-full rounded-lg border-base-300 bg-base-100 px-4 text-base text-base-content placeholder:text-base-content/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      value={qrInput}
                      onChange={(e) => setQrInput(e.target.value)}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="h-12 w-full sm:w-auto sm:px-7"
                    rightIcon={<QrCode size={18} />}
                  >
                    Generate QR Code
                  </Button>
                </form>

                <div className="flex flex-col items-center justify-center rounded-xl border border-base-300 bg-base-200/70 p-4">
                  <div ref={tabQrRef} className="rounded-lg bg-white p-3">
                    <QRCode
                      value={qrValue || "https://urlfrontend-six.vercel.app"}
                      size={112}
                    />
                  </div>
                  <p className="mt-2 text-xs font-medium text-base-content/60">
                    {qrValue ? "Ready to scan" : "Sample preview"}
                  </p>
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        handleDownloadQr(tabQrRef.current, "png", "shortly-qr")
                      }
                      className="btn btn-xs rounded-md border-base-300 bg-white text-secondary hover:bg-base-200"
                    >
                      <Download size={12} />
                      PNG
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleDownloadQr(tabQrRef.current, "svg", "shortly-qr")
                      }
                      className="btn btn-xs rounded-md border-base-300 bg-white text-secondary hover:bg-base-200"
                    >
                      <Download size={12} />
                      SVG
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Micro Trust Row */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-orange-signal" />
            Free forever plan
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check size={14} className="text-orange-signal" />
            Redis-accelerated redirects
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check size={14} className="text-orange-signal" />
            Real-time click tracking
          </span>
        </div>
      </div>
    </section>
  );
}

export default Hero;