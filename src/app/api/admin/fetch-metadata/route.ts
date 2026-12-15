import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import type { SourcePlatform } from "@/data/portfolio";

export const dynamic = "force-dynamic";

interface FetchedMetadata {
  externalUrl: string;
  sourcePlatform: SourcePlatform;
  title?: string;
  subtitle?: string;
  platformNote?: string;
  image?: string;
  duration?: string;
  year?: string;
  description?: string;
  warning?: string;
}

const FETCH_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (compatible; AmplogicStudioBot/1.0; +https://amplogicaudio.com)",
  "Accept-Language": "en-US,en;q=0.9",
};

function isBlockedHostname(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (
    host === "localhost" ||
    host.endsWith(".local") ||
    host === "::1" ||
    host === "0.0.0.0"
  ) {
    return true;
  }
  if (/^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host)) {
    return true;
  }
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(host)) {
    return true;
  }
  if (/^169\.254\./.test(host)) {
    return true;
  }
  return false;
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16))
    )
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .trim();
}

function extractMeta(html: string, key: string): string | undefined {
  const patterns = [
    new RegExp(
      `<meta[^>]+(?:property|name|itemprop)=["']${key}["'][^>]+content=["']([^"']+)["']`,
      "i"
    ),
    new RegExp(
      `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name|itemprop)=["']${key}["']`,
      "i"
    ),
  ];
  for (const re of patterns) {
    const match = re.exec(html);
    if (match?.[1]) return decodeHtmlEntities(match[1]);
  }
  return undefined;
}

function extractTitleTag(html: string): string | undefined {
  const m = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  return m?.[1] ? decodeHtmlEntities(m[1]) : undefined;
}

function formatSeconds(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) return "";
  const rounded = Math.round(totalSeconds);
  const hrs = Math.floor(rounded / 3600);
  const mins = Math.floor((rounded % 3600) / 60);
  const secs = rounded % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(
      2,
      "0"
    )}`;
  }
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function parseIsoDuration(iso: string): string | undefined {
  const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/i.exec(iso.trim());
  if (!m) return undefined;
  const hrs = Number(m[1] ?? 0);
  const mins = Number(m[2] ?? 0);
  const secs = Number(m[3] ?? 0);
  return formatSeconds(hrs * 3600 + mins * 60 + secs);
}

function extractYouTubeId(url: URL): string | null {
  const host = url.hostname.toLowerCase();
  if (host === "youtu.be" || host === "www.youtu.be") {
    return url.pathname.split("/").filter(Boolean)[0] ?? null;
  }
  if (host.includes("youtube.com")) {
    const v = url.searchParams.get("v");
    if (v) return v;
    const parts = url.pathname.split("/").filter(Boolean);
    if (
      parts.length >= 2 &&
      ["shorts", "embed", "live", "v"].includes(parts[0])
    ) {
      return parts[1];
    }
  }
  return null;
}

function parseSpotifyResource(url: URL): { type: string; id: string } | null {
  const parts = url.pathname.split("/").filter(Boolean);
  const cleanParts = parts[0]?.startsWith("intl-") ? parts.slice(1) : parts;
  if (
    cleanParts.length >= 2 &&
    ["track", "album", "playlist", "episode", "show"].includes(cleanParts[0])
  ) {
    return { type: cleanParts[0], id: cleanParts[1] };
  }
  return null;
}

function extractDriveFileId(url: URL): string | null {
  const idParam = url.searchParams.get("id");
  if (idParam) return idParam;
  const m = /\/d\/([a-zA-Z0-9_-]{10,})/.exec(url.pathname);
  return m?.[1] ?? null;
}

async function safeFetchText(targetUrl: string): Promise<string | null> {
  try {
    const res = await fetch(targetUrl, {
      headers: FETCH_HEADERS,
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

async function safeFetchJson<T>(targetUrl: string): Promise<T | null> {
  try {
    const res = await fetch(targetUrl, {
      headers: FETCH_HEADERS,
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function fetchYouTubeMetadata(
  parsedUrl: URL,
  videoId: string
): Promise<FetchedMetadata> {
  const canonicalUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const [oembed, watchHtml] = await Promise.all([
    safeFetchJson<{
      title?: string;
      author_name?: string;
      thumbnail_url?: string;
    }>(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(
        canonicalUrl
      )}&format=json`
    ),
    safeFetchText(canonicalUrl),
  ]);

  const title =
    oembed?.title ||
    (watchHtml ? extractMeta(watchHtml, "og:title") : undefined);
  const author = oembed?.author_name;
  const thumbnail =
    oembed?.thumbnail_url || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  let duration: string | undefined;
  let year: string | undefined;
  let description: string | undefined;

  if (watchHtml) {
    const lenMatch = /"lengthSeconds"\s*:\s*"(\d+)"/.exec(watchHtml);
    if (lenMatch?.[1]) {
      duration = formatSeconds(Number(lenMatch[1]));
    } else {
      const isoDur = extractMeta(watchHtml, "duration");
      if (isoDur) duration = parseIsoDuration(isoDur);
    }

    const dateMatch = /"(?:publishDate|uploadDate)"\s*:\s*"(\d{4})/.exec(
      watchHtml
    );
    if (dateMatch?.[1]) year = dateMatch[1];

    description =
      extractMeta(watchHtml, "og:description") ||
      extractMeta(watchHtml, "description");
  }

  return {
    externalUrl: parsedUrl.toString(),
    sourcePlatform: "youtube",
    title,
    subtitle: author ? `YouTube • ${author}` : "YouTube",
    platformNote: author ? `YouTube · ${author}` : "YouTube",
    image: thumbnail,
    duration,
    year,
    description,
  };
}

