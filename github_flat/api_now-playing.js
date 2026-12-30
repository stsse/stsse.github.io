const DISCORD_ID = "433991586079178753";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "public, s-maxage=10, stale-while-revalidate=20");

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

  try {
    const response = await fetch(`https://lanyard.rest{DISCORD_ID}`);
    if (!response.ok) {
      return res.status(502).json({ error: "Lanyard request failed" });
    }

    const json = await response.json();
    const data = json.data;

    if (!data || !data.listening_to_spotify || !data.spotify) {
      return res.status(200).json({ isPlaying: false, track: null });
    }

    const spotify = data.spotify;
    return res.status(200).json({
      isPlaying: true,
      track: {
        id: spotify.track_id || null,
        name: spotify.song || "Bilinmeyen parça",
        artists: spotify.artist || "Bilinmeyen sanatçı",
        image: spotify.album_art_url || null,
        url: spotify.track_id ? `https://spotify.com{spotify.track_id}` : null
      }
    });
  } catch (error) {
    console.error("Now-playing endpoint error:", error.message);
    return res.status(503).json({ error: "Could not load now-playing data" });
  }
}
