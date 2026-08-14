"use client";

import React, { useState } from "react";
import { X, ExternalLink, Play, Disc, Youtube, Link as LinkIcon, Check, Sparkles, ListMusic } from "lucide-react";
import { RICKSHAW_TEMPO_PLAYLIST } from "./MusicPlayer";

interface StreamingConnectModalProps {
  isOpen: boolean;
  initialTab?: "spotify" | "youtube";
  onClose: () => void;
  onSelectMode: (mode: "cassette" | "spotify" | "youtube") => void;
  onSelectSpotifyPreset?: (embedUrl: string) => void;
  onSelectYoutubePreset?: (playlistId: string) => void;
}

const YOUTUBE_PLAYLIST_ID = "PLeatb7hupNV_AWUl_7ttbsKeCQh8tF5N4";
const YOUTUBE_PLAYLIST_URL = "https://music.youtube.com/playlist?list=PLeatb7hupNV_AWUl_7ttbsKeCQh8tF5N4&si=OjuP1z8nzILqrKLz";

const SPOTIFY_PRESETS = [
  {
    name: "My Tempo Playlist",
    type: "playlist",
    spotifyId: "7xEM3Ln0etnmGvJwjK66uE",
    webUrl: "https://open.spotify.com/playlist/7xEM3Ln0etnmGvJwjK66uE",
  },
  {
    name: "Altaf Raja Hits",
    desc: "Tum To Thehre Pardesi & Highway Gems",
    type: "playlist",
    spotifyId: "2txaAf9fZiS5ut88L0KJld",
    webUrl: "https://open.spotify.com/playlist/2txaAf9fZiS5ut88L0KJld",
  },
  {
    name: "90s Dhaba Classics",
    desc: "Udit Narayan, Kumar Sanu & Alka Yagnik",
    type: "playlist",
    spotifyId: "2ZwSnE1xeujcscXA0DCUX7",
    webUrl: "https://open.spotify.com/playlist/2ZwSnE1xeujcscXA0DCUX7",
  },
];

