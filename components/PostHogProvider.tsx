"use client";

import { Suspense, useEffect, useState } from "react";
import posthog from "posthog-js";
import { PostHogProvider as PHProvider } from "posthog-js/react";
import { usePathname, useSearchParams } from "next/navigation";

// Reads the URL search params. It sits in its own Suspense boundary so that only
// this tracker renders on the client; the page content stays server-rendered.
function PostHogPageview() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Track pageviews on route changes for Next.js App Router
    if (pathname) {
      let url = window.origin + pathname;
      if (searchParams && searchParams.toString()) {
        url = url + `?${searchParams.toString()}`;
      }
      posthog.capture("$pageview", {
        $current_url: url,
      });
    }
  }, [pathname, searchParams]);

  return null;
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const [posthogLoaded, setPosthogLoaded] = useState(false);

  useEffect(() => {
    // Initialize PostHog only on the client side
    if (typeof window !== "undefined" && process.env.NEXT_PUBLIC_POSTHOG_KEY) {
      posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
        api_host: "/ingest",
        ui_host: "https://us.posthog.com",
        capture_exceptions: true,
        debug: process.env.NODE_ENV === "development",
        loaded: (posthog) => {
          setPosthogLoaded(true);
          if (process.env.NODE_ENV === "development") {
            posthog.debug();
          }
        },
      });
    }
  }, []);

  return (
    <PHProvider client={posthog}>
      {children}
      {posthogLoaded && (
        <Suspense fallback={null}>
          <PostHogPageview />
        </Suspense>
      )}
    </PHProvider>
  );
}
