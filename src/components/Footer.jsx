import { Link } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";

const links = [
  { label: "Home", path: "/" },
  { label: "Events", path: "/events" },
  { label: "Team", path: "/team" },
  { label: "Gallery", path: "/gallery" },
  { label: "Join", path: "/join" },
];

function Footer() {
  return (
    <footer className="theme-footer relative z-10 mt-20 border-t">
      <div className="mx-auto grid w-[92%] max-w-7xl gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold text-white">GDG On Campus - MCKVIE</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
            A student-first developer community focused on building products,
            sharing ideas, and creating impact through technology.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
            Quick Links
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="rounded-full border border-white/15 px-4 py-2 text-xs text-slate-300 transition hover:border-white/30 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
            Connect
          </p>
          <div className="mt-4 flex items-center gap-3 text-slate-300">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/15 p-2 transition hover:border-white/30 hover:text-white"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/15 p-2 transition hover:border-white/30 hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:gdgoncampus.mckvie@example.com"
              className="rounded-xl border border-white/15 p-2 transition hover:border-white/30 hover:text-white"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        Copyright {new Date().getFullYear()} GDG On Campus MCKVIE. Build. Learn. Connect.
      </div>
    </footer>
  );
}

export default Footer;
