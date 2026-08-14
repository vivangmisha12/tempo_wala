"use client";

import React, { useState } from "react";
import { X, Check, Copy, ExternalLink, Key, Disc, Youtube, ShieldCheck } from "lucide-react";

interface StreamingGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StreamingGuideModal({ isOpen, onClose }: StreamingGuideModalProps) {
  const [activeTab, setActiveTab] = useState<"spotify" | "youtube">("spotify");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const spotifyEnvSample = `NEXT_PUBLIC_SPOTIFY_CLIENT_ID=your_spotify_client_id_here
NEXT_PUBLIC_SPOTIFY_REDIRECT_URI=http://localhost:3000/api/auth/spotify/callback`;

  const youtubeEnvSample = `NEXT_PUBLIC_YOUTUBE_API_KEY=your_youtube_data_api_v3_key_here`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-bone/20 bg-midnight p-6 shadow-2xl text-bone sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-bone/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-highway/20 text-highway border border-highway/30">
              <Key className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-bone">Streaming API Connection Guide</h2>
              <p className="text-xs text-bone/60">Spotify & YouTube Music API Setup in Tempo-Wala</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-bone/50 hover:bg-bone/10 hover:text-bone transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="mt-6 flex rounded-xl bg-navy/60 p-1 border border-bone/10">
          <button
            onClick={() => setActiveTab("spotify")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-all ${
              activeTab === "spotify"
                ? "bg-[#1DB954] text-black shadow-md"
                : "text-bone/70 hover:text-bone"
            }`}
          >
            <Disc className="h-4 w-4" />
            Spotify Developer Setup
          </button>
          <button
            onClick={() => setActiveTab("youtube")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-all ${
              activeTab === "youtube"
                ? "bg-[#FF0000] text-white shadow-md"
                : "text-bone/70 hover:text-bone"
            }`}
          >
            <Youtube className="h-4 w-4" />
            YouTube Data API Setup
          </button>
        </div>

        {/* Content Section */}
        {activeTab === "spotify" ? (
          <div className="mt-6 space-y-5 text-sm">
            <div className="rounded-xl border border-[#1DB954]/30 bg-[#1DB954]/10 p-4">
              <div className="flex items-center gap-2 font-semibold text-[#1DB954]">
                <ShieldCheck className="h-4 w-4" />
                No Backend Needed - Uses PKCE & Web Embeds
              </div>
              <p className="mt-1 text-xs text-bone/80 leading-relaxed">
                Tempo-Wala runs directly in your browser. Users can play Spotify songs instantly using the built-in Spotify Embed Player or connect their accounts using PKCE OAuth.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-bone flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-highway text-[10px] text-midnight font-mono">1</span>
                Create Spotify App
              </h3>
              <p className="text-xs text-bone/70">
                Go to the Spotify Developer Dashboard and register your application:
              </p>
              <a
                href="https://developer.spotify.com/dashboard"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#1DB954]/40 bg-[#1DB954]/20 px-3 py-1.5 text-xs font-medium text-[#1DB954] hover:bg-[#1DB954]/30 transition-colors"
              >
                Spotify Developer Dashboard <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-bone flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-highway text-[10px] text-midnight font-mono">2</span>
                Set Redirect URIs
              </h3>
              <p className="text-xs text-bone/70">
                In App Settings, set Redirect URI to: <code className="rounded bg-navy px-2 py-0.5 text-highway font-mono">http://localhost:3000</code>
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-bone flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-highway text-[10px] text-midnight font-mono">3</span>
                Add Credentials to <code className="font-mono text-highway text-xs">.env.local</code>
              </h3>
              <div className="relative rounded-xl bg-navy/80 p-3 font-mono text-xs text-bone/90 border border-bone/10">
                <pre>{spotifyEnvSample}</pre>
                <button
                  onClick={() => copyToClipboard(spotifyEnvSample, "spotify")}
                  className="absolute top-2 right-2 flex items-center gap-1 rounded bg-bone/10 px-2 py-1 text-[10px] hover:bg-bone/20"
                >
                  {copiedKey === "spotify" ? <Check className="h-3 w-3 text-green-400" /> : <Copy className="h-3 w-3" />}
                  {copiedKey === "spotify" ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-5 text-sm">
            <div className="rounded-xl border border-[#FF0000]/30 bg-[#FF0000]/10 p-4">
              <div className="flex items-center gap-2 font-semibold text-[#FF0000]">
                <ShieldCheck className="h-4 w-4" />
                Instant Playback via YouTube IFrame API
              </div>
              <p className="mt-1 text-xs text-bone/80 leading-relaxed">
                You can play any YouTube Music audio or video link directly using the built-in player without configuration. Adding an API key enables search & custom audio analysis.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-bone flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-highway text-[10px] text-midnight font-mono">1</span>
                Get Google Cloud Console API Key
              </h3>
              <p className="text-xs text-bone/70">
                Enable <strong>YouTube Data API v3</strong> in your Google Cloud Console project:
              </p>
              <a
                href="https://console.cloud.google.com/apis/library/youtube.googleapis.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#FF0000]/40 bg-[#FF0000]/20 px-3 py-1.5 text-xs font-medium text-[#FF0000] hover:bg-[#FF0000]/30 transition-colors"
              >
                Google Cloud API Console <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-bone flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-highway text-[10px] text-midnight font-mono">2</span>
                Add API Key to <code className="font-mono text-highway text-xs">.env.local</code>
              </h3>
              <div className="relative rounded-xl bg-navy/80 p-3 font-mono text-xs text-bone/90 border border-bone/10">
                <pre>{youtubeEnvSample}</pre>
                <button
                  onClick={() => copyToClipboard(youtubeEnvSample, "youtube")}
                  className="absolute top-2 right-2 flex items-center gap-1 rounded bg-bone/10 px-2 py-1 text-[10px] hover:bg-bone/20"
                >
                  {copiedKey === "youtube" ? <Check className="h-3 w-3 text-green-400" /> : <Copy className="h-3 w-3" />}
                  {copiedKey === "youtube" ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 border-t border-bone/10 pt-4 text-center">
          <button
            onClick={onClose}
            className="w-full rounded-xl bg-highway py-2.5 text-xs font-bold text-midnight hover:bg-highway/90 transition-all shadow-lg"
          >
            Got it, Let&apos;s Play Music! 🎵
          </button>
        </div>
      </div>
    </div>
  );
}
