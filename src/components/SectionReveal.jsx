import { motion } from "framer-motion";

function SectionReveal({ children, className = "", delay = 0, cursorTheme = "blue" }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
      data-cursor-theme={cursorTheme}
    >
      {children}
    </motion.section>
  );
}

export default SectionReveal;
