"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

type WindowWithIdleCallback = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

export default function GoogleAnalytics() {
  const pathname = usePathname();
  const [shouldLoad, setShouldLoad] = useState(false);

  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    if (isAdmin || shouldLoad) return;

    const win = window as WindowWithIdleCallback;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    let idleId: number | undefined;
    const events: Array<keyof WindowEventMap> = [
      "pointerdown",
      "keydown",
      "scroll",
      "touchstart",
    ];

    const cleanup = () => {
      if (timerId !== undefined) {
        clearTimeout(timerId);
        timerId = undefined;
      }
      if (idleId !== undefined && win.cancelIdleCallback) {
        win.cancelIdleCallback(idleId);
        idleId = undefined;
      }
      for (const eventName of events) {
        window.removeEventListener(eventName, enableAnalytics);
      }
    };

    const enableAnalytics = () => {
      cleanup();
      setShouldLoad(true);
    };

    for (const eventName of events) {
      window.addEventListener(eventName, enableAnalytics, {
        passive: true,
        once: true,
      });
    }

    timerId = setTimeout(() => {
      if (win.requestIdleCallback) {
        idleId = win.requestIdleCallback(enableAnalytics, { timeout: 2000 });
      } else {
        enableAnalytics();
      }
    }, 8000);

    return cleanup;
  }, [isAdmin, shouldLoad]);

  // Jangan tampilkan skrip di halaman admin atau sebelum interaksi / timeout
  if (isAdmin || !shouldLoad) {
    return null;
  }

  return (
    <>
      <Script
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-W87TWMQ12J"
        strategy="lazyOnload"
      />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-W87TWMQ12J');
        `}
      </Script>
    </>
  );
}
