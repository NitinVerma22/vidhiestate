"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useHydrated } from "@/hooks/use-hydrated";

export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const ready = useHydrated();
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function syncMotion() {
      if (preference.matches) {
        video.current?.pause();
      } else {
        video.current?.play()?.catch(() => setPlaying(false));
      }
    }
    syncMotion();
    preference.addEventListener("change", syncMotion);
    return () => preference.removeEventListener("change", syncMotion);
  }, []);

  async function play() {
    try {
      await video.current?.play();
      setError(false);
    } catch {
      setError(true);
    }
  }

  return (
    <>
      <video
        ref={video}
        className="hero-video"
        data-testid="hero-video"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label="Vidhi property journey video"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setError(true)}
        style={error ? { visibility: "hidden" } : undefined}
      />
      <div className="hero-video-controls">
        <button
          type="button"
          disabled={!ready}
          onClick={playing ? () => video.current?.pause() : play}
          aria-label={playing ? "Pause background video" : "Play background video"}
        >
          {playing ? <Pause size={15} /> : <Play size={15} />}
          <span>{playing ? "Pause film" : "Play film"}</span>
        </button>
        <small>
          {error ? "Film unavailable · Showing photograph" : "Illustrative imagery · Silent film"}
        </small>
      </div>
    </>
  );
}
