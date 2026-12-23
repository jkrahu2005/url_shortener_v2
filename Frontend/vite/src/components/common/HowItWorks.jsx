import {
  Link2,
  Wand2,
  Share2,
  BarChart3,
} from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Paste your link",
    desc: "Drop any long URL into the shortener card or dashboard.",
    icon: Link2,
  },
  {
    step: "02",
    title: "Shorten instantly",
    desc: "Get a compact short link and scannable QR code in a click.",
    icon: Wand2,
  },
  {
    step: "03",
    title: "Share everywhere",
    desc: "Use it across social posts, emails, docs, and print.",
    icon: Share2,
  },
  {
    step: "04",
    title: "Track clicks",
    desc: "Watch real-time click counts grow in your dashboard.",
    icon: BarChart3,
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-base-300 bg-base-200 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            Simple Workflow
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
            From long URL to live insights in seconds
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="relative rounded-2xl border border-base-300 bg-base-100 p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={20} />
                  </div>
                  <span className="text-sm font-extrabold tracking-wider text-base-content/25">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-secondary">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-base-content/70">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;