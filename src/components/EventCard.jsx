import { CalendarDays, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import useMagneticTilt from "../hooks/useMagneticTilt";

const accentCycle = [
  { name: "blue", rgb: "66, 133, 244" },
  { name: "green", rgb: "52, 168, 83" },
  { name: "yellow", rgb: "251, 188, 5" },
  { name: "red", rgb: "234, 67, 53" },
];

function formatDate(input) {
  return new Date(input).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function EventCard({ event, index = 0 }) {
  const { style, handlers } = useMagneticTilt({ maxTilt: 5.5, maxShift: 6 });
  const accent = accentCycle[index % accentCycle.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, scale: 1.02 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      className="event-card interactive-card group relative overflow-hidden rounded-3xl border"
      style={{
        ...style,
        "--event-accent-rgb": accent.rgb,
        "--card-hover-rgb": accent.rgb,
      }}
      {...handlers}
      data-cursor="card"
      data-cursor-theme={accent.name}
    >
      <span className="event-card-topline" />
      <span className="event-card-outline" />
      <span className="event-card-corner" />

      <div className="relative h-52 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="event-tag absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold">
          {event.tag}
        </span>
      </div>

      <div className="space-y-3 p-5">
        <h3 className="text-xl font-semibold text-white">{event.title}</h3>
        <p className="text-sm leading-relaxed text-slate-300">{event.description}</p>

        <div className="flex flex-wrap gap-4 text-xs text-slate-300">
          <p className="inline-flex items-center gap-2">
            <CalendarDays size={14} style={{ color: `rgba(${accent.rgb}, 0.92)` }} /> {formatDate(event.date)}
          </p>
          <p className="inline-flex items-center gap-2">
            <MapPin size={14} style={{ color: `rgba(${accent.rgb}, 0.72)` }} /> {event.location}
          </p>
        </div>

        <button
          type="button"
          className="btn-primary mt-2"
          data-cursor="button"
        >
          Register
        </button>
      </div>
    </motion.article>
  );
}

export default EventCard;