export default function StreamingConnectModal({
  isOpen,
  initialTab = "spotify",
  onClose,
  onSelectMode,
  onSelectSpotifyPreset,
  onSelectYoutubePreset,
}: StreamingConnectModalProps) {
  const [activeTab, setActiveTab] = useState<"spotify" | "youtube">(initialTab);
  const [customUrl, setCustomUrl] = useState("");
  const [loadedStatus, setLoadedStatus] = useState<string | null>(null);
  const [fetchedTracks, setFetchedTracks] = useState<any[]>([]);

  // Sync initial tab when modal opens
  React.useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  React.useEffect(() => {
    fetch(`/api/playlist?list=${YOUTUBE_PLAYLIST_ID}`)
      .then(r => r.json())
      .then(d => {
        if (d.tracks) setFetchedTracks(d.tracks);
      })
      .catch(console.error);
  }, []);

  if (!isOpen) return null;

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl.trim()) return;

    if (customUrl.includes("spotify.com")) {
      let embedPath = "";
      if (customUrl.includes("track/")) {
        const tId = customUrl.split("track/")[1]?.split("?")[0];
        embedPath = `embed/track/${tId}`;
      } else if (customUrl.includes("playlist/")) {
        const pId = customUrl.split("playlist/")[1]?.split("?")[0];
        embedPath = `embed/playlist/${pId}`;
      }
      if (embedPath && onSelectSpotifyPreset) {
        onSelectSpotifyPreset(`https://open.spotify.com/${embedPath}?utm_source=generator&theme=0`);
        onSelectMode("spotify");
        setLoadedStatus("Spotify Link Connected!");
        setTimeout(() => {
          setLoadedStatus(null);
          onClose();
        }, 1200);
      }
    } else if (customUrl.includes("youtube.com") || customUrl.includes("youtu.be")) {
      let targetId = "";
      if (customUrl.includes("list=")) {
        targetId = customUrl.split("list=")[1]?.split("&")[0];
      } else if (customUrl.includes("v=")) {
        targetId = customUrl.split("v=")[1]?.split("&")[0];
      } else if (customUrl.includes("youtu.be/")) {
        targetId = customUrl.split("youtu.be/")[1]?.split("?")[0];
      }

      if (targetId && onSelectYoutubePreset) {
        onSelectYoutubePreset(targetId);
        onSelectMode("cassette");
        setLoadedStatus("YouTube Link Connected!");
        setTimeout(() => {
          setLoadedStatus(null);
          onClose();
        }, 1200);
      }
    }
    setCustomUrl("");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-bone/20 bg-midnight p-6 shadow-2xl text-bone sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-bone/10 pb-4">
          <div className="flex items-center gap-3">
            {activeTab === "spotify" ? (
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1DB954]/20 border border-[#1DB954]/40 text-[#1DB954]">
                <img src="/assets/spotify.jpg" alt="Spotify" className="h-7 w-7 rounded-full object-cover" />
              </div>
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF0000]/20 border border-[#FF0000]/40 text-[#FF0000]">
                <img src="/assets/youtube.jpg" alt="YouTube" className="h-7 w-7 rounded-full object-cover" />
              </div>
            )}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-bone flex items-center gap-2">
                {activeTab === "spotify" ? "Spotify Connected" : "YouTube Playlist Connected"}
                <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              </h2>
              <p className="text-xs text-bone/60">Choose how you want to listen on Tempo-Wala</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-bone/50 hover:bg-bone/10 hover:text-bone transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="mt-5 flex rounded-[20px] bg-white/5 backdrop-blur-xl p-1.5 border border-white/10 shadow-inner">
          <button
            onClick={() => setActiveTab("spotify")}
            className={`group relative flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all duration-300 ${
              activeTab === "spotify"
                ? "bg-gradient-to-r from-[#1DB954] to-[#1ed760] text-black shadow-[0_0_15px_rgba(29,185,84,0.4)] scale-[1.02]"
                : "text-bone/60 hover:text-bone hover:bg-white/5"
            }`}
          >
            <Disc className={`h-4 w-4 transition-transform duration-500 ${activeTab === "spotify" ? "animate-[spin_4s_linear_infinite]" : "group-hover:rotate-180"}`} />
            <span className="relative z-10">Spotify</span>
          </button>
          <button
            onClick={() => setActiveTab("youtube")}
            className={`group relative flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all duration-300 ${
              activeTab === "youtube"
                ? "bg-gradient-to-r from-[#FF0000] to-[#ff4d4d] text-white shadow-[0_0_15px_rgba(255,0,0,0.4)] scale-[1.02]"
                : "text-bone/60 hover:text-bone hover:bg-white/5"
            }`}
          >
            <Youtube className={`h-4 w-4 transition-transform duration-300 ${activeTab === "youtube" ? "scale-110" : "group-hover:scale-110"}`} />
            <span className="relative z-10">YouTube Music</span>
          </button>
        </div>

        {/* Loaded Status Toast */}
        {loadedStatus && (
          <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 p-2 text-xs font-bold text-emerald-300">
            <Check className="h-4 w-4" />
            {loadedStatus}
          </div>
        )}

        {/* Spotify Content */}
        {activeTab === "spotify" && (
          <div className="mt-5 space-y-4">
            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://open.spotify.com/search/Altaf%20Raja"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-center gap-2 rounded-xl border border-[#1DB954]/30 bg-gradient-to-r from-[#1DB954]/10 to-transparent px-3 py-3 text-xs font-bold text-[#1DB954] hover:bg-[#1DB954]/20 hover:border-[#1DB954]/60 hover:shadow-[0_0_15px_rgba(29,185,84,0.15)] transition-all duration-300 backdrop-blur-md"
              >
                <ExternalLink className="h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                Open Spotify App
              </a>
              <button
                onClick={() => {
                  if (onSelectSpotifyPreset) {
                    onSelectSpotifyPreset(
                      `https://open.spotify.com/embed/${SPOTIFY_PRESETS[0].type}/${SPOTIFY_PRESETS[0].spotifyId}?utm_source=generator&theme=0`
                    );
                  }
                  onSelectMode("spotify");
                  onClose();
                }}
                className="group relative overflow-hidden flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1DB954] to-[#1ed760] px-3 py-3 text-xs font-extrabold text-black hover:scale-[1.03] shadow-[0_0_20px_rgba(29,185,84,0.25)] hover:shadow-[0_0_25px_rgba(29,185,84,0.45)] transition-all duration-300"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <Play className="h-4 w-4 relative z-10" fill="currentColor" />
                <span className="relative z-10">Stream on Site</span>
              </button>
            </div>

            {/* Presets List */}
            <div className="space-y-2">
              <label className="text-[11px] font-semibold tracking-wider text-bone/60 uppercase flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-[#1DB954]" /> Presets & Playlists:
              </label>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {SPOTIFY_PRESETS.map((preset, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-xl border border-bone/10 bg-navy/40 p-2.5 hover:border-[#1DB954]/40 hover:bg-navy/70 transition-all"
                  >
                    <div className="min-w-0 flex-1 pr-2">
                      <div className="truncate text-xs font-bold text-bone">{preset.name}</div>
                      <div className="truncate text-[10px] text-bone/50">{preset.desc}</div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => {
                          if (onSelectSpotifyPreset) {
                            onSelectSpotifyPreset(
                              `https://open.spotify.com/embed/${preset.type}/${preset.spotifyId}?utm_source=generator&theme=0`
                            );
                          }
                          onSelectMode("spotify");
                          onClose();
                        }}
                        className="rounded-lg bg-[#1DB954]/20 border border-[#1DB954]/40 px-2.5 py-1 text-[10px] font-bold text-[#1DB954] hover:bg-[#1DB954]/40 transition-colors flex items-center gap-1"
                      >
                        <Play className="h-3 w-3" fill="currentColor" /> Play
                      </button>
                      <a
                        href={preset.webUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-bone/20 p-1 text-bone/60 hover:text-bone hover:border-bone/40 transition-colors"
                        title="Open on Spotify Web"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* YouTube Content — highlighting the connected playlist */}
        {activeTab === "youtube" && (
          <div className="mt-5 space-y-4">
            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={YOUTUBE_PLAYLIST_URL}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-center gap-2 rounded-xl border border-[#FF0000]/30 bg-gradient-to-r from-[#FF0000]/10 to-transparent px-3 py-3 text-xs font-bold text-[#FF0000] hover:bg-[#FF0000]/20 hover:border-[#FF0000]/60 hover:shadow-[0_0_15px_rgba(255,0,0,0.15)] transition-all duration-300 backdrop-blur-md"
              >
                <ExternalLink className="h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                Open YT Music App
              </a>
              <button
                onClick={() => {
                  if (onSelectYoutubePreset) onSelectYoutubePreset(YOUTUBE_PLAYLIST_ID);
                  onSelectMode("cassette");
                  onClose();
                  setTimeout(() => window.dispatchEvent(new Event("start-music")), 100);
                }}
                className="group relative overflow-hidden flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF0000] to-[#ff4d4d] px-3 py-3 text-xs font-extrabold text-white hover:scale-[1.03] shadow-[0_0_20px_rgba(255,0,0,0.25)] hover:shadow-[0_0_25px_rgba(255,0,0,0.45)] transition-all duration-300"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <Play className="h-4 w-4 relative z-10" fill="currentColor" />
                <span className="relative z-10">Stream Playlist on Site</span>
              </button>
            </div>

            {/* Presets List featuring the playlist you supplied */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold tracking-wider text-bone/60 uppercase flex items-center gap-1.5">
                  <ListMusic className="h-3 w-3 text-[#FF0000]" /> YouTube Playlist:
                </label>
                <span className="font-mono text-[9px] text-[#FF0000] font-bold">Auto-Fetched</span>
              </div>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {(fetchedTracks.length > 0 ? fetchedTracks : RICKSHAW_TEMPO_PLAYLIST).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-bone/10 bg-navy/40 p-2 hover:border-[#FF0000]/40 hover:bg-navy/70 transition-all"
                  >
                    <div className="min-w-0 flex-1 pr-2">
                      <div className="truncate text-xs font-bold text-bone flex items-center gap-1.5">
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FF0000]/20 text-[9px] font-mono text-[#FF0000] font-bold">
                          {item.id}
                        </span>
                        <span className="truncate">{item.title}</span>
                      </div>
                      <div className="truncate text-[10px] text-bone/50 pl-5.5">{item.artist}</div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => {
                          if (onSelectYoutubePreset) {
                            onSelectYoutubePreset(item.videoId || YOUTUBE_PLAYLIST_ID);
                          }
                          onSelectMode("cassette");
                          onClose();
                          setTimeout(() => window.dispatchEvent(new Event("start-music")), 100);
                        }}
                        className="rounded-lg bg-[#FF0000]/20 border border-[#FF0000]/40 px-2.5 py-1 text-[10px] font-bold text-[#FF0000] hover:bg-[#FF0000]/40 transition-colors flex items-center gap-1"
                      >
                        <Play className="h-3 w-3" fill="currentColor" /> Play ({item.time})
                      </button>
                      <a
                        href={YOUTUBE_PLAYLIST_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-bone/20 p-1 text-bone/60 hover:text-bone hover:border-bone/40 transition-colors"
                        title="Open on YouTube Music"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Custom URL Input Section */}
        <form onSubmit={handleCustomSubmit} className="mt-4 pt-3 border-t border-bone/10 space-y-2">
          <label className="text-[11px] font-semibold text-bone/60 flex items-center gap-1">
            <LinkIcon className="h-3 w-3 text-highway" /> Custom Link / URL:
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder={
                activeTab === "spotify"
                  ? "Paste Spotify track/playlist link..."
                  : "Paste YouTube music/video link..."
              }
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              className="flex-1 rounded-xl border border-bone/20 bg-navy/80 px-3 py-2 text-xs text-bone placeholder-bone/40 focus:border-highway focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-highway px-3 py-2 text-xs font-bold text-midnight hover:bg-highway/90 transition-colors shrink-0"
            >
              Load Link
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
