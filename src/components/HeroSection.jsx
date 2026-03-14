import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Sparkles } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

const heroStats = [
  { label: "Events This Year", value: 28, suffix: "+" },
  { label: "Active Members", value: 450, suffix: "+" },
  { label: "Hackathons", value: 12, suffix: "" },
  { label: "Open Source PRs", value: 190, suffix: "+" },
];

const floatingSnippets = [
  { id: "s1", text: "const build = () => innovate();", className: "left-4 top-24", delay: 0.2 },
  { id: "s2", text: "npm run community:grow", className: "right-4 top-44", delay: 0.45 },
  { id: "s3", text: "<DevFest mode='campus' />", className: "right-12 bottom-16", delay: 0.6 },
];

function HeroSection() {
  return (
    <section className="relative overflow-hidden" data-cursor-theme="mixed">
      <div className="pointer-events-none absolute inset-0">
        <div className="hero-grid-motion absolute inset-0 opacity-25" />
        <motion.div
          className="absolute -left-16 top-10 h-60 w-60 rounded-full bg-gBlue/20 blur-3xl"
          animate={{ y: [0, -24, 0], x: [0, 10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-110px] top-0 h-72 w-72 rounded-full bg-gRed/16 blur-3xl"
          animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-120px] left-[30%] h-80 w-80 rounded-full bg-gGreen/16 blur-3xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="mx-auto grid w-[92%] max-w-7xl items-center gap-14 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72 }}
          className="relative z-10"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-gBlue/40 bg-gBlue/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-gBlue"
          >
            <Sparkles size={13} className="text-gYellow" /> GDG On Campus - MCKVIE
          </motion.p>

          <h1 className="hero-heading-glow mt-6 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.5 }}
              className="block"
            >
              <span className="text-white">Build.</span>{" "}
              <span className="bg-gradient-to-r from-gBlue to-gGreen bg-clip-text text-transparent">Learn.</span>{" "}
              <span className="bg-gradient-to-r from-gYellow to-gRed bg-clip-text text-transparent">Connect.</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.52 }}
              className="gradient-text-animated mt-2 block"
            >
              Code The Future Together.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.52 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            Join a thriving student developer chapter where workshops, hackathons,
            and community-led sessions help you ship projects and grow your career.
          </motion.p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/join" className="btn-primary" data-cursor="button">
              Join Community
              <ArrowRight size={16} />
            </Link>
            <Link to="/events" className="btn-secondary" data-cursor="button">
              <CalendarCheck size={16} />
              Explore Events
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10"
        >
          {floatingSnippets.map((snippet) => (
            <motion.div
              key={snippet.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: [0.35, 0.75, 0.35], y: [0, -6, 0] }}
              transition={{ duration: 5.2, delay: snippet.delay, repeat: Infinity, ease: "easeInOut" }}
              className={`pointer-events-none absolute hidden rounded-xl border border-white/10 bg-slateDeep/60 px-3 py-2 text-[11px] text-slate-300 lg:block ${snippet.className}`}
            >
              {snippet.text}
            </motion.div>
          ))}

          <div className="glass-card interactive-card relative overflow-hidden p-5" data-cursor="card">
            <div className="pointer-events-none absolute inset-0">
              <span className="line-pulse left-10 right-10 top-20" />
              <span className="line-pulse left-14 right-16 top-40 [animation-delay:0.6s]" />
              <span className="line-pulse left-12 right-12 bottom-16 [animation-delay:1.2s]" />
              <span className="dev-node left-10 top-16" />
              <span className="dev-node right-12 top-36 [animation-delay:0.45s]" />
              <span className="dev-node left-1/3 bottom-14 [animation-delay:0.85s]" />
            </div>

            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-gRed" />
              <span className="h-2.5 w-2.5 rounded-full bg-gYellow" />
              <span className="h-2.5 w-2.5 rounded-full bg-gGreen" />
              <p className="ml-auto text-xs text-slate-400">gdg://mckvie.terminal</p>
            </div>

            <div className="mt-5 space-y-3 text-sm text-slate-300">
              <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}>
                <span className="text-gGreen">$</span> init gdg-mckvie
              </motion.p>
              <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.44 }}>
                <span className="text-gBlue">{">"}</span> community ready <span className="text-gGreen">✓</span>
              </motion.p>
              <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.53 }}>
                <span className="text-gYellow">{">"}</span> workshop engine: active
              </motion.p>
              <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.62 }}>
                <span className="text-gRed">{">"}</span> hackathon mode: online
              </motion.p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {heroStats.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.35 + idx * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-3"
                >
                  <p className="text-xs text-slate-400">{item.label}</p>
                  <p className="mt-1 text-xl font-bold text-white">
                    <AnimatedCounter value={item.value} suffix={item.suffix} />
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="ambient-particle left-5 top-10" />
          <div className="ambient-particle right-8 top-16 [animation-delay:0.6s]" />
          <div className="ambient-particle bottom-10 left-1/2 [animation-delay:1.1s]" />
          <div className="absolute -right-6 -top-6 h-24 w-24 animate-float rounded-full bg-gBlue/25 blur-2xl" />
          <div className="absolute -bottom-6 -left-6 h-24 w-24 animate-float rounded-full bg-gYellow/20 blur-2xl [animation-delay:1.2s]" />
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
