import { motion } from "framer-motion";
import SectionReveal from "../components/SectionReveal";
import SectionTitle from "../components/SectionTitle";
import TeamCard from "../components/TeamCard";
import { coreTeam, leadOrganizer, volunteers } from "../data/team";

function TeamPage() {
  return (
    <div className="mx-auto w-[92%] max-w-7xl space-y-12 pb-14">
      <SectionReveal className="section-shell" cursorTheme="red">
        <SectionTitle
          eyebrow="Our Team"
          title="The People Behind GDG MCKVIE"
          subtitle="A diverse team of builders, organizers, and mentors powering campus innovation."
        />

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -6 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="glass-card interactive-card grid gap-6 overflow-hidden p-6 md:grid-cols-[280px_1fr]"
          data-cursor="card"
        >
          <img
            src={leadOrganizer.image}
            alt={leadOrganizer.name}
            loading="lazy"
            className="h-full min-h-[280px] w-full rounded-2xl object-cover"
          />
          <div className="flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.22em] text-gGreen">Lead Organizer</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">{leadOrganizer.name}</h2>
            <p className="mt-2 text-lg text-slate-300">{leadOrganizer.role}</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300">
              {leadOrganizer.tagline}
            </p>
          </div>
        </motion.article>
      </SectionReveal>

      <SectionReveal className="section-shell" delay={0.08} cursorTheme="blue">
        <SectionTitle eyebrow="Core Team" title="Leadership Across Tech, Design, And Community" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {coreTeam.map((member, idx) => (
            <TeamCard
              key={member.name}
              member={member}
              accent={idx % 2 === 0 ? "from-gBlue/70 to-gGreen/70" : "from-gRed/70 to-gYellow/70"}
            />
          ))}
        </div>
      </SectionReveal>

      <SectionReveal className="section-shell" delay={0.14} cursorTheme="green">
        <SectionTitle eyebrow="Volunteers" title="Community Builders In Action" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {volunteers.map((member, idx) => (
            <TeamCard
              key={member.name}
              member={member}
              accent={idx % 2 === 0 ? "from-gYellow/70 to-gGreen/70" : "from-gBlue/70 to-gRed/70"}
            />
          ))}
        </div>
      </SectionReveal>
    </div>
  );
}

export default TeamPage;
