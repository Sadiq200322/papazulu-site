import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { Shell } from "@/components/site/shell";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Papa Zulu · A Great Spiritualist" },
      { name: "description", content: "Papa Zulu, a spiritualist for love, protection, cleansing, and prosperity. Rituals on video call. Adults only." },
      { name: "theme-color", content: "#100c0a" },
      { name: "author", content: "Papa Zulu" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  shellComponent: RootShell,
  component: () => (
    <Shell>
      <Outlet />
    </Shell>
  ),
  notFoundComponent: () => (
    <main className="mx-auto max-w-3xl px-4 py-24">
      <p className="text-xs tracking-[0.28em] text-gold uppercase">Missing page</p>
      <h1 className="font-display mt-3 text-5xl">This path is not on the site.</h1>
      <p className="mt-4 text-ivory-dim">
        The old WordPress links were messy. Start from services, or write Papa Zulu directly.
      </p>
    </main>
  ),
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>{children}</AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
