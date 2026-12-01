import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { PhotoItem } from "@/lib/content";

export function PhotoGrid({ photos }: { photos: PhotoItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") setOpen((value) => (value === null ? value : (value + 1) % photos.length));
      if (event.key === "ArrowLeft")
        setOpen((value) => (value === null ? value : (value - 1 + photos.length) % photos.length));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, photos.length]);

  const active = open === null ? null : photos[open];

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
        {photos.map((photo, index) => (
          <li key={photo.src} className={index % 5 === 0 ? "col-span-2 md:col-span-1" : ""}>
            <button
              type="button"
              onClick={() => setOpen(index)}
              className="group block w-full text-left"
            >
              <span className="block aspect-[4/5] overflow-hidden border border-line bg-panel">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </span>
              <span className="mt-2 block text-xs tracking-wide text-clay">{photo.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      {active && open !== null ? (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-ink/95"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <p className="text-sm text-ivory-dim">
              {open + 1} / {photos.length} · {active.caption}
            </p>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center border border-line"
              aria-label="Close photograph"
              onClick={() => setOpen(null)}
            >
              <X className="size-5" />
            </button>
          </div>
          <button
            type="button"
            className="flex min-h-0 flex-1 items-center justify-center px-4 pb-6"
            onClick={() => setOpen((open + 1) % photos.length)}
            aria-label="Next photograph"
          >
            <img src={active.src} alt={active.alt} className="max-h-full max-w-full object-contain" />
          </button>
        </div>
      ) : null}
    </>
  );
}
