import { NextResponse } from "next/server";

type PlaylistTrack = {
  id: number;
  title: string;
  artist: string;
  start: number;
  time: string;
  duration: number;
  videoId: string;
  thumbnailUrl: string;
};

const DEFAULT_PLAYLIST_ID = "PLeatb7hupNV_AWUl_7ttbsKeCQh8tF5N4";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
}

function parseDuration(isoDuration: string) {
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  const hours = Number(match[1] ?? 0);
  const minutes = Number(match[2] ?? 0);
  const seconds = Number(match[3] ?? 0);
  return hours * 3600 + minutes * 60 + seconds;
}

function textFromRuns(value: any) {
  if (!value) return "";
  if (typeof value.simpleText === "string") return value.simpleText;
  if (Array.isArray(value.runs)) {
    return value.runs.map((run: any) => run?.text ?? "").join("").trim();
  }
  return "";
}

function extractBalancedObject(source: string, marker: string) {
  const markerIndex = source.indexOf(marker);
  if (markerIndex < 0) return null;
  const objectStart = source.indexOf("{", markerIndex);
  if (objectStart < 0) return null;

  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = objectStart; index < source.length; index++) {
    const char = source[index];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === '"') {
        inString = false;
      }
      continue;
    }

    if (char === '"') {
      inString = true;
      continue;
    }
    if (char === "{") depth += 1;
    if (char === "}") depth -= 1;
    if (depth === 0) {
      return source.slice(objectStart, index + 1);
    }
  }
  return null;
}

function extractInitialData(html: string) {
  const markers = [
    'var ytInitialData = ',
    'window["ytInitialData"] = ',
    "ytInitialData = ",
  ];

  for (const marker of markers) {
    const jsonText = extractBalancedObject(html, marker);
    if (!jsonText) continue;
    try {
      return JSON.parse(jsonText);
    } catch (_) {}
  }

  return null;
}

function extractYtCfg(html: string) {
  const markerIndex = html.indexOf("ytcfg.set(");
  if (markerIndex < 0) return null;
  const objectStart = html.indexOf("{", markerIndex);
  if (objectStart < 0) return null;

  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = objectStart; index < html.length; index++) {
    const char = html[index];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === '"') {
        inString = false;
      }
      continue;
    }

    if (char === '"') {
      inString = true;
      continue;
    }
    if (char === "{") depth += 1;
    if (char === "}") depth -= 1;
    if (depth === 0) {
      try {
        return JSON.parse(html.slice(objectStart, index + 1));
      } catch (_) {
        return null;
      }
    }
  }

  return null;
}

function deriveArtist(title: string, fallback?: string) {
  const separators = [" - ", " | ", " · ", " – ", " — ", " / "];
  for (const separator of separators) {
    if (title.includes(separator)) {
      const parts = title.split(separator).map((part) => part.trim()).filter(Boolean);
      if (parts.length >= 2) {
        return parts[parts.length - 1];
      }
    }
  }
  return fallback ?? "";
}

function collectPlaylistVideos(node: any, tracks: any[], continuationTokens: Set<string>, seen = new Set<any>()) {
  if (!node || typeof node !== "object" || seen.has(node)) return;
  seen.add(node);

  if (Array.isArray(node)) {
    for (const item of node) {
      collectPlaylistVideos(item, tracks, continuationTokens, seen);
    }
    return;
  }

  if (node.playlistVideoRenderer) {
    const renderer = node.playlistVideoRenderer;
    const videoId = renderer.videoId ?? "";
    const title = textFromRuns(renderer.title);
    const artist = textFromRuns(renderer.shortBylineText) || deriveArtist(title, textFromRuns(renderer.longBylineText));
    const durationText = textFromRuns(renderer.lengthText);
    const duration = Number(renderer.lengthSeconds ?? parseDuration(durationText ? `PT${durationText}` : "PT0S")) || 0;
    const thumbnailUrl =
      renderer.thumbnail?.thumbnails?.[renderer.thumbnail.thumbnails.length - 1]?.url ??
      `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

    if (videoId && title) {
      tracks.push({
        videoId,
        title,
        artist,
        duration,
        thumbnailUrl,
      });
    }
  }

  if (node.continuationItemRenderer?.continuationEndpoint?.continuationCommand?.token) {
    continuationTokens.add(node.continuationItemRenderer.continuationEndpoint.continuationCommand.token);
  }

  for (const value of Object.values(node)) {
    collectPlaylistVideos(value, tracks, continuationTokens, seen);
  }
}

async function fetchHtmlPlaylist(playlistId: string) {
  const response = await fetch(`https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}&hl=en&gl=US`, {
    cache: "no-store",
    headers: {
      "user-agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
      "accept-language": "en-US,en;q=0.9",
    },
  });

  if (!response.ok) {
    throw new Error(`playlist page failed: ${response.status}`);
  }

  return response.text();
}

async function fetchContinuation(token: string, ytcfg: any) {
  const apiKey = ytcfg?.INNERTUBE_API_KEY;
  const clientName = ytcfg?.INNERTUBE_CLIENT_NAME ?? "1";
  const clientVersion = ytcfg?.INNERTUBE_CLIENT_VERSION ?? "2.20260807.00.00";

  if (!apiKey) {
    throw new Error("missing innertube api key");
  }

  const response = await fetch(`https://www.youtube.com/youtubei/v1/browse?key=${encodeURIComponent(apiKey)}`, {
    method: "POST",
    cache: "no-store",
    headers: {
      "content-type": "application/json",
      "x-youtube-client-name": String(clientName),
      "x-youtube-client-version": String(clientVersion),
      origin: "https://www.youtube.com",
      referer: "https://www.youtube.com/",
    },
    body: JSON.stringify({
      context: {
        client: {
          clientName: String(clientName),
          clientVersion: String(clientVersion),
          hl: "en",
          gl: "US",
        },
      },
      continuation: token,
    }),
  });

  if (!response.ok) {
    throw new Error(`continuation failed: ${response.status}`);
  }

  return response.json();
}

