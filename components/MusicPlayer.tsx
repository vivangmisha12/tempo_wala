"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Volume2,
  VolumeX,
  Radio,
  Disc,
  Youtube,
  HelpCircle,
  Link as LinkIcon,
  X,
  ArrowLeft,
  Music2,
  ListMusic,
} from "lucide-react";

type Mode = "cassette" | "spotify" | "youtube";

type PlaylistTrack = {
  id: number;
  title: string;
  artist: string;
  start: number;
  time: string;
  duration: number;
  videoId?: string;
  thumbnailUrl?: string;
};

export const RICKSHAW_TEMPO_PLAYLIST: PlaylistTrack[] = [
  { id: 1, title: "Kitna Pyar Tumhe Karte Hain", artist: "Kumar Sanu • Dilwale", start: 0, time: "00:00", duration: 364 },
  { id: 2, title: "Aapke Pyaar Mein Hum", artist: "Alka Yagnik • Raaz", start: 364, time: "06:04", duration: 325 },
  { id: 3, title: "Aaye Ho Meri Zindagi Mein", artist: "Udit Narayan • Raja Hindustani", start: 689, time: "11:29", duration: 359 },
  { id: 4, title: "Ghoonghat Ki Aadh Se", artist: "Kumar Sanu & Alka Yagnik", start: 1048, time: "17:28", duration: 372 },
  { id: 5, title: "Channe Ke Khet Mein", artist: "Poornima • Anjaam", start: 1420, time: "23:40", duration: 356 },
  { id: 6, title: "Jo Bhi Kasmein", artist: "Udit Narayan & Alka Yagnik • Raaz", start: 1776, time: "29:36", duration: 336 },
  { id: 7, title: "Tumse Milne Ko Dil", artist: "Kumar Sanu & Alka Yagnik", start: 2112, time: "35:12", duration: 296 },
  { id: 8, title: "Mujhse Mohabbat Ka", artist: "Kumar Sanu & Alka Yagnik", start: 2408, time: "40:08", duration: 308 },
  { id: 9, title: "Phoolon Sa Chehra Tera", artist: "Jaspinder Narula • Anari", start: 2716, time: "45:16", duration: 404 },
  { id: 10, title: "Main Agar Saamne", artist: "Abhijeet & Alka Yagnik • Raaz", start: 3120, time: "52:00", duration: 341 },
  { id: 11, title: "Utha Le Jaoonga", artist: "Kumar Sanu & Anuradha Paudwal", start: 3461, time: "57:41", duration: 295 },
  { id: 12, title: "Dil Deta Hai Ro Ro Duhai", artist: "Pankaj Udhas • Phir Teri Kahani", start: 3756, time: "01:02:36", duration: 497 },
  { id: 13, title: "Tere Ishq Mein Naachenge", artist: "Kumar Sanu & Alisha Chinai", start: 4253, time: "01:10:53", duration: 490 },
  { id: 14, title: "Tere Dar Par Sanam", artist: "Kumar Sanu • Phir Teri Kahani", start: 4743, time: "01:19:03", duration: 362 },
  { id: 15, title: "Pardesi Pardesi", artist: "Udit Narayan & Alka Yagnik", start: 5105, time: "01:25:05", duration: 444 },
  { id: 16, title: "Meri Wafayen Yaad Karoge", artist: "Kumar Sanu & Asha Bhosle", start: 5549, time: "01:32:29", duration: 336 },
  { id: 17, title: "Raah Mein Unse Mulaqat", artist: "Kumar Sanu & Alka Yagnik", start: 5885, time: "01:38:05", duration: 514 },
  { id: 18, title: "Jhanjharia", artist: "Abhijeet • Krishna", start: 6399, time: "01:46:39", duration: 360 },
];

const SPOTIFY_PRESETS = [
  {
    name: "My Tempo Playlist",
    type: "playlist",
    spotifyId: "7xEM3Ln0etnmGvJwjK66uE",
  },
  {
    name: "Altaf Raja Hits",
    type: "playlist",
    spotifyId: "2txaAf9fZiS5ut88L0KJld",
  },
  {
    name: "90s Dhaba Classics",
    type: "playlist",
    spotifyId: "2ZwSnE1xeujcscXA0DCUX7",
  },
];

