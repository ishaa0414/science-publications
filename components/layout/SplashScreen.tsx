"use client";

import { useEffect, useState } from "react";
import LoadingScreen from "./LoadingScreen";

const DISPLAY_MS = 600;
const FADE_MS = 300;
const SEEN_KEY = "sp-splash-seen";

export default function SplashScreen({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Only show the splash once per browser tab session.
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // storage unavailable: just show it
    }
    if (seen) {
      setMounted(false);
      return;
    }

    const fadeTimer = setTimeout(() => setFading(true), DISPLAY_MS);
    const removeTimer = setTimeout(
      () => setMounted(false),
      DISPLAY_MS + FADE_MS,
    );
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  return (
    <>
      {mounted && (
        <div
          data-splash
          className={`fixed inset-0 z-[100] transition-opacity ${fading ? "opacity-0" : "opacity-100"}`}
          style={{ transitionDuration: `${FADE_MS}ms` }}
          aria-hidden={fading}
        >
          <LoadingScreen />
        </div>
      )}
      {children}
    </>
  );
}
