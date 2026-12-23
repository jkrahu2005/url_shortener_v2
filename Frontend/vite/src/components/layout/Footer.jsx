import { Link } from "react-router-dom";
import Logo from "../common/Logo";

function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo dark />
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
              Fast, reliable link shortening with real-time click analytics and
              instant QR codes—built for creators, teams, and developers.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Product
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="/#features" className="transition hover:text-white">
                  Features
                </a>
              </li>
              <li>
                <a href="/#stats" className="transition hover:text-white">
                  Live Stats
                </a>
              </li>
              <li>
                <a href="/#how-it-works" className="transition hover:text-white">
                  How it works
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Account
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/login" className="transition hover:text-white">
                  Log in
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition hover:text-white">
                  Sign up Free
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="transition hover:text-white">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Shortly. All rights reserved.</p>
          <p>Powered by PostgreSQL &amp; Redis</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;