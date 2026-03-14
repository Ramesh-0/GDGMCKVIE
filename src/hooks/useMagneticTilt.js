import { useMotionValue, useSpring } from "framer-motion";

const springConfig = {
  stiffness: 190,
  damping: 19,
  mass: 0.45,
};

function useMagneticTilt({ maxTilt = 5, maxShift = 5 } = {}) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const translateX = useMotionValue(0);
  const translateY = useMotionValue(0);

  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);
  const springX = useSpring(translateX, springConfig);
  const springY = useSpring(translateY, springConfig);

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    rotateY.set((x - 0.5) * (maxTilt * 2));
    rotateX.set((0.5 - y) * (maxTilt * 2));

    translateX.set((x - 0.5) * (maxShift * 2));
    translateY.set((y - 0.5) * (maxShift * 2));

    event.currentTarget.style.setProperty("--spot-x", `${(x * 100).toFixed(2)}%`);
    event.currentTarget.style.setProperty("--spot-y", `${(y * 100).toFixed(2)}%`);
  };

  const handleLeave = (event) => {
    rotateX.set(0);
    rotateY.set(0);
    translateX.set(0);
    translateY.set(0);
    event.currentTarget.style.setProperty("--spot-x", "50%");
    event.currentTarget.style.setProperty("--spot-y", "50%");
  };

  return {
    style: {
      rotateX: springRotateX,
      rotateY: springRotateY,
      x: springX,
      y: springY,
      transformPerspective: 1000,
    },
    handlers: {
      onMouseMove: handleMove,
      onMouseLeave: handleLeave,
    },
  };
}

export default useMagneticTilt;