async function fetchFromYouTubePage(playlistId: string) {
  const html = await fetchHtmlPlaylist(playlistId);
  const initialData = extractInitialData(html);
  const ytcfg = extractYtCfg(html);

  if (!initialData) {
    throw new Error("could not parse ytInitialData");
  }

  const rawTracks: Array<{ videoId: string; title: string; artist: string; duration: number; thumbnailUrl: string }> = [];
  const continuationTokens = new Set<string>();
  collectPlaylistVideos(initialData, rawTracks, continuationTokens);

  const queuedTokens = Array.from(continuationTokens);
  const visitedTokens = new Set<string>();
  while (queuedTokens.length > 0) {
    const token = queuedTokens.shift();
    if (!token || visitedTokens.has(token)) continue;
    visitedTokens.add(token);

    try {
      const continuationData = await fetchContinuation(token, ytcfg);
      const continuationTracks: Array<{ videoId: string; title: string; artist: string; duration: number; thumbnailUrl: string }> = [];
      const moreTokens = new Set<string>();
      collectPlaylistVideos(continuationData, continuationTracks, moreTokens);

      for (const track of continuationTracks) {
        rawTracks.push(track);
      }
      for (const nextToken of moreTokens) {
        if (!visitedTokens.has(nextToken)) queuedTokens.push(nextToken);
      }
    } catch (_) {
      break;
    }
  }

  const tracks: PlaylistTrack[] = rawTracks.map((track, index) => ({
    id: index + 1,
    title: track.title,
    artist: track.artist,
    start: 0,
    time: formatTime(track.duration),
    duration: track.duration,
    videoId: track.videoId,
    thumbnailUrl: track.thumbnailUrl,
  }));

  return tracks;
}

async function fetchWithYoutubeApi(playlistId: string, apiKey: string) {
  const url = new URL("https://www.googleapis.com/youtube/v3/playlistItems");
  url.searchParams.set("part", "snippet,contentDetails");
  url.searchParams.set("playlistId", playlistId);
  url.searchParams.set("maxResults", "50");
  url.searchParams.set("key", apiKey);

  const response = await fetch(url.toString(), { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`playlistItems.list failed: ${response.status}`);
  }

  const data = await response.json();
  const items = Array.isArray(data.items) ? data.items : [];
  const videoIds = items
    .map((item: any) => item.contentDetails?.videoId || item.snippet.resourceId?.videoId)
    .filter((videoId: any): videoId is string => Boolean(videoId));

  const details = new Map<string, { duration: number; thumbnailUrl: string; channelTitle: string }>();
  if (videoIds.length > 0) {
    const videosUrl = new URL("https://www.googleapis.com/youtube/v3/videos");
    videosUrl.searchParams.set("part", "snippet,contentDetails");
    videosUrl.searchParams.set("id", videoIds.join(","));
    videosUrl.searchParams.set("key", apiKey);

    const videosResponse = await fetch(videosUrl.toString(), { cache: "no-store" });
    if (videosResponse.ok) {
      const videosData = await videosResponse.json();
      for (const item of videosData.items ?? []) {
        const thumbnailUrl =
          item?.snippet?.thumbnails?.maxres?.url ??
          item?.snippet?.thumbnails?.high?.url ??
          item?.snippet?.thumbnails?.medium?.url ??
          item?.snippet?.thumbnails?.default?.url ??
          `https://img.youtube.com/vi/${item.id}/hqdefault.jpg`;

        details.set(item.id, {
          duration: parseDuration(item?.contentDetails?.duration ?? "PT0S"),
          thumbnailUrl,
          channelTitle: item?.snippet?.channelTitle ?? "",
        });
      }
    }
  }

  return items
    .map((item: any, index: number) => {
      const videoId = item.contentDetails?.videoId || item.snippet.resourceId?.videoId || "";
      const detail = details.get(videoId);
      const title = item.snippet.title || "";
      const artist = deriveArtist(title, detail?.channelTitle || item.snippet.channelTitle || "");
      const duration = detail?.duration ?? 0;
      const thumbnailUrl =
        detail?.thumbnailUrl ||
        item?.snippet?.thumbnails?.high?.url ||
        item?.snippet?.thumbnails?.medium?.url ||
        item?.snippet?.thumbnails?.default?.url ||
        `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

      return {
        id: index + 1,
        title,
        artist,
        start: 0,
        time: formatTime(duration),
        duration,
        videoId,
        thumbnailUrl,
      };
    })
    .filter((item: PlaylistTrack) => Boolean(item.videoId));
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const playlistId = url.searchParams.get("playlistId") || DEFAULT_PLAYLIST_ID;
  const apiKey = process.env.YOUTUBE_API_KEY ?? process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;

  try {
    if (apiKey) {
      const tracks = await fetchWithYoutubeApi(playlistId, apiKey);
      return NextResponse.json({ tracks, source: "youtube_data_api" });
    }

    const tracks = await fetchFromYouTubePage(playlistId);
    return NextResponse.json({ tracks, source: "youtube_page_scrape" });
  } catch (error) {
    return NextResponse.json(
      {
        tracks: [],
        source: "error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