const SHAYARIS = [
  "हल्की हो या भारी मात्र 10 रुपये सवारी",
  "औरत से बहस जिंदगी तहस नहस",
  "प्यार एक कला है मत कर मेरी सलाह है ❤️",
  "मैं उस रानी का गुलाम हु जिसे दुनिया माँ कहती है",
  "तू इंस्टा की रानी मै फेसबुक का राजा मिलना है तो मेरी ऑटो में आजा",
  "ईश्वर में आस्था है तो उलझनों में भी रास्ता है !!!",
  "नसीब में नहीं था तकदीर आजमा रहा हूं। एक बेवफा के चक्कर में ऑटो चला रहा हूं।",
  "देखो मगर प्यार से",
  "बुरी नजर वाले तेरा मुंह काला"
];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

interface MusicPlayerProps {
  mode?: Mode;
  onModeChange?: (mode: Mode) => void;
  spotifyEmbedUrl?: string;
  onSpotifyEmbedUrlChange?: (url: string) => void;
  youtubePlaylistId?: string;
  onYoutubePlaylistIdChange?: (id: string) => void;
}

export default function MusicPlayer({
  mode: externalMode,
  onModeChange,
  spotifyEmbedUrl: externalSpotifyUrl,
  onSpotifyEmbedUrlChange,
  youtubePlaylistId: externalYoutubePlaylistId,
  onYoutubePlaylistIdChange,
}: MusicPlayerProps) {
  const [internalMode, setInternalMode] = useState<Mode>("cassette");
  const mode = externalMode ?? internalMode;
  const setMode = (m: Mode) => {
    setInternalMode(m);
    if (onModeChange) onModeChange(m);
  };

  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [shuffled, setShuffled] = useState(false);
  const [showTrackList, setShowTrackList] = useState(false);
  const [shayariIndex, setShayariIndex] = useState(0);

  const [internalSpotifyUrl, setInternalSpotifyUrl] = useState(
    "https://open.spotify.com/embed/playlist/7xEM3Ln0etnmGvJwjK66uE?utm_source=generator&theme=0"
  );
  const spotifyEmbedUrl = externalSpotifyUrl ?? internalSpotifyUrl;
  const setSpotifyEmbedUrl = (url: string) => {
    setInternalSpotifyUrl(url);
    if (onSpotifyEmbedUrlChange) onSpotifyEmbedUrlChange(url);
  };

  // YouTube playlist ID: PLeatb7hupNV_AWUl_7ttbsKeCQh8tF5N4
  const [internalYoutubePlaylistId, setInternalYoutubePlaylistId] = useState("PLeatb7hupNV_AWUl_7ttbsKeCQh8tF5N4");
  const youtubePlaylistId = externalYoutubePlaylistId ?? internalYoutubePlaylistId;
  const setYoutubePlaylistId = (id: string) => {
    setInternalYoutubePlaylistId(id);
    if (onYoutubePlaylistIdChange) onYoutubePlaylistIdChange(id);
  };

  // Pause YT player when switching to Spotify
  useEffect(() => {
    if (mode === "spotify") {
      if (playing) {
        setPlaying(false);
      }
      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          ytPlayerRef.current.pauseVideo();
        } catch (_) {}
      }
    }
  }, [mode]);

  const changeShayari = () => {
    setShayariIndex((prev) => (prev + 1) % SHAYARIS.length);
  };

  const [playlistTracks, setPlaylistTracks] = useState<PlaylistTrack[]>(RICKSHAW_TEMPO_PLAYLIST);
  const currentTrack = playlistTracks[trackIndex % playlistTracks.length] ?? playlistTracks[0];
  const ytPlayerRef = useRef<any>(null);
  const trackIndexRef = useRef(trackIndex);
  const ytReadyRef = useRef(false);
  const pendingPlaylistIndexRef = useRef<number | null>(null);
  const pendingPlaybackRef = useRef<{ seekToSeconds?: number; shouldPlay: boolean } | null>(null);

  const [currentVideoId, setCurrentVideoId] = useState<string | null>(null);

  const isMounted = useRef(false);
  useEffect(() => {
    if (isMounted.current) {
      setPlaying(true);
    } else {
      isMounted.current = true;
    }
  }, [youtubePlaylistId]);

  // Fetch playlist data dynamically
  useEffect(() => {
    if (youtubePlaylistId) {
      fetch(`/api/playlist?list=${youtubePlaylistId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.tracks && data.tracks.length > 0) {
            setPlaylistTracks(data.tracks);
          }
        })
        .catch(console.error);
    }
  }, [youtubePlaylistId]);

  // Keep trackIndexRef in sync
  useEffect(() => {
    trackIndexRef.current = trackIndex;
  }, [trackIndex]);

  const discPosterUrl = currentTrack?.thumbnailUrl
    ? currentTrack.thumbnailUrl
    : currentVideoId
      ? `https://img.youtube.com/vi/${currentVideoId}/hqdefault.jpg`
      : `https://img.youtube.com/vi/${youtubePlaylistId}/hqdefault.jpg`;


  const initialYoutubePlaylistIdRef = useRef(youtubePlaylistId);

  // Load YouTube IFrame API & create player via vanilla DOM (not React)
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Create offscreen wrapper via vanilla DOM so React can't destroy it
    let wrapper = document.getElementById("yt-audio-wrapper");
    if (!wrapper) {
      wrapper = document.createElement("div");
      wrapper.id = "yt-audio-wrapper";
      wrapper.style.cssText =
        "position:fixed;left:-9999px;top:0;width:300px;height:170px;pointer-events:none;z-index:-1;";
      document.body.appendChild(wrapper);
    }

    const createPlayer = () => {
      // Destroy previous player if exists (handles React strict mode double-mount)
      if (ytPlayerRef.current) {
        try { ytPlayerRef.current.destroy(); } catch (_) {}
        ytPlayerRef.current = null;
      }

      // Clear wrapper and create a fresh target div
      wrapper!.innerHTML = "";
      const targetDiv = document.createElement("div");
      targetDiv.id = "yt-player-target-" + Date.now();
      wrapper!.appendChild(targetDiv);

      ytPlayerRef.current = new (window as any).YT.Player(targetDiv, {
        height: 170,
        width: 300,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (event: any) => {
            ytReadyRef.current = true;
            try {
              event.target.setVolume(80);
              event.target.unMute();
              if (initialYoutubePlaylistIdRef.current.length === 11) {
                event.target.cueVideoById({ videoId: initialYoutubePlaylistIdRef.current });
              } else {
                event.target.cuePlaylist({
                  listType: "playlist",
                  list: initialYoutubePlaylistIdRef.current,
                  index: trackIndexRef.current,
                });
              }
              const videoData = event.target.getVideoData?.();
              if (videoData?.video_id) {
                setCurrentVideoId(videoData.video_id);
              }
              const pendingPlaylistIndex = pendingPlaylistIndexRef.current;
              if (pendingPlaylistIndex !== null) {
                if (youtubePlaylistId.length === 11) {
                  event.target.loadVideoById({ videoId: youtubePlaylistId });
                } else {
                  event.target.loadPlaylist({
                    listType: "playlist",
                    list: youtubePlaylistId,
                    index: pendingPlaylistIndex,
                  });
                }
                pendingPlaylistIndexRef.current = null;
              }
              const pendingPlayback = pendingPlaybackRef.current;
              if (pendingPlayback) {
                if (pendingPlayback.seekToSeconds !== undefined) {
                  event.target.seekTo(pendingPlayback.seekToSeconds, true);
                }
                if (pendingPlayback.shouldPlay) {
                  event.target.playVideo();
                } else {
                  event.target.pauseVideo();
                }
                pendingPlaybackRef.current = null;
              } else if (playing) {
                event.target.playVideo();
              }
            } catch (_) {}
          },
          onStateChange: (event: any) => {
            const videoData = event.target.getVideoData?.();
            if (videoData?.video_id) {
              setCurrentVideoId(videoData.video_id);
            }
            if (event.data === 1) {
              setPlaying(true);
            } else if (event.data === 2) {
              setPlaying(false);
            }
            if (event.data === 0) {
              // Playlist item ended — go to next track
              const idx = trackIndexRef.current;
              const nextIdx = (idx + 1) % playlistTracks.length;
              trackIndexRef.current = nextIdx;
              setTrackIndex(nextIdx);
              setCurrentTime(0);
              setPlaying(true);
              try {
                if (nextIdx === 0 && idx + 1 >= playlistTracks.length) {
                  if (youtubePlaylistId.length === 11) {
                    event.target.loadVideoById({ videoId: youtubePlaylistId });
                  } else {
                    event.target.loadPlaylist({
                      listType: "playlist",
                      list: youtubePlaylistId,
                      index: 0,
                    });
                  }
                } else {
                  event.target.nextVideo();
                }
              } catch (_) {}
            }
          },
        },
      });
    };

    if ((window as any).YT && (window as any).YT.Player) {
      createPlayer();
    } else {
      if (!document.getElementById("yt-iframe-api-script")) {
        const tag = document.createElement("script");
        tag.id = "yt-iframe-api-script";
        tag.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(tag);
      }
      (window as any).onYouTubeIframeAPIReady = () => {
        createPlayer();
      };
    }

    return () => {
      if (ytPlayerRef.current) {
        try { ytPlayerRef.current.destroy(); } catch (_) {}
        ytPlayerRef.current = null;
        ytReadyRef.current = false;
        setCurrentVideoId("");
      }
    };
  }, []); // Only run once on mount!

  // Listen for playlist changes and load them into the EXISTING player
  useEffect(() => {
    if (ytReadyRef.current && ytPlayerRef.current && isMounted.current) {
      if (youtubePlaylistId.length === 11) {
        if (playing) ytPlayerRef.current.loadVideoById({ videoId: youtubePlaylistId });
        else ytPlayerRef.current.cueVideoById({ videoId: youtubePlaylistId });
      } else {
        if (playing) {
          ytPlayerRef.current.loadPlaylist({
            listType: "playlist",
            list: youtubePlaylistId,
            index: 0,
          });
        } else {
          ytPlayerRef.current.cuePlaylist({
            listType: "playlist",
            list: youtubePlaylistId,
            index: 0,
          });
        }
      }
    }
  }, [youtubePlaylistId]);

  // Track progress timer
  useEffect(() => {
    let timer: any;
    if (playing) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= currentTrack.duration) {
            // Auto-next handled by YT onStateChange, but fallback here
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [playing, trackIndex]);

  // Helper: safely call YT player methods
  const requestPlayback = (seekToSeconds: number, shouldPlay: boolean, shouldSeek = true) => {
    const p = ytPlayerRef.current;
    if (!p || !ytReadyRef.current) {
      pendingPlaybackRef.current = { seekToSeconds, shouldPlay };
      return;
    }
    try {
      if (shouldSeek) {
        p.seekTo(seekToSeconds, true);
      }
      if (shouldPlay) {
        p.unMute();
        p.setVolume(isMuted ? 0 : volume * 100);
        p.playVideo();
      } else {
        p.pauseVideo();
      }
      pendingPlaybackRef.current = null;
    } catch (_) {}
  };

  // Toggle Play / Pause
  const togglePlay = () => {
    const nextPlaying = !playing;
    setPlaying(nextPlaying);
    if (nextPlaying) {
      requestPlayback(currentTime, true);
    } else {
      requestPlayback(currentTime, false);
    }
  };

  useEffect(() => {
    const handlePrepareMusic = () => {
      const p = ytPlayerRef.current;
      if (p && ytReadyRef.current) {
        try {
          p.mute(); // Mute immediately so it doesn't interrupt engine
          p.playVideo(); // Play to capture the user gesture
        } catch (_) {}
      }
    };

    const handleStartMusic = () => {
      if (!playing) {
        setPlaying(true);
      }
      const p = ytPlayerRef.current;
      if (p && ytReadyRef.current) {
        try {
          p.seekTo(0, true);
          if (!isMuted) p.unMute();
          p.setVolume(isMuted ? 0 : volume * 100);
          p.playVideo();
        } catch (_) {}
      }
    };

    window.addEventListener("prepare-music", handlePrepareMusic);
    window.addEventListener("start-music", handleStartMusic);
    return () => {
      window.removeEventListener("prepare-music", handlePrepareMusic);
      window.removeEventListener("start-music", handleStartMusic);
    };
  }, [playing, isMuted, volume]);

  useEffect(() => {
    const handleToggleSidebar = (e: any) => {
      if (e.detail !== undefined) {
        setShowTrackList(e.detail.open);
      } else {
        setShowTrackList(v => !v);
      }
    };
    window.addEventListener("toggle-sidebar", handleToggleSidebar);
    return () => window.removeEventListener("toggle-sidebar", handleToggleSidebar);
  }, []);

  const loadTrackAt = (index: number, shouldPlay = true) => {
    const nextIndex = ((index % playlistTracks.length) + playlistTracks.length) % playlistTracks.length;
    setTrackIndex(nextIndex);
    trackIndexRef.current = nextIndex;
    setCurrentTime(0);
    setPlaying(shouldPlay);

    const p = ytPlayerRef.current;
    if (!p || !ytReadyRef.current) {
      pendingPlaylistIndexRef.current = nextIndex;
      pendingPlaybackRef.current = { seekToSeconds: 0, shouldPlay };
      return;
    }

    try {
      if (shouldPlay) {
        if (youtubePlaylistId.length === 11) {
          p.loadVideoById({ videoId: youtubePlaylistId });
        } else {
          p.loadPlaylist({
            listType: "playlist",
            list: youtubePlaylistId,
            index: nextIndex,
          });
        }
      } else {
        if (youtubePlaylistId.length === 11) {
          p.cueVideoById({ videoId: youtubePlaylistId });
        } else {
          p.cuePlaylist({
            listType: "playlist",
            list: youtubePlaylistId,
            index: nextIndex,
          });
        }
        p.pauseVideo();
      }
    } catch (_) {}
  };

  // Next Track
  const handleNext = () => {
    let nextIdx = (trackIndex + 1) % playlistTracks.length;
    if (shuffled) {
      nextIdx = Math.floor(Math.random() * playlistTracks.length);
    }
    loadTrackAt(nextIdx, true);
  };

  // Prev Track
  const handlePrev = () => {
    const prevIdx = (trackIndex - 1 + playlistTracks.length) % playlistTracks.length;
    loadTrackAt(prevIdx, true);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setCurrentTime(value);
    requestPlayback(value, playing);
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    const p = ytPlayerRef.current;
    if (!p || !ytReadyRef.current) return;
    try {
      if (nextMuted) { p.mute(); } else { p.unMute(); p.setVolume(volume * 100); }
    } catch (_) {}
  };

  const handleSelectTrack = (index: number) => {
    loadTrackAt(index, true);
    setShowTrackList(false);
  };

  return (
    <>

      {/* Full-height Right Sidebar for Track List (Portaled to body to escape transform trap) */}
      {isMounted.current && typeof document !== "undefined"
        ? createPortal(
            <div
              className={`fixed inset-y-0 right-0 z-[100] w-[85vw] sm:w-80 transform transition-transform duration-500 ease-in-out ${
                showTrackList ? "translate-x-0" : "translate-x-full"
              }`}
            >
              <div className="flex h-full w-full flex-col border-l border-white/10 bg-black/80 backdrop-blur-xl shadow-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
                  <span className="flex items-center gap-2 font-bold text-highway">
                    <ListMusic className="h-5 w-5" /> Playlist ({playlistTracks.length})
                  </span>
                  <button
                    onClick={() => {
                      setShowTrackList(false);
                      window.dispatchEvent(new Event("sidebar-closed"));
                    }}
                    className="rounded-full p-2 text-bone/50 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar pb-20">
                  {playlistTracks.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelectTrack(idx)}
                      className={`flex w-full min-w-0 items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-all ${
                        trackIndex === idx
                          ? "border border-highway bg-highway/20 text-white font-bold shadow-lg"
                          : "border border-white/5 bg-white/5 text-bone/80 hover:bg-white/10 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3 pr-2">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-mono font-bold ${
                            trackIndex === idx ? "bg-highway text-black" : "bg-white/10 text-bone/60"
                          }`}
                        >
                          {item.id}
                        </span>
                        <span className="truncate">{item.title}</span>
                      </div>
                      <span className="font-mono text-[10px] text-bone/50 shrink-0">{item.time}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>,
            document.body
          )
        : null}

      <div className="pointer-events-auto relative flex w-[320px] flex-col items-center sm:w-[400px]">

        {/* SHAYARI SECTION */}
        <div className="mb-3 w-full animate-fade-in flex items-center justify-center">
          <div className="relative rounded-full border border-white/15 bg-black/40 px-4 py-1.5 backdrop-blur-md shadow-xl flex items-center gap-3">
            <span className="text-center font-bold text-[11px] sm:text-xs text-white/90 tracking-wide">
              {SHAYARIS[shayariIndex]}
            </span>
            <button
              onClick={() => setShayariIndex((prev) => (prev + 1) % SHAYARIS.length)}
              className="text-white/50 hover:text-white transition-transform active:scale-90"
              title="Change Shayari"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path><path d="M3 22v-6h6"></path><path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path></svg>
            </button>
          </div>
        </div>

        {/* ULTRA-COMPACT VINYL PLAYER CARD WITH REAL YOUTUBE AUDIO ENGINE */}
        {mode === "cassette" && (
          <div className="relative flex w-full min-w-0 items-center pl-10 sm:pl-12">
            {/* PROMINENT OVERLAPPING ROTATING VINYL DISC WITH YT VIDEO INSIDE */}
            <div className="absolute -left-5 z-20 flex items-center justify-center sm:-left-6">
              <div
                onClick={togglePlay}
                title="Click to Play / Pause Music"
                className="relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-full bg-transparent shadow-[0_12px_35px_rgba(0,0,0,0.75)] border-2 border-zinc-700/20 sm:h-32 sm:w-32 animate-vinyl-spin transition-transform hover:scale-105 active:scale-95"
                style={{ animationPlayState: playing ? "running" : "paused" }}
              >
                {/* Vinyl Grooves texture rings */}
                <div className="absolute inset-1 rounded-full border border-white/5 pointer-events-none" />
                <div className="absolute inset-2.5 rounded-full border border-white/10 pointer-events-none" />
                <div className="absolute inset-4 rounded-full border border-white/5 pointer-events-none" />

                {/* Visual-only center disc label (no iframe here) */}
                <div className="relative flex h-[4.75rem] w-[4.75rem] items-center justify-center overflow-hidden rounded-full border border-white/30 bg-black shadow-inner pointer-events-none sm:h-[5.25rem] sm:w-[5.25rem]">
                  <Image
                    src={discPosterUrl}
                    alt={currentTrack.title}
                    fill
                    sizes="84px"
                    className="rounded-full object-cover"
                    unoptimized
                  />
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.18),transparent_40%),radial-gradient(circle_at_70%_75%,rgba(0,0,0,0.25),transparent_50%)] pointer-events-none" />
                  <div className="absolute inset-[5px] rounded-full border border-white/15 bg-black/15 shadow-inner" />
                  <div className="absolute inset-x-0.5 bottom-0.5 rounded-full border border-white/15 bg-black/65 px-2 py-1 text-center backdrop-blur-[1px]">
                    <div className="truncate font-mono text-[7px] font-bold uppercase tracking-[0.12em] text-highway">
                      Now Playing
                    </div>
                    <div className="truncate text-[8px] font-semibold leading-tight text-white">
                      {currentTrack.title}
                    </div>
                  </div>
                </div>

                {/* Center Spindle Hole */}
                <div className="absolute flex h-5 w-5 items-center justify-center rounded-full bg-zinc-200 shadow-md sm:h-6 sm:w-6 pointer-events-none">
                  <div className="h-1.5 w-1.5 rounded-full bg-black sm:h-2 sm:w-2" />
                </div>
              </div>
            </div>

            {/* DARK PILL BAR — Connected to YouTube Song & Controls */}
            <div className="relative z-10 flex flex-1 min-w-0 flex-col rounded-2xl bg-black/20 pl-14 pr-3 pt-2.5 pb-2 text-bone shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-md border border-white/10 sm:pl-16 sm:pr-4">
              {/* Row 1: Title + Artist (left) | Controls (right) */}
              <div className="flex items-center justify-between gap-2">
                {/* Left: Song Title + Artist + Track Badge */}
                <div className="min-w-0 flex-1 leading-tight">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span className="shrink-0 font-mono text-[9px] font-bold text-highway">#{currentTrack.id}</span>
                    <h3 className="truncate text-xs font-bold text-white sm:text-[13px]">
                      {currentTrack.title}
                    </h3>
                  </div>
                  <p className="truncate text-[10px] font-medium text-white/55">
                    {currentTrack.artist}
                  </p>
                </div>

                {/* Right: Tracklist Toggle | Prev | Play | Next | Volume */}
                <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
                  {/* Track List Toggle */}
                  <button
                    type="button"
                    onClick={() => {
                      const nextState = !showTrackList;
                      setShowTrackList(nextState);
                      window.dispatchEvent(new CustomEvent("toggle-sidebar", { detail: { open: nextState } }));
                    }}
                    aria-label="Track List"
                    title={`Choose from ${playlistTracks.length} Rickshaw Songs`}
                    className={`transition-colors ${showTrackList ? "text-highway font-bold" : "text-white/40 hover:text-white"}`}
                  >
                    <ListMusic className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous Track"
                    className="text-white/80 hover:text-white transition-transform hover:scale-110 active:scale-95"
                  >
                    <SkipBack className="h-4 w-4" fill="currentColor" />
                  </button>

                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={playing ? "Pause" : "Play"}
                    className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 ring-2 ring-bone/20 hover:ring-[#FF0000]/50"
                  >
                    <img 
                      src="/assets/audio/download (31).jpg" 
                      alt="Play/Pause" 
                      className={`h-full w-full object-cover transition-transform duration-300 ${playing ? "scale-95 opacity-80" : "scale-100 opacity-100"}`} 
                    />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next Track"
                    className="text-white/80 hover:text-white transition-transform hover:scale-110 active:scale-95"
                  >
                    <SkipForward className="h-4 w-4" fill="currentColor" />
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute" : "Mute"}
                    className="text-white/40 hover:text-white transition-colors"
                  >
                    {isMuted ? (
                      <VolumeX className="h-3.5 w-3.5 text-red-400" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Row 2: Progress bar + timestamps */}
              <div className="mt-2 space-y-0.5">
                <input
                  type="range"
                  min={0}
                  max={currentTrack.duration}
                  step={1}
                  value={currentTime}
                  onChange={handleSeek}
                  className="h-1 w-full cursor-pointer appearance-none rounded-full focus:outline-none"
                  style={{
                    background: `linear-gradient(to right, rgba(255,255,255,0.9) ${(currentTime / currentTrack.duration) * 100}%, rgba(255,255,255,0.2) ${(currentTime / currentTrack.duration) * 100}%)`,
                  }}
                />
                <div className="flex justify-between font-mono text-[8px] leading-none text-white/35">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(currentTrack.duration)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SPOTIFY MODE EMBED */}
        {mode === "spotify" && (
          <div className="w-full space-y-2 rounded-3xl border border-[#1DB954]/30 bg-black/90 p-3 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-center justify-between px-1">
              <span className="flex items-center gap-1.5 text-xs font-bold text-[#1DB954]">
                <Disc className="h-4 w-4" /> Spotify Player
              </span>
              <button
                onClick={() => setMode("cassette")}
                className="flex items-center gap-1 rounded-lg bg-white/10 px-2 py-0.5 text-[10px] text-bone hover:bg-white/20 transition-colors"
              >
                <ArrowLeft className="h-3 w-3" /> Back to Cassette CD
              </button>
            </div>

            <iframe
              src={spotifyEmbedUrl}
              width="100%"
              height="152"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="border-0 rounded-2xl"
            />

            <div className="flex items-center justify-between text-[10px] text-bone/70 px-1">
              <span className="font-semibold text-[#1DB954]">Presets:</span>
              <div className="flex gap-1">
                {SPOTIFY_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() =>
                      setSpotifyEmbedUrl(
                        `https://open.spotify.com/embed/${preset.type}/${preset.spotifyId}?utm_source=generator&theme=0`
                      )
                    }
                    className="rounded-md border border-[#1DB954]/30 bg-[#1DB954]/10 px-2 py-0.5 text-[9px] text-[#1DB954] hover:bg-[#1DB954]/20 transition-colors"
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* YOUTUBE MUSIC MODE EMBED — Expanded Video View */}
        {mode === "youtube" && (
          <div className="w-full space-y-2.5 rounded-3xl border border-[#FF0000]/40 bg-black/95 p-3.5 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#FF0000]">
                  <Youtube className="h-4 w-4" /> YouTube Video Player • 90s Hits
                </span>
                <span className="rounded-full bg-[#FF0000]/20 px-2 py-0.5 font-mono text-[9px] text-[#FF0000] border border-[#FF0000]/30 font-bold">
                  {playlistTracks.length} Songs
                </span>
              </div>
              <button
                onClick={() => setMode("cassette")}
                className="flex items-center gap-1 rounded-lg bg-white/10 px-2 py-0.5 text-[10px] text-bone hover:bg-white/20 transition-colors"
              >
                <ArrowLeft className="h-3 w-3" /> Back to Cassette CD
              </button>
            </div>

            {/* Expanded Video IFrame Embed */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#FF0000]/30 bg-black shadow-lg">
              <iframe
                key={`yt_expanded_${youtubePlaylistId}_${trackIndex}`}
                src={`https://www.youtube.com/embed?listType=playlist&list=${youtubePlaylistId}&autoplay=1&enablejsapi=1`}
                title="Rickshaw & Tempo-Wala Playlist"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            {/* Now Playing Banner */}
            <div className="flex items-center justify-between rounded-xl border border-[#FF0000]/30 bg-[#FF0000]/10 px-3 py-1.5 text-xs text-[#FF0000]">
              <div className="flex items-center gap-2 truncate">
                <Music2 className="h-3.5 w-3.5 shrink-0 animate-pulse" />
                <span className="font-bold truncate">
                  #{currentTrack.id}: {currentTrack.title} ({currentTrack.artist})
                </span>
              </div>
              <span className="font-mono text-[10px] opacity-80 shrink-0">
                {currentTrack.time}
              </span>
            </div>

            {/* Scrollable Tracklist Drawer */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-bold text-bone/60 px-1 uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <ListMusic className="h-3 w-3 text-[#FF0000]" /> Select Song from Playlist:
                </span>
                <span>Click to Play</span>
              </div>

              <div className="space-y-1 pr-1">
                {playlistTracks.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectTrack(idx)}
                    className={`flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs transition-all ${
                      trackIndex === idx
                        ? "border border-[#FF0000]/50 bg-[#FF0000]/20 text-white font-bold shadow"
                        : "border border-white/5 bg-white/5 text-bone/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate pr-2">
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-mono font-bold ${
                          trackIndex === idx ? "bg-[#FF0000] text-white" : "bg-white/10 text-bone/60"
                        }`}
                      >
                        {item.id}
                      </span>
                      <span className="truncate">{item.title}</span>
                    </div>
                    <span className="font-mono text-[9px] text-bone/50 shrink-0">{item.time}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
