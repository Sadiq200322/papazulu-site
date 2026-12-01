import { createFileRoute } from "@tanstack/react-router";
import { videos } from "@/lib/content";
import { PageHero, JsonLd } from "@/components/site/shell";
import { VideoTheater } from "@/components/site/video-theater";

export const Route = createFileRoute("/ritual-videos")({
  head: () => ({
    meta: [
      { title: "Ritual Videos · Papa Zulu" },
      {
        name: "description",
        content:
          "Watch Papa Zulu’s ritual recordings: love spell, court case, cleansing, and the rest. Large player, playlist, fullscreen.",
      },
    ],
  }),
  component: VideosPage,
});

function VideosPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoGallery",
    name: "Papa Zulu ritual videos",
    description: "Recorded spell-casting sessions by Papa Zulu.",
    video: videos.map((video) => ({
      "@type": "VideoObject",
      name: video.title,
      contentUrl: video.src,
      thumbnailUrl: "/media/brand.jpg",
      description: `${video.title} recorded by Papa Zulu.`,
    })),
  };

  return (
    <main>
      <JsonLd data={schema} />
      <PageHero
        kicker="Ritual videos"
        title="The sessions, at the size they deserve."
        lede="Beware of scammers using these recordings to impersonate Papa Zulu. Every ritual is done on a video call. He states results reflect within 2–3 days, and the fee is refunded if there is no result. Use the arrows to move through the archive."
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <VideoTheater videos={videos} />
        <p className="mt-4 text-xs leading-5 text-clay">
          Recordings play from Papa Zulu’s own files. Give a slow connection a moment on the first frame.
          Headphones help. Nothing here autoplays with sound.
        </p>
      </div>
    </main>
  );
}
