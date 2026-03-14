import { Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import useMagneticTilt from "../hooks/useMagneticTilt";

function TeamCard({ member, accent = "from-gBlue/70 to-gGreen/70" }) {
  const { style, handlers } = useMagneticTilt({ maxTilt: 4.5, maxShift: 5 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="interactive-card group relative overflow-hidden rounded-3xl border border-white/10 bg-slateDeep/75 p-4"
      style={style}
      {...handlers}
      data-cursor="card"
      data-cursor-theme="red"
    >
      <div
        className={`absolute inset-x-0 top-0 h-20 bg-gradient-to-r ${accent} opacity-60 blur-2xl transition group-hover:opacity-90`}
      />
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent}`} />

      <img
        src={member.image}
        alt={member.name}
        loading="lazy"
        className="h-56 w-full rounded-2xl object-cover transition duration-500 group-hover:scale-[1.03]"
      />

      <div className="mt-4">
        <h3 className="text-lg font-semibold text-white">{member.name}</h3>
        <p className="mt-1 text-sm text-slate-300">{member.role}</p>
      </div>

      <div className="mt-4 flex items-center gap-2 text-slate-300">
        <a
          href={member.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label={`${member.name} on LinkedIn`}
          className="rounded-xl border border-white/15 p-2 transition hover:border-white/30 hover:text-white"
          data-cursor="button"
        >
          <Linkedin size={16} />
        </a>
        <a
          href={member.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${member.name} on GitHub`}
          className="rounded-xl border border-white/15 p-2 transition hover:border-white/30 hover:text-white"
          data-cursor="button"
        >
          <Github size={16} />
        </a>
      </div>
    </motion.article>
  );
}

export default TeamCard;
