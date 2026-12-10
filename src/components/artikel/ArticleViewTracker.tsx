"use client";

import { useEffect } from "react";
import { incrementViews } from "@/app/actions";

/**
 * Mencatat pembacaan artikel sekali per sesi di browser tanpa menjadikan seluruh artikel client component.
 */
export default function ArticleViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    const viewKey = `viewed_artikel_${slug}`;
    try {
      if (sessionStorage.getItem(viewKey)) return;
      sessionStorage.setItem(viewKey, "1");
    } catch {
      // Abaikan jika sessionStorage diblokir browser
    }
    incrementViews(slug).catch(console.error);
  }, [slug]);

  return null;
}
