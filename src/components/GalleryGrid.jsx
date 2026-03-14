import { motion } from "framer-motion";
import useMagneticTilt from "../hooks/useMagneticTilt";

function GalleryTile({ item, idx }) {
  const { style, handlers } = useMagneticTilt({ maxTilt: 3.8, maxShift: 4.2 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: idx * 0.04 }}
      className={`interactive-card group relative overflow-hidden rounded-3xl border border-white/10 ${item.size}`}
      style={style}
      {...handlers}
      data-cursor="card"
      data-cursor-theme="yellow"
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-gYellow">{item.category}</p>
        <p className="mt-1 text-sm font-semibold text-white">{item.title}</p>
      </div>
    </motion.article>
  );
}

function GalleryGrid({ items }) {
  return (
    <div className="grid auto-rows-[180px] grid-cols-1 gap-4 md:grid-cols-3">
      {items.map((item, idx) => (
        <GalleryTile key={item.id} item={item} idx={idx} />
      ))}
    </div>
  );
}

export default GalleryGrid;
