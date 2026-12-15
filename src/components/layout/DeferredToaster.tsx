"use client";

import { type ComponentType, useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import type { ToasterProps } from "react-hot-toast";

export default function DeferredToaster() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [ToasterComp, setToasterComp] = useState<ComponentType<ToasterProps> | null>(null);

  const message = searchParams.get("message");
  const needsToaster =
    pathname.startsWith("/admin") || pathname === "/kontak" || Boolean(message);

  useEffect(() => {
    if (!needsToaster) return;

    let cancelled = false;

    import("react-hot-toast").then((mod) => {
      if (cancelled) return;
      setToasterComp(() => mod.Toaster);

      if (message) {
        mod.default.success(message);
        window.history.replaceState(null, "", window.location.pathname);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [needsToaster, message]);

  if (!ToasterComp) {
    return null;
  }

  return (
    <ToasterComp
      position="top-center"
      containerStyle={{ zIndex: 99999 }}
      toastOptions={{
        duration: 4000,
        style: {
          borderRadius: "14px",
          background: "#0f172a",
          color: "#ffffff",
          fontSize: "14px",
          fontWeight: "600",
          padding: "12px 20px",
          boxShadow:
            "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.2)",
        },
        success: {
          iconTheme: {
            primary: "#10b981",
            secondary: "#ffffff",
          },
        },
        error: {
          iconTheme: {
            primary: "#ef4444",
            secondary: "#ffffff",
          },
        },
      }}
    />
  );
}
