import { createFileRoute } from "@tanstack/react-router";
import { photos } from "@/lib/content";
import { PageHero } from "@/components/site/shell";
import { PhotoGrid } from "@/components/site/photo-grid";

export const Route = createFileRoute("/ritual-photos")({
  head: () => ({
    meta: [
      { title: "Ritual Photographs · Papa Zulu" },
      {
        name: "description",
        content:
          "Photographs from Papa Zulu’s ritual work: altars, tools, and session stills. Some images are intense. They are his archive, not a stock set.",
      },
    ],
  }),
  component: PhotosPage,
});

function PhotosPage() {
  return (
    <main>
      <PageHero
        kicker="Ritual photographs"
        title="The table, not a collage of stock candles."
        lede="These stills come from Papa Zulu’s own archive. A few show traditional altar work and can be intense — animal materials, smoke, and printed photographs. Open one to view it large. Arrow keys move, Escape closes."
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <PhotoGrid photos={photos} />
      </div>
    </main>
  );
}
