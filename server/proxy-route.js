// ============================================================
//  proxy-route.js  —  Express proxy for Windows XP IE browser
//  Yahan paste karo apne main server file mein (server.js / index.js / app.js)
//  npm install node-fetch cheerio  (agar pehle se nahi hai)
// ============================================================

import express from "express";
import fetch from "node-fetch";
import * as cheerio from "cheerio";

const router = express.Router();

// ─── Helper: Absolute URL banana ─────────────────────────────────────────────
function resolveUrl(base, relative) {
  try {
    return new URL(relative, base).href;
  } catch {
    return relative;
  }
}

// ─── Helper: HTML ke andar sare relative URLs fix karo ───────────────────────
function rewriteHtml(html, targetUrl, proxyBase) {
  const $ = cheerio.load(html);
  const origin = new URL(targetUrl).origin;

  // Sare links ko proxy se route karo
  $("a[href]").each((_, el) => {
    const href = $(el).attr("href");
    if (!href || href.startsWith("#") || href.startsWith("javascript:")) return;
    const absolute = resolveUrl(targetUrl, href);
    $(el).attr("href", `${proxyBase}?url=${encodeURIComponent(absolute)}`);
  });

  // CSS stylesheets
  $('link[rel="stylesheet"][href]').each((_, el) => {
    const href = $(el).attr("href");
    if (!href) return;
    const absolute = resolveUrl(targetUrl, href);
    $(el).attr("href", `${proxyBase}?url=${encodeURIComponent(absolute)}`);
  });

  // Scripts
  $("script[src]").each((_, el) => {
    const src = $(el).attr("src");
    if (!src) return;
    const absolute = resolveUrl(targetUrl, src);
    $(el).attr("src", `${proxyBase}?url=${encodeURIComponent(absolute)}`);
  });

  // Images
  $("img[src]").each((_, el) => {
    const src = $(el).attr("src");
    if (!src || src.startsWith("data:")) return;
    const absolute = resolveUrl(targetUrl, src);
    $(el).attr("src", `${proxyBase}?url=${encodeURIComponent(absolute)}`);
  });

  // Inline style background-image
  $("[style]").each((_, el) => {
    let style = $(el).attr("style") || "";
    style = style.replace(/url\(['"]?(.*?)['"]?\)/g, (match, p1) => {
      if (p1.startsWith("data:")) return match;
      const absolute = resolveUrl(targetUrl, p1);
      return `url('${proxyBase}?url=${encodeURIComponent(absolute)}')`;
    });
    $(el).attr("style", style);
  });

  // Base tag hata do taaki relative URLs confuse na karein
  $("base").remove();

  // <base> inject karo proxy ke saath
  $("head").prepend(
    `<base href="${proxyBase}?url=${encodeURIComponent(origin)}/">`
  );

  // XP IE mein kaam karne ke liye meta inject
  $("head").prepend(`
    <meta charset="UTF-8">
    <script>
      // Proxy ke andar navigate karne ke liye parent ko batao
      document.addEventListener('click', function(e) {
        var a = e.target.closest('a[href]');
        if (a) {
          var href = a.getAttribute('href');
          if (href && !href.startsWith('#') && !href.startsWith('javascript:')) {
            e.preventDefault();
            window.parent.postMessage({ type: 'IE_NAVIGATE', url: href }, '*');
          }
        }
      }, true);
    </script>
  `);

  return $.html();
}

// ─── Main Proxy Route ─────────────────────────────────────────────────────────
router.get("/api/proxy", async (req, res) => {
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ error: "url parameter required" });
  }

  // Basic URL validation
  let targetUrl;
  try {
    targetUrl = new URL(url);
    if (!["http:", "https:"].includes(targetUrl.protocol)) {
      return res.status(400).json({ error: "Only http/https allowed" });
    }
  } catch {
    return res.status(400).json({ error: "Invalid URL" });
  }

  // Private IP block (security ke liye)
  const hostname = targetUrl.hostname;
  if (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname.startsWith("192.168.") ||
    hostname.startsWith("10.") ||
    hostname.startsWith("172.")
  ) {
    return res.status(403).json({ error: "Private IPs not allowed" });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    const response = await fetch(targetUrl.href, {
      signal: controller.signal,
      headers: {
        // Real browser jaisa lagao
        "User-Agent":
          "Mozilla/5.0 (Windows NT 5.1; rv:109.0) Gecko/20100101 Firefox/109.0",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept-Encoding": "gzip, deflate, br",
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
        // Referrer set karo
        Referer: targetUrl.origin,
      },
      redirect: "follow",
    });

    clearTimeout(timeout);

    // Response headers copy karo, CORS/Frame wale hata do
    const headersToRemove = [
      "x-frame-options",
      "content-security-policy",
      "x-content-type-options",
      "strict-transport-security",
      "permissions-policy",
      "cross-origin-opener-policy",
      "cross-origin-embedder-policy",
      "cross-origin-resource-policy",
    ];

    response.headers.forEach((value, name) => {
      if (!headersToRemove.includes(name.toLowerCase())) {
        try {
          res.setHeader(name, value);
        } catch {}
      }
    });

    // CORS allow karo
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("X-Frame-Options", "ALLOWALL");

    const contentType = response.headers.get("content-type") || "";

    // HTML hai to rewrite karo
    if (contentType.includes("text/html")) {
      const html = await response.text();
      const proxyBase = "/api/proxy";
      const rewritten = rewriteHtml(html, targetUrl.href, proxyBase);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.removeHeader("Content-Encoding"); // cheerio already decompress karta hai
      return res.send(rewritten);
    }

    // CSS mein bhi URLs fix karo
    if (contentType.includes("text/css")) {
      let css = await response.text();
      css = css.replace(/url\(['"]?(.*?)['"]?\)/g, (match, p1) => {
        if (p1.startsWith("data:")) return match;
        const absolute = resolveUrl(targetUrl.href, p1);
        return `url('/api/proxy?url=${encodeURIComponent(absolute)}')`;
      });
      res.setHeader("Content-Type", "text/css");
      res.removeHeader("Content-Encoding");
      return res.send(css);
    }

    // Binary files (images, fonts, etc.) stream karo
    const buffer = await response.arrayBuffer();
    return res.send(Buffer.from(buffer));

  } catch (err) {
    if (err.name === "AbortError") {
      return res.status(504).json({ error: "Request timed out (15s)" });
    }
    console.error("Proxy error:", err.message);
    return res.status(502).json({ error: `Fetch failed: ${err.message}` });
  }
});

export default router;