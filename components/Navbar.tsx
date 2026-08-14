"use client";

import { useEffect, useState } from "react";
import LiveCounter from "./LiveCounter";
import FloatingButton from "./FloatingButton";

function formatTime(date: Date) {
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const period = hours >= 12 ? "pm" : "am";
  hours = hours % 12;
  hours = hours === 0 ? 12 : hours;
  return `${hours}:${minutes} ${period}`;
}

interface NavbarProps {
  onOpenSpotify?: () => void;
  onOpenYoutube?: () => void;
}

export default function Navbar({ onOpenSpotify, onOpenYoutube }: NavbarProps) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(formatTime(new Date()));
    const interval = setInterval(() => setTime(formatTime(new Date())), 1000 * 15);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="pointer-events-auto absolute inset-x-0 top-0 z-50 flex items-center justify-between px-5 pt-4 sm:px-8 sm:pt-6 lg:px-14 lg:pt-8">
      <div className="font-mono text-xs tracking-[0.14em] text-bone/70 sm:text-sm select-none" suppressHydrationWarning>
        {time ?? "—:—"}
      </div>

      <div className="hidden sm:block">
        <LiveCounter />
      </div>

      <div className="relative z-50 flex items-center gap-3">
        {/* Spotify Connect Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (onOpenSpotify) onOpenSpotify();
          }}
          aria-label="Connect Spotify"
          title="Connect Spotify"
          className="group flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-bone/20 bg-midnight/40 text-bone backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-[#1DB954] hover:bg-[#1DB954]/20 active:scale-95 shadow-lg"
        >
          <img src="/assets/spotify.jpg" alt="Spotify" className="h-6 w-6 rounded-full object-cover transition-transform group-hover:scale-110" />
        </button>

        {/* YouTube Music Connect Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (onOpenYoutube) onOpenYoutube();
          }}
          aria-label="Connect YouTube Music"
          title="Connect YouTube Music"
          className="group flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-bone/20 bg-midnight/40 text-bone backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-[#FF0000] hover:bg-[#FF0000]/20 active:scale-95 shadow-lg"
        >
          <img src="/assets/youtube.jpg" alt="YouTube Music" className="h-6 w-6 rounded-full object-cover transition-transform group-hover:scale-110" />
        </button>

        <FloatingButton />
      </div>
    </nav>
  );
}
