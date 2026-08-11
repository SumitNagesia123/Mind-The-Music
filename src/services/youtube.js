// YouTube Service & Instant IFrame API manager

const videoCache = new Map();

/**
 * Fetch videoId for a given track — prioritizes "Topic" auto-generated audio channel
 * which starts at EXACTLY second 0, perfectly matching LRC lyric timestamps.
 */
export async function getYouTubeVideoId(artist, title) {
  const cacheKey = `${artist} - ${title}`.toLowerCase().trim();
  if (videoCache.has(cacheKey)) {
    return videoCache.get(cacheKey);
  }

  // Check localStorage cache
  try {
    const stored = localStorage.getItem(`yt_vid_${cacheKey}`);
    if (stored) {
      videoCache.set(cacheKey, stored);
      return stored;
    }
  } catch { /* ignore */ }

  const save = (id) => {
    videoCache.set(cacheKey, id);
    try { localStorage.setItem(`yt_vid_${cacheKey}`, id); } catch {}
    return id;
  };

  // Strategy: try multiple searches in priority order.
  // "Topic" channel videos are YouTube Music auto-generated audio-only uploads.
  // They start at EXACTLY second 0 — perfect for LRC synchronization.
  const strategies = [
    `${artist} ${title} Topic`,              // YouTube Music "Topic" - BEST for LRC sync
    `${artist} ${title} Official Audio`,     // Official Audio upload - also clean start
    `${artist} - ${title}`,                  // Generic match fallback
  ];

  for (const query of strategies) {
    try {
      const res = await fetch(`/api/yt-search?q=${encodeURIComponent(query)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.videoId) {
          return save(data.videoId);
        }
      }
    } catch (err) {
      console.warn("YouTube proxy search failed:", query, err);
    }
  }

  return null;
}

/**
 * Load YouTube IFrame API script into document head if not loaded
 */
export function loadYouTubeIframeApi() {
  return new Promise((resolve) => {
    if (window.YT && window.YT.Player) {
      resolve(window.YT);
      return;
    }

    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (previousCallback) previousCallback();
      resolve(window.YT);
    };

    if (!document.getElementById("yt-iframe-script")) {
      const tag = document.createElement("script");
      tag.id = "yt-iframe-script";
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }
  });
}
