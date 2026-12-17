import { useRef } from "react";
import useScrollProgress from "../hooks/useScrollProgress";

// Starts when the text's top reaches 85% of the viewport height and finishes
// when it reaches 35%, so the whole statement lights up while it is readable.
function readingWindow(rect, viewportHeight) {
  return (viewportHeight * 0.85 - rect.top) / (viewportHeight * 0.5);
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Words light up one by one as the visitor scrolls through the statement.
function ScrollHighlightText({ text, as: Tag = "p", className = "" }) {
  const ref = useRef(null);
  const progress = useScrollProgress(ref, readingWindow);

  const words = text.split(" ");
  const litCount = prefersReducedMotion()
    ? words.length
    : Math.round(progress * words.length);

  return (
    <Tag ref={ref} className={`scroll-highlight ${className}`.trim()}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span
            key={index}
            className={index < litCount ? "word is-lit" : "word"}
          >
            {word}{" "}
          </span>
        ))}
      </span>
    </Tag>
  );
}

export default ScrollHighlightText;