async function fetchSpotifyMetadata(parsedUrl: URL): Promise<FetchedMetadata> {
  const resource = parseSpotifyResource(parsedUrl);
  const cleanUrl = resource
    ? `https://open.spotify.com/${resource.type}/${resource.id}`
    : parsedUrl.toString();
  const embedUrl = resource
    ? `https://open.spotify.com/embed/${resource.type}/${resource.id}`
    : null;

  const [oembed, pageHtml, embedHtml] = await Promise.all([
    safeFetchJson<{
      title?: string;
      thumbnail_url?: string;
      provider_name?: string;
    }>(`https://open.spotify.com/oembed?url=${encodeURIComponent(cleanUrl)}`),
    safeFetchText(cleanUrl),
    embedUrl ? safeFetchText(embedUrl) : Promise.resolve(null),
  ]);

  const ogTitle = pageHtml ? extractMeta(pageHtml, "og:title") : undefined;
  const ogDesc = pageHtml ? extractMeta(pageHtml, "og:description") : undefined;
  const ogImage = pageHtml ? extractMeta(pageHtml, "og:image") : undefined;

  let artist: string | undefined;
  let duration: string | undefined;
  let year: string | undefined;

  if (ogDesc) {
    // Spotify og:description format: "Artist · Song · 2024" or "Listen to X on Spotify. Artist · Song · 2024."
    const parts = ogDesc.split("·").map((s) => s.trim());
    if (parts.length >= 2) {
      artist = parts[0].replace(/^Listen to .+ on Spotify\.\s*/i, "").trim();
      const yr = parts.find((p) => /^(19|20)\d{2}$/.test(p));
      if (yr) year = yr;
    }
  }

  if (pageHtml) {
    const musicDur = extractMeta(pageHtml, "music:duration");
    if (musicDur && /^\d+$/.test(musicDur)) {
      duration = formatSeconds(Number(musicDur));
    }
  }

  if (embedHtml) {
    if (!duration) {
      const durMsMatch = /"duration(?:_ms)?"\s*:\s*(\d{4,8})/.exec(embedHtml);
      if (durMsMatch?.[1]) {
        duration = formatSeconds(Number(durMsMatch[1]) / 1000);
      }
    }
    if (!artist) {
      const artistMatch =
        /"artists"\s*:\s*\[\s*\{\s*"name"\s*:\s*"([^"]+)"/.exec(embedHtml);
      if (artistMatch?.[1]) {
        artist = decodeHtmlEntities(artistMatch[1]);
      }
    }
    if (!year) {
      const relMatch = /"releaseDate"\s*:\s*\{\s*"isoString"\s*:\s*"(\d{4})/.exec(
        embedHtml
      );
      if (relMatch?.[1]) year = relMatch[1];
    }
  }

  const title = oembed?.title || ogTitle;
  const image = oembed?.thumbnail_url || ogImage;

  return {
    externalUrl: cleanUrl,
    sourcePlatform: "spotify",
    title,
    subtitle: artist ? `Spotify • ${artist}` : "Spotify",
    platformNote: artist ? `Spotify · ${artist}` : "Spotify",
    image,
    duration,
    year,
    description: ogDesc,
  };
}

