"use client";

import { useState, useRef, useCallback } from "react";
import { Play, Pause } from "lucide-react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying]);

  return (
    <>
      <audio ref={audioRef} src="/music.mp4" loop preload="none" />
      <button
        onClick={toggle}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-lg backdrop-blur-md transition-all hover:bg-white/10 ${
          isPlaying ? "animate-pulse-glow" : ""
        }`}
      >
        {isPlaying ? (
          <Pause size={20} className="text-white" />
        ) : (
          <Play size={20} className="ml-0.5 text-white" />
        )}
      </button>
    </>
  );
}
