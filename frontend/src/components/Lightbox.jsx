import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import "./Lightbox.css";

const SWIPE_DISTANCE = 50;

// Full-screen photo viewer. Arrow keys / swipe to move, Escape to close.
// `images` is a list of { image, caption } objects.
function Lightbox({ images, index, title, onClose, onChange }) {
  const closeButtonRef = useRef(null);
  const thumbsRef = useRef(null);
  const touchStartX = useRef(null);

  const count = images.length;
  const current = images[index];

  // Keyboard controls
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (count < 2) return;
      if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
      if (e.key === "ArrowRight") onChange((index + 1) % count);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [index, count, onClose, onChange]);

  // Lock page scroll while open and give focus back when closed
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  // Keep the active thumbnail in view
  useEffect(() => {
    thumbsRef.current?.children[index]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [index]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || count < 2) return;

    const distance = e.changedTouches[0].clientX - touchStartX.current;
    if (distance > SWIPE_DISTANCE) onChange((index - 1 + count) % count);
    if (distance < -SWIPE_DISTANCE) onChange((index + 1) % count);
    touchStartX.current = null;
  };

  const stop = (e) => e.stopPropagation();

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} photo gallery`}
      onClick={onClose}
    >
      <div className="lightbox-top" onClick={stop}>
        <span className="lightbox-title">{title}</span>
        <span className="lightbox-counter">
          {index + 1} / {count}
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close gallery"
        >
          <X size={22} />
        </button>
      </div>

      <figure
        className="lightbox-figure"
        onClick={stop}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          key={index}
          src={current.image}
          alt={current.caption || `${title}, photo ${index + 1}`}
        />
        {current.caption && <figcaption>{current.caption}</figcaption>}
      </figure>

      {count > 1 && (
        <>
          <button
            type="button"
            className="lightbox-arrow left"
            onClick={(e) => {
              stop(e);
              onChange((index - 1 + count) % count);
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            type="button"
            className="lightbox-arrow right"
            onClick={(e) => {
              stop(e);
              onChange((index + 1) % count);
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={28} />
          </button>

          <div className="lightbox-thumbs" ref={thumbsRef} onClick={stop}>
            {images.map((item, thumbIndex) => (
              <button
                type="button"
                key={item.id ?? thumbIndex}
                className={thumbIndex === index ? "active" : ""}
                onClick={() => onChange(thumbIndex)}
                aria-label={`Show photo ${thumbIndex + 1}`}
                aria-current={thumbIndex === index}
              >
                <img src={item.image} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Lightbox;