async function fetchDriveMetadata(parsedUrl: URL): Promise<FetchedMetadata> {
  const fileId = extractDriveFileId(parsedUrl);
  const viewUrl = fileId
    ? `https://drive.google.com/file/d/${fileId}/view`
    : parsedUrl.toString();

  const html = await safeFetchText(viewUrl);
  let title: string | undefined;
  let description: string | undefined;
  let image: string | undefined;
  let warning: string | undefined;

  if (html) {
    const rawTitle =
      extractMeta(html, "og:title") || extractTitleTag(html) || "";
    const cleaned = rawTitle
      .replace(/\s*-\s*Google Drive\s*$/i, "")
      .replace(/\.[a-z0-9]{2,4}$/i, "")
      .trim();

    if (
      cleaned &&
      !/^Google Drive/i.test(cleaned) &&
      !/^Sign in/i.test(cleaned)
    ) {
      title = cleaned;
    } else {
      warning =
        "This Google Drive file may be private ('Anyone with the link' not enabled). You can enter the title and paste a custom Cloudinary thumbnail manually.";
    }

    const ogImg = extractMeta(html, "og:image");
    if (ogImg && !ogImg.includes("drive_2020q4")) {
      image = ogImg;
    }
    description = extractMeta(html, "og:description");
  }

  if (!image && fileId) {
    image = `https://drive.google.com/thumbnail?id=${fileId}&sz=w800`;
  }

  return {
    externalUrl: parsedUrl.toString(),
    sourcePlatform: "drive",
    title,
    subtitle: "Google Drive",
    platformNote: "Google Drive",
    image,
    description,
    warning,
  };
}

async function fetchGenericMetadata(parsedUrl: URL): Promise<FetchedMetadata> {
  const html = await safeFetchText(parsedUrl.toString());
  const title = html
    ? extractMeta(html, "og:title") || extractTitleTag(html)
    : undefined;
  const description = html
    ? extractMeta(html, "og:description") || extractMeta(html, "description")
    : undefined;
  const image = html ? extractMeta(html, "og:image") : undefined;
  const siteName = html
    ? extractMeta(html, "og:site_name") || parsedUrl.hostname.replace(/^www\./, "")
    : parsedUrl.hostname.replace(/^www\./, "");

  return {
    externalUrl: parsedUrl.toString(),
    sourcePlatform: "custom",
    title,
    subtitle: siteName,
    platformNote: siteName,
    image,
    description,
  };
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { url?: string };
    const rawUrl = body.url?.trim() ?? "";
    if (!rawUrl) {
      return NextResponse.json(
        { error: "Please paste a YouTube, Spotify, or Google Drive link." },
        { status: 400 }
      );
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(rawUrl);
    } catch {
      return NextResponse.json(
        { error: "Invalid URL format. Include https:// at the start." },
        { status: 400 }
      );
    }

    if (
      (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") ||
      isBlockedHostname(parsedUrl.hostname)
    ) {
      return NextResponse.json(
        { error: "Unsupported or blocked URL host." },
        { status: 400 }
      );
    }

    const host = parsedUrl.hostname.toLowerCase();
    let result: FetchedMetadata;

    const ytId = extractYouTubeId(parsedUrl);
    if (ytId) {
      result = await fetchYouTubeMetadata(parsedUrl, ytId);
    } else if (host.includes("spotify.com")) {
      result = await fetchSpotifyMetadata(parsedUrl);
    } else if (
      host.includes("drive.google.com") ||
      host.includes("docs.google.com")
    ) {
      result = await fetchDriveMetadata(parsedUrl);
    } else {
      result = await fetchGenericMetadata(parsedUrl);
    }

    return NextResponse.json({ metadata: result });
  } catch {
    return NextResponse.json(
      { error: "Unable to fetch link details. You can fill them manually." },
      { status: 500 }
    );
  }
}
