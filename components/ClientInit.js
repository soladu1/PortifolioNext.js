"use client";

import { useEffect } from "react";

export default function ClientInit() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Remove any lingering preloader element that may block the UI
    try {
      const preloader = document.getElementById("preloader");
      if (preloader) preloader.remove();
    } catch (e) {
      // ignore
    }

    if (document.readyState === "complete") {
      setTimeout(() => {
        window.dispatchEvent(new Event("load"));
      }, 50);
    }
  }, []);

  return null;
}
