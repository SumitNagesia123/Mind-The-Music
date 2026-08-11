import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function musicPlugin() {
  return {
    name: 'music-proxy',
    configureServer(server) {
      // 1. Direct Deezer API Search Proxy (100% accurate mainstream metadata & 1000x1000 HD covers)
      server.middlewares.use('/api/deezer', async (req, res) => {
        try {
          const urlObj = new URL(req.url, 'http://localhost');
          const q = urlObj.searchParams.get('q') || 'top hits';
          const limit = urlObj.searchParams.get('limit') || '30';

          const deezerRes = await fetch(`https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=${limit}`);
          const deezerData = await deezerRes.json();

          res.setHeader('Content-Type', 'application/json');
          return res.end(JSON.stringify(deezerData));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          return res.end(JSON.stringify({ data: [], error: err.message }));
        }
      });

      // 2. Exact Official Music Video YouTube Search Proxy
      server.middlewares.use('/api/yt-search', async (req, res) => {
        try {
          const urlObj = new URL(req.url, 'http://localhost');
          const q = urlObj.searchParams.get('q') || '';
          const searchQuery = `${q} Official Music Video`;
          const targetUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;

          const ytRes = await fetch(targetUrl, {
            headers: {
              "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            },
          });

          const html = await ytRes.text();
          const matches = [...html.matchAll(/"videoId":"([a-zA-Z0-9_-]{11})"/g)];
          const videoId = matches[0]?.[1] || matches[1]?.[1] || null;

          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ videoId }));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ videoId: null, error: err.message }));
        }
      });
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), musicPlugin()],
})
