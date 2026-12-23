import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import Logo from "../common/Logo";

function Topbar({ onCreateClick }) {
  const { user } = useSelector((state) => state.auth);

  return (
    <header className="sticky top-0 z-30 border-b border-base-300 bg-base-100/95 px-4 py-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="mb-2 lg:hidden">
            <Logo />
          </div>
          <h1 className="truncate text-xl font-extrabold tracking-tight text-secondary sm:text-2xl">
            Welcome back,{" "}
            <span className="text-primary">
              {user?.fullName?.split(" ")[0] || "there"}
            </span>
          </h1>
          <p className="mt-0.5 text-sm text-base-content/60">
            Manage your shortened links and track clicks.
          </p>
        </div>

        {onCreateClick ? (
          <button
            type="button"
            onClick={onCreateClick}
            className="btn btn-primary btn-sm rounded-lg border-primary font-semibold shadow-none hover:border-[#1e46b0] hover:bg-[#1e46b0] sm:btn-md"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">Create link</span>
            <span className="sm:hidden">New</span>
          </button>
        ) : (
          <Link
            to="/"
            className="btn btn-primary btn-sm rounded-lg border-primary font-semibold shadow-none hover:border-[#1e46b0] hover:bg-[#1e46b0] sm:btn-md"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">Create link</span>
            <span className="sm:hidden">New</span>
          </Link>
        )}
      </div>
    </header>
  );
}

export default Topbar;