import { useRef } from "react";
import useScrollProgress from "../hooks/useScrollProgress";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// An image that drifts more slowly than the page as you scroll, inside a
// fixed frame. `strength` is the total travel in pixels.
function ParallaxImage({ src, alt, className = "", strength = 80 }) {
  const frameRef = useRef(null);
  const progress = useScrollProgress(frameRef);

  const offset = prefersReducedMotion() ? 0 : (progress - 0.5) * strength;

  return (
    <div ref={frameRef} className={`parallax-frame ${className}`.trim()}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{
          transform: `translate3d(0, ${offset}px, 0) scale(1.18)`,
        }}
      />
    </div>
  );
}

export default ParallaxImage;
