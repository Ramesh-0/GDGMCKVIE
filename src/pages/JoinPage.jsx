import { useState } from "react";
import { ArrowUpRight, Globe, Instagram, Linkedin, Mail } from "lucide-react";
import SectionReveal from "../components/SectionReveal";
import SectionTitle from "../components/SectionTitle";

function JoinPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <div className="mx-auto w-[92%] max-w-7xl space-y-10 pb-14">
      <SectionReveal className="section-shell" cursorTheme="green">
        <SectionTitle
          eyebrow="Join GDG"
          title="Become Part Of GDG On Campus - MCKVIE"
          subtitle="Join the chapter, meet developers, and access workshops, projects, and opportunities."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Join Community",
              href: "https://developers.google.com/community/gdg",
              icon: Globe,
            },
            { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
            { label: "Instagram", href: "https://instagram.com", icon: Instagram },
            { label: "Email", href: "mailto:gdgoncampus.mckvie@example.com", icon: Mail },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="glass-card interactive-card group flex items-center justify-between gap-3 p-4"
                data-cursor="card"
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium text-white">
                  <Icon size={16} className="text-gBlue" /> {item.label}
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-slate-300 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white"
                />
              </a>
            );
          })}
        </div>
      </SectionReveal>

      <SectionReveal className="section-shell" delay={0.1} cursorTheme="blue">
        {/* Contact form for chapter outreach */}
        <div className="glass-card interactive-card p-6 sm:p-8" data-cursor="card">
          <h3 className="font-display text-2xl font-semibold text-white">Contact The Chapter Team</h3>
          <p className="mt-2 text-sm text-slate-300">
            Tell us what you want to build or learn, and we will help you get started.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-slate-200">
              Full Name
              <input
                type="text"
                required
                className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm outline-none ring-gBlue/50 transition focus:ring"
                placeholder="Your name"
              />
            </label>

            <label className="text-sm text-slate-200">
              Email Address
              <input
                type="email"
                required
                className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm outline-none ring-gBlue/50 transition focus:ring"
                placeholder="you@example.com"
              />
            </label>

            <label className="text-sm text-slate-200 sm:col-span-2">
              Interested In
              <select
                className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm outline-none ring-gBlue/50 transition focus:ring"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Select your focus
                </option>
                <option value="web">Web Development</option>
                <option value="mobile">Mobile Development</option>
                <option value="cloud">Cloud & DevOps</option>
                <option value="ai">AI & Machine Learning</option>
                <option value="opensource">Open Source</option>
              </select>
            </label>

            <label className="text-sm text-slate-200 sm:col-span-2">
              Message
              <textarea
                required
                rows={5}
                className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm outline-none ring-gBlue/50 transition focus:ring"
                placeholder="Tell us your goals, ideas, or questions..."
              />
            </label>

            <button type="submit" className="btn-primary sm:col-span-2 sm:w-fit" data-cursor="button">
              Submit Interest Form
            </button>
          </form>

          {submitted && (
            <p className="mt-4 rounded-xl border border-gGreen/35 bg-gGreen/10 px-4 py-3 text-sm text-gGreen">
              Thanks for reaching out. The GDG MCKVIE team will connect with you soon.
            </p>
          )}
        </div>
      </SectionReveal>
    </div>
  );
}

export default JoinPage;
