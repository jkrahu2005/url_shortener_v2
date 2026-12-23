import { Link2 } from "lucide-react";
import { Link } from "react-router-dom";

function Logo({ dark = false }) {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 text-2xl font-extrabold tracking-tight"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-content shadow-sm">
        <Link2 size={19} strokeWidth={2.5} />
      </div>

      <span className={dark ? "text-white" : "text-secondary"}>
        shortly
      </span>
    </Link>
  );
}

export default Logo;