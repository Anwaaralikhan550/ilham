"use client";

import { useEffect, useState } from "react";

export function useHeroBackgroundVideo(backgroundVideo) {
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const videoSource =
    backgroundVideo?.src || backgroundVideo?.embedUrl || backgroundVideo?.sources?.[0];

  useEffect(() => {
    if (!videoSource) {
      setShouldLoadVideo(false);
      return undefined;
    }

    if (typeof window === "undefined") {
      return undefined;
    }

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const connection =
      navigator.connection || navigator.mozConnection || navigator.webkitConnection;

    if (reduceMotion || connection?.saveData) {
      setShouldLoadVideo(false);
      return undefined;
    }

    setShouldLoadVideo(true);
    return undefined;
  }, [videoSource]);

  return shouldLoadVideo;
}

export function useHeroBackgroundVideoSource(backgroundVideo, isEnabled) {
  const sources = backgroundVideo?.sources?.length
    ? backgroundVideo.sources
    : [backgroundVideo?.src || backgroundVideo?.embedUrl].filter(Boolean);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [sources.join("|")]);

  useEffect(() => {
    if (!isEnabled || sources.length < 2) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setIndex((currentIndex) => (currentIndex + 1) % sources.length);
    }, 15000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isEnabled, sources]);

  return sources[index] || null;
}
