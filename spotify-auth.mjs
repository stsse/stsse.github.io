/**
 * Spotify PKCE ile tek seferlik yetkilendirme.
 * Çıktıdaki refresh token'ı Vercel Environment Variables'a kaydet.
 * Client Secret kullanmaz.
 */
import { createServer } from "node:http";
import { createHash, randomBytes } from "node:crypto";

const CLIENT_ID = "BURAYA_SPOTIFY_CLIENT_ID_YAZ";
const REDIRECT_URI = "http://127.0.0.1:8888/callback";
const SCOPE = "user-read-currently-playing";

if (!CLIENT_ID || CLIENT_ID === "BURAYA_SPOTIFY_CLIENT_ID_YAZ") {
  console.error("Önce scripts/spotify-auth.mjs dosyasındaki CLIENT_ID alanına Spotify Client ID değerini yaz.");
  process.exit(1);
}

const verifier = randomBytes(64).toString("base64url");
const challenge = createHash("sha256").update(verifier).digest("base64url");
const state = randomBytes(24).toString("hex");

const server = createServer(async (request, response) => {
  const callbackUrl = new URL(request.url || "/", REDIRECT_URI);
  if (callbackUrl.pathname !== "/callback") {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  if (callbackUrl.searchParams.get("state") !== state) {
    response.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("State kontrolü başarısız. Bu pencereyi kapatıp scripti yeniden çalıştır.");
    server.close();
    return;
  }

  const authorizationError = callbackUrl.searchParams.get("error");
  const code = callbackUrl.searchParams.get("code");
  if (authorizationError || !code) {
    response.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Spotify izni verilmedi. Terminal penceresine bakabilirsin.");
    console.error("Spotify authorization error:", authorizationError || "authorization code missing");
    server.close();
    return;
  }

  try {
    const body = new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: REDIRECT_URI,
      client_id: CLIENT_ID,
      code_verifier: verifier
    });

    const tokenResponse = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body
    });
    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok || !tokenData.refresh_token) {
      console.error("Token alınamadı:", tokenData.error_description || tokenData.error || tokenResponse.status);
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Spotify token alınamadı. Terminaldeki hata mesajını kontrol et.");
      server.close();
      return;
    }

    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    response.end("<!doctype html><html lang='tr'><meta charset='utf-8'><title>Spotify tamam</title><body style='font:16px system-ui;background:#101318;color:#fff;padding:40px'><h1>Spotify bağlantısı tamamlandı.</h1><p>Bu sekmeyi kapatıp terminaldeki refresh token değerini kopyalayabilirsin.</p></body></html>");

    console.log("\nSpotify yetkilendirmesi başarılı.");
    console.log("Vercel Environment Variables bölümüne şu iki değişkeni ekle:");
    console.log("SPOTIFY_CLIENT_ID =", CLIENT_ID);
    console.log("SPOTIFY_REFRESH_TOKEN =", tokenData.refresh_token);
    console.log("\nRefresh token'ı kimseyle paylaşma ve GitHub'a yükleme.\n");
    server.close();
  } catch (error) {
    console.error("Token isteği başarısız:", error.message);
    response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Token isteğinde hata oluştu. Terminale bak.");
    server.close();
  }
});

server.on("error", error => {
  if (error.code === "EADDRINUSE") {
    console.error("8888 portu kullanımda. Bu portu kullanan uygulamayı kapatıp tekrar dene.");
  } else {
    console.error("Yerel yetkilendirme sunucusu başlatılamadı:", error.message);
  }
  process.exitCode = 1;
});

server.listen(8888, "127.0.0.1", () => {
  const authorizeUrl = new URL("https://accounts.spotify.com/authorize");
  authorizeUrl.search = new URLSearchParams({
    client_id: CLIENT_ID,
    response_type: "code",
    redirect_uri: REDIRECT_URI,
    state,
    scope: SCOPE,
    code_challenge_method: "S256",
    code_challenge: challenge
  }).toString();

  console.log("\n1) Aşağıdaki adresi tarayıcıda aç ve kendi Spotify hesabınla izin ver:\n");
  console.log(authorizeUrl.toString());
  console.log("\n2) Onaydan sonra bu terminal refresh token'ı gösterecek.\n");
});
