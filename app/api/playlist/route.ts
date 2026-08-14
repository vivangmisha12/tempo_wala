import { NextResponse } from "next/server";
import { Innertube } from "youtubei.js";

// Helper to convert "5:04" or "1:05:04" to seconds
function parseDuration(str: string): number {
  if (!str) return 0;
  const parts = str.split(":").map(Number);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] || 0;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const list = searchParams.get("list");
  
  if (!list) {
    return NextResponse.json({ error: "Missing 'list' parameter" }, { status: 400 });
  }

  try {
    const yt = await Innertube.create();
    let items = [];

    if (list.length === 11) {
      // It's a single video ID
      try {
        const info = await yt.getInfo(list);
        items = [{
          id: info.basic_info.id,
          title: { text: info.basic_info.title },
          author: { name: info.basic_info.channel?.name || info.basic_info.author },
          duration: { 
            seconds: info.basic_info.duration,
            text: `${Math.floor((info.basic_info.duration || 0)/60)}:${String((info.basic_info.duration || 0)%60).padStart(2, '0')}`
          },
          thumbnails: info.basic_info.thumbnail || [],
        }];
      } catch (e) {
        return NextResponse.json({ error: "Video not found" }, { status: 404 });
      }
    } else {
      // It's a playlist ID
      const playlist = await yt.getPlaylist(list);
      if (!playlist || !playlist.items) {
        return NextResponse.json({ error: "Playlist not found or empty" }, { status: 404 });
      }
      items = playlist.items;
    }

    const tracks = items.map((v: any, idx: number) => {
      let title = v.title?.text || v.metadata?.title?.text || "Unknown Title";
      
      // Truncate title at the first occurrence of |, -, [, or ( for clean song names
      title = title.split(/\||\s-\s|\s\[|\s\(/)[0].trim();

      const artist = v.author?.name || v.metadata?.metadata?.metadata_rows?.[0]?.metadata_parts?.[0]?.text?.text || "Unknown Artist";
      const videoId = v.id || v.content_id || "";
      
      let durationStr = "0:00";
      if (v.duration?.text) {
        durationStr = v.duration.text;
      } else if (v.content_image?.overlays) {
        // Find the overlay with a text badge containing ":"
        for (const overlay of v.content_image.overlays) {
          const badgeText = overlay.badges?.[0]?.text;
          if (badgeText && badgeText.includes(":")) {
            durationStr = badgeText;
            break;
          }
        }
      }

      const duration = v.duration?.seconds || parseDuration(durationStr);
      
      let thumbnailUrl = "";
      if (v.thumbnails && v.thumbnails.length > 0) {
        thumbnailUrl = v.thumbnails[0].url;
      } else if (v.content_image?.image && v.content_image.image.length > 0) {
        thumbnailUrl = v.content_image.image[0].url;
      }

      return {
        id: idx + 1,
        title,
        artist,
        start: 0,
        time: durationStr,
        duration,
        videoId,
        thumbnailUrl,
      };
    });

    return NextResponse.json({ tracks });
  } catch (error) {
    console.error("Error fetching playlist:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}


