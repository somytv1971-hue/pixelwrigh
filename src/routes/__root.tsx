import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Cursor } from "@/components/site/Cursor";
import { PageTransition } from "@/components/site/Motion";
import { Toaster } from "@/components/ui/sonner";
import { site } from "@/lib/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="display-xl text-gradient text-7xl">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="bg-ink inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-ink-foreground"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        {error?.message && (
          <p className="mt-3 rounded-lg bg-destructive/10 p-2 text-xs font-mono text-destructive">
            {error.message}
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="bg-ink inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-ink-foreground"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${site.name} — ${site.tagline}` },
      {
        name: "description",
        content:
          "Md Radyan is a digital design and development studio building websites, e-commerce, SaaS products and AI automation.",
      },
      { name: "author", content: site.name },
      { name: "google-site-verification", content: "jeWFAVQi7kz9JS2WXf8eMeGrxl8WndF1yKBpqFg2hDY" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/pixelwright.png", type: "image/png" },
      { rel: "icon", href: "/pixelwright.svg", type: "image/svg+xml" },
      { rel: "shortcut icon", href: "/pixelwright.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/pixelwright.png" },
      { rel: "alternate icon", href: "/pixelwright.ico", type: "image/x-icon" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "dns-prefetch", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="jeWFAVQi7kz9JS2WXf8eMeGrxl8WndF1yKBpqFg2hDY" />
        <title>Md Radyan — Web Development, SaaS &amp; AI Automation</title>
        <link rel="icon" type="image/png" href="/pixelwright.png" />
        <link rel="icon" type="image/svg+xml" href="/pixelwright.svg" />
        <link rel="shortcut icon" type="image/png" href="/pixelwright.png" />
        <link rel="apple-touch-icon" href="/pixelwright.png" />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const bare = pathname.startsWith("/admin") || pathname.startsWith("/auth");

  useEffect(() => {
    // Ensure active favicon is set to pixelwright icon in browser DOM
    try {
      const existingIcons = document.querySelectorAll("link[rel*='icon']");
      existingIcons.forEach((el) => el.remove());

      const pngIcon = document.createElement("link");
      pngIcon.rel = "icon";
      pngIcon.type = "image/png";
      pngIcon.href = "/pixelwright.png";
      document.head.appendChild(pngIcon);

      const shortcutIcon = document.createElement("link");
      shortcutIcon.rel = "shortcut icon";
      shortcutIcon.href = "/pixelwright.png";
      document.head.appendChild(shortcutIcon);

      const appleIcon = document.createElement("link");
      appleIcon.rel = "apple-touch-icon";
      appleIcon.href = "/pixelwright.png";
      document.head.appendChild(appleIcon);
    } catch {
      // ignore
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Cursor />
      {!bare && <PageTransition routeKey={pathname} />}
      {!bare && <Navbar />}
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      {!bare && <Footer />}
      <Toaster position="top-center" />
    </QueryClientProvider>
  );
}
