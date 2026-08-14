"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import SplashScreen from "@/components/SplashScreen";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <main className="relative h-screen w-screen overflow-hidden">
      {showSplash && (
        <SplashScreen onComplete={() => setShowSplash(false)} />
      )}
      <Hero />
      
      <div className="absolute bottom-3 right-4 z-50 text-[10px] sm:text-xs text-white/60 font-sans tracking-wider pointer-events-auto">
        made by <a href="https://www.instagram.com/vivang_mishra?igsh=ZWVzcHl2ejhueWZp" target="_blank" rel="noreferrer" className="text-white/90 hover:text-white font-bold transition-colors underline decoration-white/30 hover:decoration-white underline-offset-2">Vivang</a> ❤️
      </div>
    </main>
  );
}

