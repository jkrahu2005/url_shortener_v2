import QRCode from "react-qr-code";
import {
  ArrowUpRight,
  BarChart3,
  Copy,
  Link2,
  QrCode,
} from "lucide-react";

const features = [
  {
    title: "URL Shortener",
    desc: "Turn long, messy URLs into crisp, shareable links backed by Redis caching for rapid redirects.",
    icon: Link2,
    tag: "Core",
    preview: (
      <div className="rounded-xl border border-base-300 bg-base-200/60 p-4">
        <div className="flex items-center justify-between gap-2 rounded-lg border border-base-300 bg-white px-3.5 py-2.5">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-primary">
              short.ly/launch26
            </p>
            <p className="truncate text-xs text-base-content/50">
              https://example.com/campaign/summer-release
            </p>
          </div>
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-base-200 text-secondary">
            <Copy size={14} />
          </span>
        </div>
      </div>
    ),
  },
  {
    title: "Click Analytics",
    desc: "Monitor link performance from your dashboard with live click totals and link-level breakdowns.",
    icon: BarChart3,
    tag: "Insights",
    preview: (
      <div className="rounded-xl border border-base-300 bg-base-200/60 p-4">
        <div className="flex items-end justify-between gap-2 rounded-lg border border-base-300 bg-white px-4 pb-3 pt-4">
          {[32, 54, 44, 72, 60, 88, 76].map((height, i) => (
            <div
              key={i}
              className={`w-full rounded-t ${
                i === 5 ? "bg-accent" : "bg-primary/80"
              }`}
              style={{ height: `${Math.round(height * 0.56)}px` }}
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "QR Codes",
    desc: "Generate clean, scannable QR codes instantly for flyers, menus, slides, and product packaging.",
    icon: QrCode,
    tag: "Instant",
    preview: (
      <div className="flex items-center justify-center rounded-xl border border-base-300 bg-base-200/60 p-4">
        <div className="flex items-center gap-3 rounded-lg border border-base-300 bg-white px-4 py-2.5">
          <QRCode value="https://urlfrontend-six.vercel.app" size={44} />
          <div className="text-left">
            <p className="text-xs font-bold text-secondary">Ready to scan</p>
            <p className="inline-flex items-center gap-0.5 text-xs font-medium text-primary">
              Instant SVG <ArrowUpRight size={12} />
            </p>
          </div>
        </div>
      </div>
    ),
  },
];

function Features() {
  return (
    <section id="features" className="bg-base-100 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            The Shortly Platform
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
            Everything you need to connect your audience
          </h2>
          <p className="mt-4 text-base text-base-content/70">
            Short links, QR codes, and analytics—packaged into one focused
            workflow.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex flex-col rounded-2xl border border-base-300 bg-base-100 p-6 transition-all duration-200 hover:border-primary/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-white">
                    <Icon size={20} />
                  </div>
                  <span className="rounded-full bg-base-200 px-3 py-1 text-xs font-semibold text-base-content/70">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-secondary">
                  {feature.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-base-content/70">
                  {feature.desc}
                </p>

                <div className="mt-6">{feature.preview}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;