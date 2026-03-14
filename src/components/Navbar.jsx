import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, MoonStar, SunMedium, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Events", path: "/events" },
  { label: "Team", path: "/team" },
  { label: "Gallery", path: "/gallery" },
  { label: "Join", path: "/join" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { theme, toggleTheme, isLight } = useTheme();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const linkClass = ({ isActive }) =>
    `nav-link ${isActive ? "nav-link-active" : ""}`;

  return (
    <header className="theme-nav fixed inset-x-0 top-0 z-40 border-b backdrop-blur-2xl">
      <nav className="mx-auto flex h-20 w-[92%] max-w-7xl items-center justify-between">
        <Link to="/" className="group flex items-center gap-3">
          <span className="relative h-9 w-9 rounded-xl bg-gradient-to-br from-gBlue via-gGreen to-gYellow p-[1px]">
            <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-midnight text-xs font-bold text-white">
              GDG
            </span>
          </span>
          <span className="text-sm font-semibold tracking-wide text-white sm:text-base">
            GDG On Campus | MCKVIE
          </span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className={`theme-toggle ${theme === "light" ? "is-light" : "is-dark"}`}
            data-cursor="button"
            aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
            aria-pressed={isLight}
          >
            <MoonStar size={14} className="theme-toggle__icon theme-toggle__icon--moon" />
            <SunMedium size={14} className="theme-toggle__icon theme-toggle__icon--sun" />
            <span className="theme-toggle__thumb" />
          </button>

          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClass} data-cursor="button">
              {item.label}
            </NavLink>
          ))}
          <Link to="/join" className="btn-primary ml-2" data-cursor="button">
            Join Community
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className={`theme-toggle ${theme === "light" ? "is-light" : "is-dark"}`}
            data-cursor="button"
            aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
            aria-pressed={isLight}
          >
            <MoonStar size={14} className="theme-toggle__icon theme-toggle__icon--moon" />
            <SunMedium size={14} className="theme-toggle__icon theme-toggle__icon--sun" />
            <span className="theme-toggle__thumb" />
          </button>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="ui-icon-btn"
            aria-label="Toggle navigation"
            data-cursor="button"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/10 bg-slateDeep/95 p-4 md:hidden"
          >
            <div className="mx-auto flex w-[92%] max-w-7xl flex-col gap-2">
              {navItems.map((item) => (
                <NavLink key={item.path} to={item.path} className={linkClass} data-cursor="button">
                  {item.label}
                </NavLink>
              ))}
              <Link to="/join" className="btn-primary mt-2 justify-center text-center" data-cursor="button">
                Join Community
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
