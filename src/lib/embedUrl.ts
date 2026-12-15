export type EmbedKind =
  | "youtube"
  | "spotify-compact"
  | "spotify-tall"
  | "drive"
  | "none";

export interface ResolvedEmbed {
  kind: EmbedKind;
  embedUrl?: string;
  platformLabel: string;
}

export function resolveEmbedForUrl(rawUrl?: string): ResolvedEmbed {
  if (!rawUrl) {
    return { kind: "none", platformLabel: "Studio Preview" };
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return { kind: "none", platformLabel: "External Link" };
  }

  const host = parsed.hostname.toLowerCase();

  // YouTube
  let ytId: string | null = null;
  if (host === "youtu.be" || host === "www.youtu.be") {
    ytId = parsed.pathname.split("/").filter(Boolean)[0] ?? null;
  } else if (host.includes("youtube.com")) {
    const v = parsed.searchParams.get("v");
    if (v) {
      ytId = v;
    } else {
      const parts = parsed.pathname.split("/").filter(Boolean);
      if (
        parts.length >= 2 &&
        ["shorts", "embed", "live", "v"].includes(parts[0])
      ) {
        ytId = parts[1];
      }
    }
  }
  if (ytId) {
    return {
      kind: "youtube",
      embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(
        ytId
      )}?autoplay=1&rel=0`,
      platformLabel: "YouTube",
    };
  }

  // Spotify
  if (host.includes("spotify.com")) {
    const parts = parsed.pathname.split("/").filter(Boolean);
    const clean = parts[0]?.startsWith("intl-") ? parts.slice(1) : parts;
    if (
      clean.length >= 2 &&
      ["track", "album", "playlist", "episode", "show"].includes(clean[0])
    ) {
      const type = clean[0];
      const id = clean[1];
      const compact = type === "track" || type === "episode";
      return {
        kind: compact ? "spotify-compact" : "spotify-tall",
        embedUrl: `https://open.spotify.com/embed/${encodeURIComponent(
          type
        )}/${encodeURIComponent(id)}?utm_source=generator&theme=0`,
        platformLabel: "Spotify",
      };
    }
  }

  // Google Drive
  if (host.includes("drive.google.com") || host.includes("docs.google.com")) {
    const idParam = parsed.searchParams.get("id");
    const match = /\/d\/([a-zA-Z0-9_-]{10,})/.exec(parsed.pathname);
    const fileId = idParam || match?.[1];
    if (fileId) {
      return {
        kind: "drive",
        embedUrl: `https://drive.google.com/file/d/${encodeURIComponent(
          fileId
        )}/preview`,
        platformLabel: "Google Drive",
      };
    }
  }

  return {
    kind: "none",
    platformLabel: parsed.hostname.replace(/^www\./, ""),
  };
}
