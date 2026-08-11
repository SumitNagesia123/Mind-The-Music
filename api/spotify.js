// Vercel Serverless Function Handler for Spotify & Deezer API Proxy
let cachedToken = null;
let tokenExpiresAt = 0;

const CLIENT_ID = process.env.VITE_SPOTIFY_CLIENT_ID || "46563f523f6e467989200b2ad32b8a18";
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET || "f5f02f5275a449dba954b2e003b4b361";

async function getAccessToken() {
  const now = Date.now();
  if (cachedToken && now < tokenExpiresAt - 60000) {
    return cachedToken;
  }
  const credentials = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64");
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Authorization": `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  if (!response.ok) throw new Error("Token fetch failed");
  const data = await response.json();
  cachedToken = data.access_token;
  tokenExpiresAt = now + data.expires_in * 1000;
  return cachedToken;
}

export default async function handler(req, res) {
  const { q = "top hits", limit = "30" } = req.query;

  // 1. Try Spotify API
  try {
    const token = await getAccessToken();
    const targetUrl = `https://api.spotify.com/v1/search?q=${encodeURIComponent(q)}&type=track&limit=${limit}`;
    const spotifyRes = await fetch(targetUrl, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (spotifyRes.ok) {
      const data = await spotifyRes.json();
      if (data.tracks?.items?.length) {
        return res.status(200).json(data);
      }
    }
  } catch (err) {
    console.warn("Spotify API error:", err);
  }

  // 2. Deezer API Fallback
  try {
    const deezerRes = await fetch(`https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=${limit}`);
    const deezerData = await deezerRes.json();
    if (deezerData.data?.length) {
      const formatted = {
        tracks: {
          items: deezerData.data.map((d) => ({
            id: d.id,
            name: d.title,
            artists: [{ name: d.artist?.name || "Unknown Artist" }],
            album: {
              name: d.album?.title || "Single",
              images: [
                { url: d.album?.cover_xl || d.album?.cover_big || d.album?.cover_medium },
                { url: d.album?.cover_medium },
              ],
            },
            duration_ms: (d.duration || 180) * 1000,
            preview_url: d.preview,
            external_urls: { spotify: d.link },
          })),
        },
      };
      return res.status(200).json(formatted);
    }
  } catch (err) {
    console.error("Deezer API error:", err);
  }

  return res.status(200).json({ tracks: { items: [] } });
}
