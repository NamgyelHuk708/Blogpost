import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";

const navLinks = [
  { to: "/", label: "Articles" },
  { to: "/modules", label: "Modules" },
  { to: "/about", label: "About Me" },
];

export default function NavBar() {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <header className="bg-surface/80 backdrop-blur-xl fixed top-0 w-full z-50 border-b border-border-subtle shadow-sm">
      <div className="flex justify-between items-center h-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="font-display-lg text-display-lg tracking-tighter text-on-surface !text-2xl font-['Inter']"
          >
            Namgyel&apos;s Blog
          </Link>
          <nav className="hidden md:flex gap-6">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end
                className={({ isActive }) =>
                  `font-label-caps text-label-caps pb-1 pt-1 transition-colors duration-150 ease-out cursor-pointer active:scale-95 ${
                    isActive
                      ? "text-primary border-b-2 border-primary"
                      : "text-text-muted hover:text-primary"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            {isAdmin && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `font-label-caps text-label-caps pb-1 pt-1 transition-colors duration-150 ease-out cursor-pointer active:scale-95 ${
                    isActive ? "text-primary border-b-2 border-primary" : "text-text-muted hover:text-primary"
                  }`
                }
              >
                Admin
              </NavLink>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center justify-center text-text-muted hover:text-primary transition-colors duration-150">
            <span className="material-symbols-outlined">search</span>
          </button>
          {user ? (
            <button
              onClick={handleLogout}
              className="font-label-caps text-label-caps text-text-muted hover:text-error transition-colors duration-150"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="font-label-caps text-label-caps bg-primary-container text-white px-4 py-2 rounded-DEFAULT hover:bg-inverse-primary transition-colors duration-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
