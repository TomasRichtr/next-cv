"use client";

import {
  usePathname,
} from "next/navigation";
import {
  useEffect,
} from "react";
import {
  Observer,
} from "tailwindcss-intersect/observer";


let flyonuiLoadPromise: Promise<typeof import("flyonui/flyonui")> | null = null;

const loadFlyonUI = () => {
  if (!flyonuiLoadPromise) {
    flyonuiLoadPromise = import("flyonui/flyonui");
  }
  return flyonuiLoadPromise;
};

const runAutoInit = (signal: AbortSignal) => {
  if (typeof window === "undefined") return;
  if (window.HSStaticMethods?.autoInit) {
    try {
      window.HSStaticMethods.autoInit();
    } catch (error) {
      console.error("FlyonUI autoInit failed:", error);
    }
    return;
  }

  let attempts = 0;
  const maxAttempts = 10;
  const interval = setInterval(() => {
    if (signal.aborted) {
      clearInterval(interval);
      return;
    }
    if (window.HSStaticMethods?.autoInit) {
      try {
        window.HSStaticMethods.autoInit();
      } catch (error) {
        console.error("FlyonUI autoInit failed:", error);
      }
      clearInterval(interval);
    } else if (++attempts >= maxAttempts) {
      clearInterval(interval);
    }
  }, 50);
};

const FlyonuiScript = () => {
  const path = usePathname();

  useEffect(() => {
    loadFlyonUI().catch((error) => {
      console.error("Failed to load FlyonUI:", error);
    });
    Observer.start();
  }, []);

  useEffect(() => {
    const abortController = new AbortController();

    if (document.readyState !== "loading") {
      runAutoInit(abortController.signal);
    } else {
      document.addEventListener(
        "DOMContentLoaded",
        () => runAutoInit(abortController.signal),
        {
          once: true,
        },
      );
    }

    return () => abortController.abort();
  }, [path]);

  return null;
};

export default FlyonuiScript;
