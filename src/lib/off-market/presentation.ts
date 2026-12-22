export interface OffMarketPresentation {
  html: string;
  path: string;
  title: string;
  description: string;
  images: readonly string[];
  shareImage: string;
  shareImageAlt: string;
  shareImageWidth: number;
  shareImageHeight: number;
}

function escapeAttribute(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// Keep each supplied standalone document isolated from the main site's styles.
// Only media URLs and share metadata are substituted; its design and script stay intact.
export function createOffMarketResponse(presentation: OffMarketPresentation, origin: string) {
  const pageUrl = new URL(presentation.path, origin).href;
  const imageUrl = new URL(presentation.shareImage, origin).href;
  const tags = [
    ["name", "description", presentation.description],
    ["property", "og:title", presentation.title],
    ["property", "og:description", presentation.description],
    ["property", "og:type", "website"],
    ["property", "og:locale", "fr_FR"],
    ["property", "og:url", pageUrl],
    ["property", "og:image", imageUrl],
    ["property", "og:image:type", "image/jpeg"],
    ["property", "og:image:alt", presentation.shareImageAlt],
    ["property", "og:image:width", String(presentation.shareImageWidth)],
    ["property", "og:image:height", String(presentation.shareImageHeight)],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", presentation.title],
    ["name", "twitter:description", presentation.description],
    ["name", "twitter:image", imageUrl],
  ].map(([attribute, key, value]) => `<meta ${attribute}="${key}" content="${escapeAttribute(value)}">`).join("\n");

  const html = presentation.html.replace(/\{\{image:(\d+)\}\}/g, (_, index: string) => {
    const image = presentation.images[Number(index)];
    if (!image) throw new Error(`Missing off-market image ${index}`);
    return escapeAttribute(image);
  }).replace("</head>", `${tags}\n</head>`);

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Cache-Control": "public, max-age=300",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    },
  });
}