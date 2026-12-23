import {
  LayoutDashboard,
  Link2,
  Plus,
  Home,
  LogOut,
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import Logo from "../common/Logo";
import { logoutUser } from "../../redux/auth/authThunk";

function Sidebar({ onCreateClick }) {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await dispatch(logoutUser());
    if (logoutUser.fulfilled.match(result)) {
      toast.success("Logged out successfully!");
      navigate("/", { replace: true });
    }
  };

  return (
    <aside className="hidden h-screen w-64 shrink-0 bg-navy text-slate-200 lg:sticky lg:top-0 lg:flex lg:flex-col">
      {/* Logo */}
      <div className="border-b border-white/10 px-6 py-5">
        <Logo dark />
      </div>

      {/* Primary Action */}
      <div className="px-4 pt-5">
        {onCreateClick ? (
          <button
            type="button"
            onClick={onCreateClick}
            className="btn w-full rounded-lg border-primary bg-primary font-semibold text-white shadow-none hover:border-[#1e46b0] hover:bg-[#1e46b0]"
          >
            <Plus size={18} />
            Create new
          </button>
        ) : (
          <Link
            to="/"
            className="btn w-full rounded-lg border-primary bg-primary font-semibold text-white shadow-none hover:border-[#1e46b0] hover:bg-[#1e46b0]"
          >
            <Plus size={18} />
            Create new
          </Link>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-5">
        <ul className="space-y-1.5 text-sm font-medium">
          <li>
            <NavLink
              to="/dashboard"
              end
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3.5 py-2.5 transition-colors ${
                  isActive
                    ? "bg-white/12 text-white"
                    : "text-slate-300 hover:bg-white/8 hover:text-white"
                }`
              }
            >
              <LayoutDashboard size={18} />
              Overview
            </NavLink>
          </li>

          <li>
            <a
              href="/dashboard#recent-links"
              className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-slate-300 transition-colors hover:bg-white/8 hover:text-white"
            >
              <Link2 size={18} />
              My Links
            </a>
          </li>

          <li>
            <Link
              to="/"
              className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-slate-300 transition-colors hover:bg-white/8 hover:text-white"
            >
              <Home size={18} />
              Back to Home
            </Link>
          </li>
        </ul>
      </nav>

      {/* Bottom User */}
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3 rounded-lg p-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
            {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              {user?.fullName}
            </p>
            <p className="truncate text-xs text-slate-400">
              {user?.email}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-2 flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/8 hover:text-white"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;