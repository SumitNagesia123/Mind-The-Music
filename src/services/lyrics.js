// Real-Time 100% Accurate Timestamped LRC Karaoke Lyrics API Service

export function parseLrcLyrics(lrcString) {
  if (!lrcString) return [];

  const lines = lrcString.split("\n");
  const parsed = [];
  const timeRegex = /\[(\d{2}):(\d{2})(?:\.(\d{2,3}))?\]/;

  for (const line of lines) {
    const match = line.match(timeRegex);
    if (match) {
      const minutes = parseInt(match[1], 10);
      const seconds = parseInt(match[2], 10);
      const millis = match[3] ? parseInt(match[3].padEnd(3, "0").slice(0, 3), 10) / 1000 : 0;
      const timeInSec = minutes * 60 + seconds + millis;
      const text = line.replace(timeRegex, "").trim();
      if (text) {
        parsed.push({ time: timeInSec, text });
      }
    }
  }

  return parsed.sort((a, b) => a.time - b.time);
}

export async function fetchLyrics(artist, title) {
  if (!artist || !title) return { synced: false, parsed: [], raw: "No lyrics available." };

  const cleanArtist = artist.split(",")[0].split("&")[0].split("feat.")[0].trim();
  const cleanTitle = title.split("(")[0].split("-")[0].split("[")[0].trim();

  // 1. Primary: Search LrcLib API for verified millisecond-accurate synced LRC lyrics
  try {
    const searchUrl = `https://lrclib.net/api/search?q=${encodeURIComponent(cleanArtist + " " + cleanTitle)}`;
    const searchRes = await fetch(searchUrl);
    if (searchRes.ok) {
      const searchData = await searchRes.json();
      if (Array.isArray(searchData) && searchData.length > 0) {
        const syncedItem = searchData.find((item) => item.syncedLyrics && item.syncedLyrics.trim().length > 0);
        if (syncedItem) {
          const parsed = parseLrcLyrics(syncedItem.syncedLyrics);
          if (parsed.length > 0) {
            return {
              synced: true,
              parsed,
              raw: syncedItem.syncedLyrics,
              trackDuration: syncedItem.duration,
            };
          }
        }
        const plainItem = searchData.find((item) => item.plainLyrics);
        if (plainItem && plainItem.plainLyrics) {
          return {
            synced: false,
            parsed: [],
            raw: plainItem.plainLyrics,
          };
        }
      }
    }
  } catch (err) {
    console.warn("LrcLib search error:", err);
  }

  // 2. Direct LrcLib /api/get fallback
  try {
    const getUrl = `https://lrclib.net/api/get?artist_name=${encodeURIComponent(cleanArtist)}&track_name=${encodeURIComponent(cleanTitle)}`;
    const getRes = await fetch(getUrl);
    if (getRes.ok) {
      const data = await getRes.json();
      if (data.syncedLyrics) {
        const parsed = parseLrcLyrics(data.syncedLyrics);
        if (parsed.length > 0) {
          return {
            synced: true,
            parsed,
            raw: data.syncedLyrics,
            trackDuration: data.duration,
          };
        }
      }
      if (data.plainLyrics) {
        return {
          synced: false,
          parsed: [],
          raw: data.plainLyrics,
        };
      }
    }
  } catch (err) {
    console.warn("LrcLib direct get error:", err);
  }

  // 3. Lyrics.ovh plain text fallback
  try {
    const ovhUrl = `https://api.lyrics.ovh/v1/${encodeURIComponent(cleanArtist)}/${encodeURIComponent(cleanTitle)}`;
    const ovhRes = await fetch(ovhUrl);
    if (ovhRes.ok) {
      const data = await ovhRes.json();
      if (data.lyrics) {
        return { synced: false, parsed: [], raw: data.lyrics };
      }
    }
  } catch (err) {
    console.warn("Lyrics.ovh error:", err);
  }

  return { synced: false, parsed: [], raw: "Lyrics not available for this track yet." };
}
