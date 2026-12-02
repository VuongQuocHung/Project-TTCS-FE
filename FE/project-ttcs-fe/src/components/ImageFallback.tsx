"use client";

import { useEffect } from "react";

const FALLBACK_SRC = "/assets/images/loq.jpg";

function applyFallback(img: HTMLImageElement) {
  if (img.dataset.fallbackApplied === "1") return;
  img.dataset.fallbackApplied = "1";
  img.removeAttribute("srcset");
  img.src = FALLBACK_SRC;
}

/**
 * Thay mọi <img> bị lỗi tải (404, host chết...) bằng ảnh mặc định.
 * Sự kiện "error" của <img> không nổi bọt nên lắng nghe ở pha capture.
 */
export function ImageFallback() {
  useEffect(() => {
    const onError = (event: Event) => {
      const target = event.target;
      if (target instanceof HTMLImageElement) applyFallback(target);
    };

    document.addEventListener("error", onError, true);

    // Ảnh đã lỗi trước khi listener được gắn (SSR/hydration)
    document.querySelectorAll("img").forEach((img) => {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) {
        applyFallback(img);
      }
    });

    return () => document.removeEventListener("error", onError, true);
  }, []);

  return null;
}
