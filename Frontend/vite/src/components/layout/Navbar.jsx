import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

import { useSelector, useDispatch } from "react-redux";
import toast from "react-hot-toast";

import Logo from "../common/Logo";
import { logoutUser } from "../../redux/auth/authThunk";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, user } = useSelector(
    (state) => state.auth
  );

  const handleLogout = async () => {
    const result = await dispatch(logoutUser());

    if (logoutUser.fulfilled.match(result)) {
      toast.success("Logged out successfully!");
      navigate("/", { replace: true });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/95 backdrop-blur-md">
      <div className="navbar mx-auto max-w-7xl px-4 sm:px-6">
        {/* Left */}
        <div className="navbar-start gap-2">
          <div className="dropdown lg:hidden">
            <label
              tabIndex={0}
              className="btn btn-ghost btn-square"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </label>

            <ul
              tabIndex={0}
              className="menu dropdown-content z-[100] mt-3 w-56 rounded-xl border border-base-300 bg-base-100 p-2 shadow-lg"
            >
              <li>
                <a href="/#features">Features</a>
              </li>
              <li>
                <a href="/#stats">Live Stats</a>
              </li>
              <li>
                <a href="/#how-it-works">How it works</a>
              </li>

              {isAuthenticated && (
                <li>
                  <Link to="/dashboard">
                    <LayoutDashboard size={16} />
                    Dashboard
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <Logo />
        </div>

        {/* Center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1 text-sm font-medium text-base-content/80">
            <li>
              <a href="/#features" className="rounded-lg hover:bg-base-200 hover:text-secondary">
                Features
              </a>
            </li>
            <li>
              <a href="/#stats" className="rounded-lg hover:bg-base-200 hover:text-secondary">
                Live Stats
              </a>
            </li>
            <li>
              <a href="/#how-it-works" className="rounded-lg hover:bg-base-200 hover:text-secondary">
                How it works
              </a>
            </li>
          </ul>
        </div>

        {/* Right */}
        <div className="navbar-end gap-2">
          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="btn btn-ghost rounded-lg font-semibold text-secondary hover:bg-base-200"
              >
                Log in
              </Link>

              <Link
                to="/register"
                className="btn btn-primary rounded-lg border-primary font-semibold shadow-none hover:border-[#1e46b0] hover:bg-[#1e46b0]"
              >
                Sign up Free
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/dashboard"
                className="btn btn-ghost hidden rounded-lg font-semibold text-secondary hover:bg-base-200 sm:inline-flex"
              >
                <LayoutDashboard size={18} />
                Dashboard
              </Link>

              <div className="dropdown dropdown-end">
                <label
                  tabIndex={0}
                  className="btn btn-ghost btn-circle avatar"
                  aria-label="Account menu"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-white">
                    {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                </label>

                <ul
                  tabIndex={0}
                  className="menu dropdown-content z-[100] mt-3 w-64 rounded-xl border border-base-300 bg-base-100 p-2 shadow-lg"
                >
                  <li className="menu-title px-3 py-2">
                    <span className="truncate font-semibold text-secondary">
                      {user?.fullName}
                    </span>
                    <span className="truncate text-xs font-normal text-base-content/60">
                      {user?.email}
                    </span>
                  </li>

                  <li>
                    <Link to="/dashboard" className="rounded-lg">
                      <LayoutDashboard size={16} />
                      Dashboard
                    </Link>
                  </li>

                  <li>
                    <button onClick={handleLogout} className="rounded-lg text-error">
                      <LogOut size={16} />
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;