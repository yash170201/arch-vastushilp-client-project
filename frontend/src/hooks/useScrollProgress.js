import { useEffect, useState } from "react";

const clamp = (value) => Math.min(1, Math.max(0, value));

// Default: 0 when the element's top enters at the bottom of the viewport,
// 1 when its bottom leaves at the top.
function throughViewport(rect, viewportHeight) {
  return (viewportHeight - rect.top) / (viewportHeight + rect.height);
}

// Tracks how far an element has travelled through the viewport (0 to 1).
// `compute` (defined outside the component) can map the position differently.
function useScrollProgress(ref, compute = throughViewport) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const element = ref.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      setProgress(clamp(compute(rect, window.innerHeight)));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, compute]);

  return progress;
}

export default useScrollProgress;
