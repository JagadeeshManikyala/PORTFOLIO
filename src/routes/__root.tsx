import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { PortfolioShell } from "@/components/portfolio";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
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
    // Error reporting removed
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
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
      {
        name: "google-site-verification",
        content: "zUDMnuHm16_c6p7IDf0g2FLDXt1tc1CUfe6USV4qEeI",
      },
      { title: "Nityaranjan Nayak | Software Developer" },
      {
        name: "description",
        content:
          "Portfolio of Nityaranjan Nayak, a Software Developer based in Hyderabad specializing in mobile and web applications, Java Developer.",
      },
      {
        name: "keywords",
        content:
          "Nityaranjan Nayak,Java Developer, React Native Developer, Hyderabad, Software Engineer, Portfolio",
      },
      { name: "author", content: "Nityaranjan Nayak" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Nityaranjan Nayak | Software Developer" },
      {
        property: "og:description",
        content:
          "Portfolio of Nityaranjan Nayak, a Software Developer based in Hyderabad specializing in mobile and web applications, Java Developer.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://nityaranjannayak-portfolio.netlify.app" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Nityaranjan Nayak | Software Developer" },
      {
        name: "twitter:description",
        content:
          "Portfolio of Nityaranjan Nayak, a Software Developer based in Hyderabad specializing in mobile and web applications, Java Developer.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://nityaranjannayak-portfolio.netlify.app" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>N</text></svg>" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Nityaranjan Nayak",
    jobTitle: "Software Developer",
    description:
      "Portfolio of Nityaranjan Nayak, a Software Developer based in Hyderabad specializing in mobile and web applications, Java Developer.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressCountry: "India",
    },
    url: "https://nityaranjannayak-portfolio.netlify.app",
    sameAs: [
      "https://github.com/nityanayak",
      "https://www.linkedin.com/in/nityaranjan-nayak/",
      "https://www.instagram.com/nitya_nayak_02/",
      "https://www.facebook.com/nityaranjan.nayak.96",
    ],
  };

  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <PortfolioShell><Outlet /></PortfolioShell>
    </QueryClientProvider>
  );
}
