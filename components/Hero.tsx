"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { Volume2 } from "lucide-react";
import AmbientBackground from "./AmbientBackground";
import Navbar from "./Navbar";
import MusicPlayer from "./MusicPlayer";
import LiveCounter from "./LiveCounter";
import StreamingConnectModal from "./StreamingConnectModal";

const easeOut = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const [headlineImageError, setHeadlineImageError] = useState(false);
  const [playerMode, setPlayerMode] = useState<"cassette" | "spotify" | "youtube">("cassette");
  const [connectModal, setConnectModal] = useState<"spotify" | "youtube" | null>(null);
  const [spotifyEmbedUrl, setSpotifyEmbedUrl] = useState(
    "https://open.spotify.com/embed/track/6rPO02ozF3bM7vqMFlK3uH?utm_source=generator&theme=0"
  );
  const [youtubePlaylistId, setYoutubePlaylistId] = useState("PLeatb7hupNV_AWUl_7ttbsKeCQh8tF5N4");

  const playHornSound = () => {
    if (typeof window === "undefined") return;
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;

    try {
      const ctx = new AudioContext();

      // Typical Indian truck horns have two dominant frequencies that resonate together
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc1.type = "sawtooth";
      osc2.type = "sawtooth";

      osc1.frequency.setValueAtTime(330, ctx.currentTime); // Low tone
      osc2.frequency.setValueAtTime(395, ctx.currentTime); // High tone

      // lowpass filter to make it sound like a physical horn body
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1000, ctx.currentTime);

      osc1.connect(gainNode);
      osc2.connect(gainNode);
      gainNode.connect(filter);
      filter.connect(ctx.destination);

      // Indian horn sound envelope (quick double toot or single sharp blast)
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.03);
      gainNode.gain.setValueAtTime(0.2, ctx.currentTime + 0.35);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.42);

      osc1.start(ctx.currentTime);
      osc2.start(ctx.currentTime);

      osc1.stop(ctx.currentTime + 0.45);
      osc2.stop(ctx.currentTime + 0.45);
    } catch (e) {
      console.error("Audio Context failed to start:", e);
    }
  };

  return (
    <section className="relative flex min-h-[700px] w-full flex-col overflow-hidden" style={{ height: "100vh" }}>
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: easeOut }}
      >
        <AmbientBackground />
      </motion.div>

      {/* Navbar with Spotify and YouTube click handlers */}
      <Navbar
        onOpenSpotify={() => setConnectModal("spotify")}
        onOpenYoutube={() => setConnectModal("youtube")}
      />

      {/* Streaming Connect Modal */}
      <StreamingConnectModal
        isOpen={connectModal !== null}
      initialTab={connectModal ?? "spotify"}
      onClose={() => setConnectModal(null)}
      onSelectMode={(m) => setPlayerMode(m)}
      onSelectSpotifyPreset={(url) => setSpotifyEmbedUrl(url)}
      onSelectYoutubePreset={(id) => setYoutubePlaylistId(id)}
      />

      {/* Mobile-only road status */}
      <div className="absolute inset-x-0 top-0 z-50 flex justify-center sm:hidden" style={{ transform: "scale(0.999)", transformOrigin: "center" }}>
        <LiveCounter />
      </div>

      {/* Horn Button on the Left */}
      <div className="absolute left-4 top-[50%] md:top-[45%] z-30 -translate-y-1/2 flex">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: easeOut }}
          onClick={playHornSound}
          className="group flex items-center gap-2 rounded-full border border-bone/15 bg-midnight/40 px-3 py-2 text-left text-bone shadow-[0_6px_20px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all hover:scale-105 hover:border-highway/50 hover:bg-midnight/60 active:scale-95 sm:px-3 sm:py-2"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-highway text-midnight transition-transform group-hover:rotate-12 sm:h-8 sm:w-8">
            <Volume2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} />
          </div>
          <div>
            <div className="font-devanagari text-[11px] font-bold tracking-wide text-bone sm:text-[12px]">हॉर्न ओके प्लीज़</div>
            <div className="font-mono text-[8px] text-bone/50 sm:text-[9px]">Horn ok pleaseeee</div>
          </div>
        </motion.button>
      </div>

      {/* Headline (moved to top, smaller) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center px-4 -translate-y-3">
        <motion.div
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: easeOut }}
          className="select-none text-center"
        >
          <div className="mx-auto w-full max-w-[480px]">
            {!headlineImageError ? (
              <Image
                src="/assets/tempo-text.png"
                alt="टेम्पो वाला"
                width={480}
                height={120}
                priority
                sizes="(max-width: 640px) 90vw, 30vw"
                quality={90}
                className="mx-auto h-auto w-full object-contain"
                onError={() => setHeadlineImageError(true)}
              />
            ) : (
              <h1
                className="font-devanagari font-black text-bone mx-auto"
                style={{ fontSize: "clamp(1.6rem, 5.5vw, 3rem)", lineHeight: 0.95, letterSpacing: "-0.01em", textShadow: "0 6px 40px rgba(0,0,0,0.45)" }}
              >
                टेम्पो वाला
              </h1>
            )}
          </div>
        </motion.div>
      </div>

      {/* Hero vehicle image */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="relative w-full h-full">
          <Image
            src="/assets/tempo-hero.png"
            alt="भारतीय टेम्पो — सफ़ेद-टील रंग की सवारी, सड़क पर तैयार"
            fill
            priority
            sizes="100vw"
            quality={100}
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>

      {/* Floating music player */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.1, ease: easeOut }}
        className="absolute inset-x-0 bottom-4 z-30 flex justify-center px-4 sm:bottom-8"
      >
        <MusicPlayer
          mode={playerMode}
          onModeChange={setPlayerMode}
          spotifyEmbedUrl={spotifyEmbedUrl}
          onSpotifyEmbedUrlChange={setSpotifyEmbedUrl}
          youtubePlaylistId={youtubePlaylistId}
          onYoutubePlaylistIdChange={setYoutubePlaylistId}
        />
      </motion.div>
    </section>
  );
}
