import { useEffect, useRef, useState } from "react";
import { Maximize, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import type { VideoItem } from "@/lib/content";
import { cn } from "@/lib/cn";

export function VideoTheater({ videos, start = 0 }: { videos: VideoItem[]; start?: number }) {
  const [index, setIndex] = useState(start);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const current = videos[index];

  useEffect(() => {
    setFailed(false);
    const node = videoRef.current;
    if (!node) return;
    node.load();
  }, [index]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key === "ArrowRight") setIndex((value) => (value + 1) % videos.length);
      if (event.key === "ArrowLeft") setIndex((value) => (value - 1 + videos.length) % videos.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [videos.length]);

  function go(next: number) {
    setIndex((next + videos.length) % videos.length);
  }

  async function fullscreen() {
    const node = stageRef.current;
    if (!node) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    await node.requestFullscreen();
  }

  if (!current) return null;

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div ref={stageRef} className="bg-ink-2">
        <div className="relative aspect-video bg-black">
          <video
            key={current.id}
            ref={videoRef}
            className="h-full w-full bg-black object-contain"
            controls
            playsInline
            preload="metadata"
            poster="/media/brand.jpg"
            aria-label={current.title}
            onError={() => setFailed(true)}
          >
            <source src={current.src} type="video/mp4" />
          </video>
          {failed ? (
            <div className="absolute inset-0 flex items-end bg-ink/80 p-4">
              <p className="text-sm text-ivory">
                This recording did not load. It is hosted with Papa Zulu’s original files — try the next
                session, or refresh.
              </p>
            </div>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
          <div>
            <p className="font-display text-2xl leading-none">{current.title}</p>
            <p className="mt-1 text-xs text-clay">
              {index + 1} of {videos.length}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <StageButton label="Previous ritual" onClick={() => go(index - 1)}>
              <SkipBack className="size-4" />
            </StageButton>
            <StageButton
              label="Play or pause"
              onClick={() => {
                const node = videoRef.current;
                if (!node) return;
                if (node.paused) void node.play();
                else node.pause();
              }}
            >
              <Play className="size-4" />
              <Pause className="sr-only size-4" />
            </StageButton>
            <StageButton label="Next ritual" onClick={() => go(index + 1)}>
              <SkipForward className="size-4" />
            </StageButton>
            <StageButton label="Fullscreen" onClick={() => void fullscreen()}>
              <Maximize className="size-4" />
            </StageButton>
          </div>
        </div>
      </div>
      <aside className="border border-line bg-panel lg:max-h-[640px] lg:overflow-y-auto" aria-label="Ritual playlist">
        <p className="border-b border-line px-4 py-3 text-xs tracking-[0.22em] text-gold uppercase">
          Recorded sessions
        </p>
        <ol>
          {videos.map((video, videoIndex) => (
            <li key={video.id}>
              <button
                type="button"
                onClick={() => setIndex(videoIndex)}
                className={cn(
                  "flex w-full items-center gap-3 border-b border-line px-3 py-3 text-left hover:bg-ink",
                  videoIndex === index && "bg-ink",
                )}
                aria-current={videoIndex === index}
              >
                <span className="font-display w-8 text-lg text-gold tabular-nums">
                  {String(videoIndex + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-sm text-ivory">{video.title}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}

function StageButton({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex h-11 w-11 items-center justify-center border border-line text-ivory hover:border-gold hover:text-gold"
    >
      {children}
    </button>
  );
}
