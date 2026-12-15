import { useCallback, useState } from "react";

// A soft red glow that follows the cursor within whatever section spreads
// `handlers` onto itself. GPU-friendly (just a radial-gradient position
// update), purely decorative, and inert for touch/keyboard users (it simply
// never activates without a hovering mouse).
export function useSpotlight(color = "rgba(200,48,44,0.16)", radius = 420) {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [active, setActive] = useState(false);

  const onMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  return {
    handlers: {
      onMouseMove,
      onMouseEnter: () => setActive(true),
      onMouseLeave: () => setActive(false),
    },
    style: {
      background: `radial-gradient(${radius}px circle at ${pos.x}% ${pos.y}%, ${color}, transparent 70%)`,
      opacity: active ? 1 : 0,
    },
  };
}
