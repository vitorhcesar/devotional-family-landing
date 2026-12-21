import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { flushSync } from "react-dom";
import { cn } from "../lib/cn";
import { IconClose } from "./Icons";

export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const SWIPE_PX = 48;
const SHEET_CLOSE_MS = 240;

let lockedScrollY = 0;
let scrollLockCount = 0;

function prefersReducedMotion() {
  return !document.documentElement.classList.contains("motion");
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 767px)").matches;
}

function lockPageScroll() {
  if (scrollLockCount === 0) {
    lockedScrollY = window.scrollY;
    document.documentElement.classList.add("gallery-open");
    document.body.style.top = `-${lockedScrollY}px`;
  }
  scrollLockCount += 1;
}

function unlockPageScroll() {
  if (scrollLockCount === 0) return;
  scrollLockCount -= 1;
  if (scrollLockCount > 0) return;
  document.documentElement.classList.remove("gallery-open");
  document.body.style.top = "";
  window.scrollTo({ top: lockedScrollY, behavior: "instant" });
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {direction === "left" ? <path d="M15 5 8 12l7 7" /> : <path d="m9 5 7 7-7 7" />}
    </svg>
  );
}

export function Gallery({ shots, className }: { shots: readonly Shot[]; className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dragRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const closeTimerRef = useRef<number>(0);
  const [index, setIndex] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [closing, setClosing] = useState(false);
  const scrollLockedRef = useRef(false);
  const titleId = useId();
  const statusId = useId();
  const active = index != null ? shots[index] : null;
  const lastIndex = shots.length - 1;

  function open(next: number) {
    window.clearTimeout(closeTimerRef.current);
    if (!scrollLockedRef.current) {
      lockPageScroll();
      scrollLockedRef.current = true;
    }
    flushSync(() => {
      setIndex(next);
      setClosing(false);
      setReady(false);
    });
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    requestAnimationFrame(() => {
      setReady(true);
      closeRef.current?.focus({ preventScroll: true });
    });
  }

  function finishClose() {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setClosing(false);
    setReady(false);
  }

  function close() {
    const dialog = dialogRef.current;
    if (!dialog?.open || closing) return;
    if (prefersReducedMotion() || !isMobileViewport()) {
      finishClose();
      return;
    }
    setClosing(true);
    closeTimerRef.current = window.setTimeout(finishClose, SHEET_CLOSE_MS);
  }

  function step(delta: number) {
    setIndex((current) => {
      if (current == null) return current;
      const next = current + delta;
      if (next < 0 || next >= shots.length) return current;
      return next;
    });
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    function preventTouchScroll(event: TouchEvent) {
      if (dialog?.open) event.preventDefault();
    }

    dialog.addEventListener("touchmove", preventTouchScroll, { passive: false });
    return () => {
      dialog.removeEventListener("touchmove", preventTouchScroll);
      window.clearTimeout(closeTimerRef.current);
      if (scrollLockedRef.current) {
        unlockPageScroll();
        scrollLockedRef.current = false;
      }
    };
  }, []);

  useEffect(() => {
    if (index == null) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      } else if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, shots.length]);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("button")) return;
    dragRef.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const start = dragRef.current;
    dragRef.current = null;
    if (!start || start.pointerId !== event.pointerId) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (Math.abs(dx) >= SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      step(dx < 0 ? 1 : -1);
      return;
    }

    if (isMobileViewport() && dy >= 72 && Math.abs(dy) > Math.abs(dx)) {
      close();
    }
  }

  return (
    <>
      <ul className={cn("grid grid-cols-2 gap-3 sm:gap-4", className)}>
        {shots.map((shot, i) => (
          <li key={shot.src}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Ampliar imagem: ${shot.alt}`}
              className="w-full overflow-hidden rounded-[1.4rem] bg-white shadow-[0_14px_34px_rgba(28,36,51,0.12)] transition-transform hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <img
                src={shot.src}
                alt=""
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={statusId}
        className={cn("gallery-dialog text-white", ready && "is-ready", closing && "is-closing")}
        onClose={() => {
          window.clearTimeout(closeTimerRef.current);
          setIndex(null);
          setReady(false);
          setClosing(false);
          if (scrollLockedRef.current) {
            unlockPageScroll();
            scrollLockedRef.current = false;
          }
        }}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {active && index != null ? (
          <div
            className="gallery-frame"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              dragRef.current = null;
            }}
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <div className="gallery-sheet">
              <div className="gallery-handle" aria-hidden="true" />

              <div className="gallery-toolbar">
                <p id={statusId} className="gallery-count" aria-live="polite">
                  {index + 1} / {shots.length}
                </p>
                <h3 id={titleId} className="sr-only">
                  {active.alt}
                </h3>
                <button
                  ref={closeRef}
                  type="button"
                  className="gallery-icon-btn"
                  aria-label="Fechar"
                  onClick={close}
                >
                  <IconClose className="size-5" />
                </button>
              </div>

              <div className="gallery-stage">
                <button
                  type="button"
                  className="gallery-nav gallery-nav-prev"
                  aria-label="Página anterior"
                  onClick={() => step(-1)}
                  disabled={index === 0}
                >
                  <Chevron direction="left" />
                </button>

                <div className="gallery-viewport" aria-roledescription="carrossel">
                  <div
                    className="gallery-track"
                    style={{ transform: `translateX(-${index * 100}%)` }}
                  >
                    {shots.map((shot, i) => (
                      <figure
                        key={shot.src}
                        className="gallery-slide"
                        aria-hidden={i !== index}
                      >
                        <img
                          src={shot.src}
                          alt={i === index ? shot.alt : ""}
                          width={shot.width}
                          height={shot.height}
                          draggable={false}
                          className="gallery-image"
                        />
                      </figure>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="gallery-nav gallery-nav-next"
                  aria-label="Próxima página"
                  onClick={() => step(1)}
                  disabled={index === lastIndex}
                >
                  <Chevron direction="right" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
