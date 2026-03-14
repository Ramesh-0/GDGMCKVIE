import { useTheme } from "../context/ThemeContext";

function BackgroundEffects() {
  const { isLight } = useTheme();

  const particles = [
    { id: "p1", top: "14%", left: "8%", delay: "0s", duration: "9s" },
    { id: "p2", top: "28%", left: "78%", delay: "0.7s", duration: "10.5s" },
    { id: "p3", top: "48%", left: "14%", delay: "1.2s", duration: "11s" },
    { id: "p4", top: "66%", left: "84%", delay: "1.7s", duration: "8.8s" },
    { id: "p5", top: "82%", left: "32%", delay: "0.3s", duration: "12s" },
    { id: "p6", top: "36%", left: "56%", delay: "1s", duration: "10.2s" },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className={`absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full blur-3xl ${isLight ? "bg-gBlue/14" : "bg-gBlue/22"}`} />
      <div className={`absolute right-[-120px] top-[28%] h-[340px] w-[340px] rounded-full blur-3xl ${isLight ? "bg-gRed/12" : "bg-gRed/20"}`} />
      <div className={`absolute -left-16 bottom-16 h-[280px] w-[280px] rounded-full blur-3xl ${isLight ? "bg-gGreen/12" : "bg-gGreen/20"}`} />
      <div className={`absolute left-[20%] top-[56%] h-[240px] w-[240px] rounded-full blur-3xl ${isLight ? "bg-gYellow/12" : "bg-gYellow/20"}`} />

      <div className="hero-grid-motion absolute inset-0 opacity-20" />

      {particles.map((particle) => (
        <span
          key={particle.id}
          className="ambient-particle"
          style={{
            top: particle.top,
            left: particle.left,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
          }}
        />
      ))}

      <div
        className={`absolute inset-0 ${
          isLight
            ? "bg-gradient-to-b from-white/0 via-white/28 to-slate-100/60"
            : "bg-gradient-to-b from-midnight/0 via-midnight/70 to-midnight"
        }`}
      />
    </div>
  );
}

export default BackgroundEffects;
