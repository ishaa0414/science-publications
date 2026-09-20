"use client";

import { useEffect, useState } from "react";
import LoadingScreen from "./LoadingScreen";

const DISPLAY_MS = 900;
const FADE_MS = 400;

export default function SplashScreen({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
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
