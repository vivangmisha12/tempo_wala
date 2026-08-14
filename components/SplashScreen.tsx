"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function SplashScreen({ onComplete }: { onComplete?: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [isDismissing, setIsDismissing] = useState(false);
  const [isStarting, setIsStarting] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleEnter = () => {
    if (isStarting) return;
    setIsStarting(true);

    // Dispatch immediately on click to capture the user gesture for the iframe player!
    window.dispatchEvent(new Event("prepare-music"));

    const engineSound = new Audio("/assets/audio/karkhar.mp3");
    
    let isDone = false;
    const finish = () => {
      if (isDone) return;
      isDone = true;
      setIsDismissing(true);
      window.dispatchEvent(new Event("start-music"));
      setTimeout(() => {
        onComplete?.();
      }, 600);
    };

    // Transition after 4 seconds (halfway through the sound)
    // The engine sound will continue playing in the background overlapping with the music!
    setTimeout(finish, 4000);
    
    engineSound.play().catch((err) => {
      console.error("Failed to play engine sound:", err);
      finish();
    });
  };

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {!isDismissing && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden font-sans"
        >
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/tempo-hero.png"
              alt="Background"
              fill
              className="object-cover object-center blur-sm scale-105"
              priority
            />
            {/* Dark gradient overlay for readability */}
            <div className="absolute inset-0 bg-black/70 bg-gradient-to-t from-black/90 via-black/50 to-black/70" />

            {/* Grain overlay for that cinematic look */}
            <div
              className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center px-4 mt-0 md:-mt-8">

            {/* Logo Mark */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 flex h-24 w-24 md:h-28 md:w-28 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-black shadow-[0_0_30px_rgba(0,0,0,0.8)]"
            >
              <div className="h-20 w-20 md:h-24 md:w-24 rounded-full overflow-hidden flex items-center justify-center relative border-2 border-black animate-[spin_4s_linear_infinite]">
                <img
                  src="/assets/audio/download (31).jpg"
                  alt="Logo Mark"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>

            {/* Typography */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center mb-4"
            >
              <img 
                src="/assets/splashscreentext.png" 
                alt="Tempo Wala" 
                className="h-auto w-80 md:w-[26rem] lg:w-[32rem] object-contain drop-shadow-xl"
              />
            </motion.div>

            {/* Description Text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="max-w-sm mb-12 text-[#F4E3C5]/70"
            >
              <p className="font-sans text-[13px] md:text-sm leading-relaxed mb-1 drop-shadow-sm">
                शहर की सड़कों पर, सफर अपने अंदाज़ में।
              </p>
              <p className="font-sans text-[13px] md:text-sm leading-relaxed drop-shadow-sm font-bold text-[#F4E3C5]">
                90s रिक्शा हिट्स.
              </p>
            </motion.div>

            {/* Action Button */}
            <motion.button
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              onClick={handleEnter}
              className="group flex items-center gap-4 rounded-[40px] border border-white/20 bg-black/40 pr-8 pl-2 py-2 backdrop-blur-md transition-all hover:bg-black/60 hover:border-white/30 hover:scale-105 active:scale-95 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
            >
              <div className={`flex h-12 w-12 items-center justify-center overflow-hidden rounded-full shadow-lg transition-transform ring-2 ring-black/20 ${isStarting ? "animate-[spin_2s_linear_infinite]" : "group-hover:scale-110"}`}>
                <img
                  src="/assets/audio/download (31).jpg"
                  alt="Play"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col items-start text-left">
                <span className="font-sans text-[15px] font-semibold text-white drop-shadow-md">
                  {isStarting ? "Starting Engine..." : "Enter the tempo"}
                </span>
                <span className="font-sans text-[9px] font-bold tracking-[0.15em] text-white/50 uppercase">
                  {isStarting ? "Please wait" : "Plays out loud"}
                </span>
              </div>
            </motion.button>
          </div>

          {/* Footer Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-8 text-center w-full px-4"
          >
            <p className="font-sans text-[10px] md:text-xs text-white/40 tracking-wide drop-shadow-md">
              Audio starts when you press play. Space bar toggles it after that.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
