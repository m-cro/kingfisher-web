import { serve } from "bun";
import { resolve, sep } from "path";
import { statSync } from "fs";

const PORT = process.env.PORT || 5903;
const DIST_ROOT = resolve("./dist");
const INDEX_HTML = resolve(DIST_ROOT, "index.html");
const US_VISITOR_HEADER = "x-kf-us-visitor";
const US_STATE_HEADER = "x-kf-state";

function logUsPageView(req, url) {
  const acceptsHtml = req.headers.get("accept")?.includes("text/html");
  const isUsVisitor = req.headers.get(US_VISITOR_HEADER) === "1";

  // Log document requests only. Static assets otherwise produce several records
  // for each page view.
  if (req.method !== "GET" || !acceptsHtml || !isUsVisitor) {
    return;
  }

  console.log(JSON.stringify({
    event: "us_visitor_page_view",
    timestamp: new Date().toISOString(),
    ip: req.headers.get("cf-connecting-ip"),
    state: req.headers.get(US_STATE_HEADER),
    path: url.pathname,
    referrer: req.headers.get("referer"),
  }));
}

serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    logUsPageView(req, url);

    let decodedPath;
    try {
      decodedPath = decodeURIComponent(url.pathname);
    } catch {
      return new Response("Bad Request", { status: 400 });
    }

    let filePath = INDEX_HTML;
    if (decodedPath !== "/") {
      const candidate = resolve(DIST_ROOT, "." + decodedPath);
      if (candidate.startsWith(DIST_ROOT + sep)) {
        try {
          if (statSync(candidate).isFile()) {
            filePath = candidate;
          }
        } catch {
          // File does not exist; fall back to SPA index.html
        }
      }
    }

    return new Response(Bun.file(filePath));
  },
});

console.log(`Web server running on port ${PORT}`);
