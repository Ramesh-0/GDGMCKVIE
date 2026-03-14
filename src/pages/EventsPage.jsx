import { useMemo, useState } from "react";
import { CalendarRange } from "lucide-react";
import SectionReveal from "../components/SectionReveal";
import SectionTitle from "../components/SectionTitle";
import EventCard from "../components/EventCard";
import { events } from "../data/events";

function EventsPage() {
  const [filter, setFilter] = useState("upcoming");

  const filteredEvents = useMemo(() => {
    const list = events.filter((item) => item.status === filter);

    return list.sort((a, b) => {
      const aDate = new Date(a.date).getTime();
      const bDate = new Date(b.date).getTime();

      if (filter === "upcoming") {
        return aDate - bDate;
      }

      return bDate - aDate;
    });
  }, [filter]);

  return (
    <div className="mx-auto w-[92%] max-w-7xl pb-14">
      <SectionReveal className="section-shell" cursorTheme="green">
        <SectionTitle
          eyebrow="Events"
          title="Workshops, Hackathons, And Community Sprints"
          subtitle="Switch between upcoming and past events. Every card includes context, venue, and quick registration access."
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-2xl border border-white/12 bg-white/[0.03] p-1">
            {[
              { id: "upcoming", label: "Upcoming" },
              { id: "past", label: "Past" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                  filter === item.id
                    ? "bg-gradient-to-r from-gBlue via-gGreen to-gYellow text-midnight"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
                data-cursor="button"
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="inline-flex items-center gap-2 text-sm text-slate-300">
            <CalendarRange size={16} className="text-gYellow" />
            {filteredEvents.length} event{filteredEvents.length > 1 ? "s" : ""} in this view
          </p>
        </div>
      </SectionReveal>

      <SectionReveal className="section-shell mt-8" delay={0.1} cursorTheme="blue">
        {/* Masonry layout keeps this page visually distinct from standard event grids */}
        <div className="columns-1 gap-6 md:columns-2 xl:columns-3">
          {filteredEvents.map((event, idx) => (
            <div key={event.id} className="mb-6 break-inside-avoid">
              <EventCard event={event} index={idx} />
            </div>
          ))}
        </div>
      </SectionReveal>
    </div>
  );
}

export default EventsPage;
