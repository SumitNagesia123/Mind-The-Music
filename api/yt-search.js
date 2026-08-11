// Serverless function handler for exact Official Music Video YouTube search
export default async function handler(req, res) {
  try {
    const { q = "" } = req.query;
    const targetUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(q + " Official Music Video")}`;

    const ytRes = await fetch(targetUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });

    const html = await ytRes.text();
    const matches = [...html.matchAll(/"videoId":"([a-zA-Z0-9_-]{11})"/g)];
    const videoId = matches[0]?.[1] || matches[1]?.[1] || null;

    res.setHeader("Cache-Control", "s-maxage=86400, stale-while-revalidate");
    return res.status(200).json({ videoId });
  } catch (err) {
    return res.status(500).json({ videoId: null, error: err.message });
  }
}
