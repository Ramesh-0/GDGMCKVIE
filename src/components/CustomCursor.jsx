import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "../context/ThemeContext";

const cursorThemes = {
  blue: "66,133,244",
  green: "52,168,83",
  red: "234,67,53",
  yellow: "251,188,5",
  mixed: "87,146,181",
};

function CustomCursor() {
  const { isLight } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState("default");
  const [theme, setTheme] = useState("blue");
  const variantRef = useRef("default");
  const themeRef = useRef("blue");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const smoothX = useSpring(x, { stiffness: 420, damping: 38, mass: 0.3 });
  const smoothY = useSpring(y, { stiffness: 420, damping: 38, mass: 0.3 });

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const media = window.matchMedia("(pointer:fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEnabled(media.matches && !reduced.matches);
    };

    update();
    media.addEventListener("change", update);
    reduced.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("cursor-custom");
      return undefined;
    }

    document.body.classList.add("cursor-custom");

    const setCursorVariant = (nextVariant) => {
      if (variantRef.current !== nextVariant) {
        variantRef.current = nextVariant;
        setVariant(nextVariant);
      }
    };

    const setCursorTheme = (nextTheme) => {
      if (themeRef.current !== nextTheme) {
        themeRef.current = nextTheme;
        setTheme(nextTheme);
      }
    };

    const handleMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);

      const target = event.target instanceof Element ? event.target : null;
      const themedSection = target?.closest("[data-cursor-theme]");
      const nextTheme = themedSection?.getAttribute("data-cursor-theme") || "blue";

      setCursorTheme(nextTheme in cursorThemes ? nextTheme : "blue");

      if (target?.closest("[data-cursor='button'], .btn-primary, .btn-secondary, button")) {
        setCursorVariant("button");
        return;
      }

      if (target?.closest("[data-cursor='card']")) {
        setCursorVariant("card");
        return;
      }

      if (target?.closest("a")) {
        setCursorVariant("link");
        return;
      }

      setCursorVariant("default");
    };

    const handleLeave = () => {
      setCursorVariant("default");
      x.set(-120);
      y.set(-120);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerleave", handleLeave);

    return () => {
      document.body.classList.remove("cursor-custom");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, [enabled, x, y]);

  const size = useMemo(() => {
    if (variant === "button") {
      return 34;
    }

    if (variant === "card") {
      return 48;
    }

    if (variant === "link") {
      return 30;
    }

    return 24;
  }, [variant]);

  const activeTheme = cursorThemes[theme] || cursorThemes.blue;

  const outerStyles = useMemo(() => {
    const defaultBg = `radial-gradient(circle, rgba(${activeTheme}, ${isLight ? 0.24 : 0.3}) 0%, rgba(${activeTheme}, 0) 72%)`;

    if (variant === "card") {
      return {
        background: "transparent",
        border: `1px solid rgba(${activeTheme}, ${isLight ? 0.38 : 0.52})`,
        boxShadow: `0 0 0 4px rgba(${activeTheme}, ${isLight ? 0.12 : 0.18}), 0 0 30px rgba(${activeTheme}, ${isLight ? 0.2 : 0.32})`,
      };
    }

    if (variant === "button") {
      return {
        background: defaultBg,
        border: `1px solid rgba(${activeTheme}, ${isLight ? 0.42 : 0.52})`,
        boxShadow: `0 0 18px rgba(${activeTheme}, ${isLight ? 0.25 : 0.35})`,
      };
    }

    return {
      background: defaultBg,
      border: `1px solid ${isLight ? "rgba(17,24,39,0.24)" : "rgba(255,255,255,0.16)"}`,
      boxShadow: `0 0 16px rgba(${activeTheme}, ${isLight ? 0.14 : 0.25})`,
    };
  }, [activeTheme, isLight, variant]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          x: smoothX,
          y: smoothY,
          width: size,
          height: size,
          ...outerStyles,
        }}
        animate={{
          scale: variant === "button" ? 1.08 : variant === "card" ? 1.12 : 1,
          opacity: variant === "default" ? 0.95 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          x: smoothX,
          y: smoothY,
          backgroundColor: isLight ? "#111827" : "#ffffff",
        }}
        animate={{
          opacity: variant === "card" ? 0.45 : 0.75,
          scale: variant === "button" ? 1.2 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}

export default CustomCursor;
