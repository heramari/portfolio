import { useEffect, useRef, useState } from "react";
import "./css/preview.css";

export default function PreviewModal({ title, images, onClose }) {
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState({});
  const count = images.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const showPrevious = () => setIndex((i) => (i + count - 1) % count);
  const showNext = () => setIndex((i) => (i + 1) % count);

  const handleKeyDown = (event) => {
    if (count < 2) return;
    if (event.key === "ArrowLeft") showPrevious();
    if (event.key === "ArrowRight") showNext();
  };

  const handleClick = (event) => {
    if (event.target === dialogRef.current) dialogRef.current.close();
  };

  return (
    <dialog
      ref={dialogRef}
      className="preview"
      aria-label={`${title} preview`}
      onClose={onClose}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <div className="preview__box">
        <div className="preview__bar">
          <div>
            <h3 className="preview__title">{title}</h3>
            <p className="preview__count" aria-live="polite">
              Image {index + 1} of {count}
            </p>
          </div>
          <button
            type="button"
            className="preview__close"
            onClick={() => dialogRef.current.close()}
          >
            Close
          </button>
        </div>

        <div className="preview__stage">
          {failed[index] ? (
            <p className="preview__error">
              This image could not be loaded. Check that the file exists in the
              public folder and that the name in Projects.jsx matches exactly.
            </p>
          ) : (
            <img
              className="preview__image"
              src={images[index]}
              alt={`${title}, image ${index + 1} of ${count}`}
              onError={() => setFailed((f) => ({ ...f, [index]: true }))}
            />
          )}

          {count > 1 && (
            <>
              <button
                type="button"
                className="preview__arrow preview__arrow--prev"
                onClick={showPrevious}
                aria-label="Previous image"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" strokeWidth="3" />
                </svg>
              </button>
              <button
                type="button"
                className="preview__arrow preview__arrow--next"
                onClick={showNext}
                aria-label="Next image"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="m9 4 8 8-8 8" fill="none" stroke="currentColor" strokeWidth="3" />
                </svg>
              </button>
            </>
          )}
        </div>

        {count > 1 && (
          <ul className="preview__thumbs">
            {images.map((src, i) => (
              <li key={src}>
                <button
                  type="button"
                  className={`preview__thumb${i === index ? " is-active" : ""}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                >
                  <img src={src} alt="" loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}
