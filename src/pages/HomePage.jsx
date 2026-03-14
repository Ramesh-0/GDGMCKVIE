import { Link } from "react-router-dom";
import { Lightbulb, Rocket, Sparkles, Users2 } from "lucide-react";
import { motion } from "framer-motion";
import HeroSection from "../components/HeroSection";
import SectionReveal from "../components/SectionReveal";
import SectionTitle from "../components/SectionTitle";
import EventCard from "../components/EventCard";
import AnimatedCounter from "../components/AnimatedCounter";
import { events } from "../data/events";

const benefits = [
  {
    title: "Hands-on Learning",
    text: "Level up through practical workshops on web, mobile, cloud, and AI.",
    icon: Lightbulb,
  },
  {
    title: "Build Real Projects",
    text: "Ship products in hackathons and collaborative build sprints.",
    icon: Rocket,
  },
  {
    title: "Strong Developer Network",
    text: "Connect with mentors, alumni, and peers across chapters.",
    icon: Users2,
  },
  {
    title: "Career Growth",
    text: "Grow your profile with open source, talks, and leadership opportunities.",
    icon: Sparkles,
  },
];

const sponsors = [
  "Google for Developers",
  "GitHub Education",
  "Postman Student Experts",
  "MongoDB",
  "JetBrains",
  "Cloud Native Kolkata",
];

const communityStats = [
  { label: "Active Members", value: 450, suffix: "+", accent: "from-gBlue/70 to-gGreen/70" },
  { label: "Events Hosted", value: 70, suffix: "+", accent: "from-gBlue/70 to-gRed/70" },
  { label: "Open Source Contributions", value: 300, suffix: "+", accent: "from-gYellow/70 to-gGreen/70" },
];

function HomePage() {
  const upcomingEvents = events.filter((event) => event.status === "upcoming").slice(0, 3);

  return (
    <div className="space-y-16 pb-12 lg:space-y-24 lg:pb-16">
      <HeroSection />

      <div className="mx-auto w-[92%] max-w-7xl space-y-16 lg:space-y-24">
        {/* About section */}
        <SectionReveal className="section-shell" cursorTheme="blue">
          <SectionTitle
            eyebrow="About GDG"
            title="A Community Where Student Builders Thrive"
            subtitle="GDG On Campus at MCKVIE empowers students to learn cutting-edge tech, build meaningful projects, and collaborate with a vibrant developer ecosystem."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {communityStats.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card interactive-card p-5"
                data-cursor="card"
              >
                <div className={`mb-4 h-1 w-24 rounded-full bg-gradient-to-r ${item.accent}`} />
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{item.label}</p>
                <p className="mt-2 text-3xl font-bold text-white">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </p>
              </motion.div>
            ))}
          </div>
        </SectionReveal>

        {/* Upcoming event spotlight */}
        <SectionReveal className="section-shell" delay={0.1} cursorTheme="green">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              eyebrow="Upcoming Events"
              title="Your Next Builder Milestone"
              subtitle="Discover workshops, coding nights, and hackathons curated for growth."
            />
            <Link to="/events" className="btn-secondary" data-cursor="button">
              View All Events
            </Link>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {upcomingEvents.map((event, idx) => (
              <EventCard key={event.id} event={event} index={idx} />
            ))}
          </div>
        </SectionReveal>

        {/* Why join section */}
        <SectionReveal className="section-shell" delay={0.15} cursorTheme="yellow">
          <SectionTitle
            eyebrow="Why Join"
            title="Grow Faster With The Right Developer Circle"
          />

          <div className="grid gap-4 md:grid-cols-2">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <motion.article
                  key={benefit.title}
                  whileHover={{ y: -5 }}
                  className="glass-card interactive-card group p-5"
                  data-cursor="card"
                >
                  <div className="mb-4 inline-flex rounded-xl border border-white/15 bg-white/5 p-3 text-gBlue transition group-hover:scale-105 group-hover:text-gGreen">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{benefit.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{benefit.text}</p>
                </motion.article>
              );
            })}
          </div>
        </SectionReveal>

        {/* Sponsors and partners */}
        <SectionReveal className="section-shell" delay={0.2} cursorTheme="red">
          <SectionTitle
            eyebrow="Partners"
            title="Backed By Industry & Community Partners"
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sponsors.map((name) => (
              <div
                key={name}
                className="interactive-card rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-4 text-sm font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/[0.06]"
                data-cursor="card"
              >
                {name}
              </div>
            ))}
          </div>
        </SectionReveal>

        <SectionReveal className="section-shell" delay={0.25} cursorTheme="mixed">
          <div className="glass-card interactive-card relative overflow-hidden p-8 text-center sm:p-10" data-cursor="card">
            <div className="absolute inset-0 bg-gradient-to-r from-gBlue/10 via-gGreen/10 to-gYellow/10" />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.24em] text-gYellow">Start Building Today</p>
              <h3 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                Join The Most Active Student Developer Community At MCKVIE
              </h3>
              <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
                Be part of the chapter where innovation, mentorship, and collaboration
                come together every week.
              </p>
              <Link to="/join" className="btn-primary mt-8 inline-flex" data-cursor="button">
                Join GDG MCKVIE
              </Link>
            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}

export default HomePage;
