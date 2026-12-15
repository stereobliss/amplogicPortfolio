"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  Camera,
  Check,
  Cloud,
  Database,
  ExternalLink,
  Inbox,
  Layers,
  Link2,
  Loader2,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import type {
  AudioProfile,
  EnquiryRecord,
  PortfolioCategory,
  PortfolioItem,
  SourcePlatform,
  StudioTourRoom,
} from "@/data/portfolio";
import type { StorageMode, StudioData } from "@/lib/studioDb";

const AUDIO_PROFILES: { value: AudioProfile; label: string }[] = [
  { value: "noir-thriller", label: "Noir Thriller" },
  { value: "romantic-drama", label: "Romantic Drama" },
  { value: "tactical-score", label: "Tactical Score" },
  { value: "acoustic-soul", label: "Acoustic Soul" },
  { value: "commercial-anthem", label: "Commercial Anthem" },
  { value: "fantasy-orchestral", label: "Fantasy Orchestral" },
  { value: "corporate-clean", label: "Corporate Clean" },
  { value: "playful-kids", label: "Playful Kids" },
  { value: "indie-master", label: "Indie Master" },
];

type AdminTab = "links" | "profile" | "tour" | "enquiries";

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

function isCloudinaryUrl(url: string): boolean {
  return url.includes("res.cloudinary.com");
}

function ImageLinkField({
  label,
  value,
  fetchedImage,
  onChange,
  previewShape = "square",
  placeholder = "https://res.cloudinary.com/your-cloud/image/upload/v1/...",
}: {
  label: string;
  value: string;
  fetchedImage?: string;
  onChange: (next: string) => void;
  previewShape?: "square" | "free" | "wide";
  placeholder?: string;
}) {
  const cloudinary = isCloudinaryUrl(value);
  const usingFetched = Boolean(fetchedImage && value === fetchedImage);

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-semibold text-[#222222]">{label}</label>
        <div className="flex items-center gap-2">
          {fetchedImage && value !== fetchedImage && (
            <button
              type="button"
              onClick={() => onChange(fetchedImage)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-black/15 bg-white px-2.5 py-0.5 text-[0.65rem] font-semibold text-[#111111] hover:bg-[#f2f2f2]"
            >
              <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
              <span>Use Auto-Fetched</span>
            </button>
          )}
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.65rem] font-semibold ${
              cloudinary
                ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                : usingFetched
                ? "border border-sky-200 bg-sky-50 text-sky-700"
                : "border border-neutral-200 bg-neutral-100 text-neutral-600"
            }`}
          >
            <Cloud className="h-3 w-3" aria-hidden="true" />
            <span>
              {cloudinary
                ? "Cloudinary URL"
                : usingFetched
                ? "Auto-Fetched Thumbnail"
                : "Custom Image URL"}
            </span>
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div
          className={`shrink-0 overflow-hidden ${
            previewShape === "free"
              ? "flex h-20 w-28 items-center justify-center rounded-xl border border-dashed border-black/15 bg-[#e5e5e5] p-1.5"
              : previewShape === "wide"
              ? "h-14 w-24 rounded-lg border border-black/10 bg-[#1a1a1a]"
              : "h-12 w-12 rounded-lg border border-black/10 bg-[#1a1a1a]"
          }`}
        >
          <img
            src={value || "/images/thumb-lucky-official.svg"}
            alt="Preview"
            className={
              previewShape === "free"
                ? "max-h-full max-w-full object-contain"
                : "h-full w-full object-cover"
            }
          />
        </div>

        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3 py-2 text-xs text-[#111111] placeholder:text-[#888888] focus:border-[#111111] focus:bg-white"
        />
      </div>
    </div>
  );
}

export function AdminDashboardClient() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminConfigured, setAdminConfigured] = useState(true);
  const [isDevFallbackPassword, setIsDevFallbackPassword] = useState(false);
  const [mongoConfigured, setMongoConfigured] = useState(false);
  const [storageMode, setStorageMode] = useState<StorageMode>("seed-fallback");
  const [mongoError, setMongoError] = useState<string | undefined>();

  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [studioData, setStudioData] = useState<StudioData | null>(null);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [activeTab, setActiveTab] = useState<AdminTab>("links");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [newCategoryTitle, setNewCategoryTitle] = useState("");
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  const [quickImportUrlByCat, setQuickImportUrlByCat] = useState<
    Record<string, string>
  >({});
  const [fetchingKey, setFetchingKey] = useState<string | null>(null);

  const loadProtectedData = useCallback(async () => {
    const [portfolioRes, enquiriesRes] = await Promise.all([
      fetch("/api/admin/portfolio"),
      fetch("/api/enquiries"),
    ]);

    if (portfolioRes.ok) {
      const payload = (await portfolioRes.json()) as {
        data: StudioData;
        storageMode: StorageMode;
        mongoError?: string;
      };
      setStudioData(payload.data);
      setStorageMode(payload.storageMode);
      setMongoError(payload.mongoError);
      setDirty(false);
    }

    if (enquiriesRes.ok) {
      const enqPayload = (await enquiriesRes.json()) as {
        enquiries?: EnquiryRecord[];
      };
      setEnquiries(enqPayload.enquiries ?? []);
    }
  }, []);

  const checkSession = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth");
      const info = (await res.json()) as {
        authenticated: boolean;
        adminConfigured: boolean;
        isDevFallbackPassword: boolean;
        mongoConfigured: boolean;
        storageMode: StorageMode;
        mongoError?: string;
      };
      setAuthenticated(info.authenticated);
      setAdminConfigured(info.adminConfigured);
      setIsDevFallbackPassword(info.isDevFallbackPassword);
      setMongoConfigured(info.mongoConfigured);
      setStorageMode(info.storageMode);
      setMongoError(info.mongoError);

      if (info.authenticated) {
        await loadProtectedData();
      }
    } finally {
      setLoading(false);
    }
  }, [loadProtectedData]);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwordInput }),
      });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        setAuthError(err.error || "Sign in failed.");
        return;
      }
      setPasswordInput("");
      setAuthenticated(true);
      await loadProtectedData();
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setStudioData(null);
  };

  const handleSaveAll = async () => {
    if (!studioData) return;
    setSaving(true);
    setStatusBanner(null);
    try {
      const res = await fetch("/api/admin/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studioData),
      });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        throw new Error(err.error || "Could not save changes.");
      }
      const saved = (await res.json()) as {
        data: StudioData;
        storageMode: StorageMode;
      };
      setStudioData(saved.data);
      setStorageMode(saved.storageMode);
      setDirty(false);
      setStatusBanner({
        type: "success",
        text:
          saved.storageMode === "mongodb"
            ? "Saved to MongoDB and published to live page."
            : "Saved locally and published.",
      });
    } catch (err) {
      setStatusBanner({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResetSeed = async () => {
    if (
      !window.confirm(
        "Reset profile, portfolio categories, and studio tour rooms back to default seed?"
      )
    ) {
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      if (res.ok) {
        const payload = (await res.json()) as {
          data: StudioData;
          storageMode: StorageMode;
        };
        setStudioData(payload.data);
        setStorageMode(payload.storageMode);
        setDirty(false);
        setStatusBanner({
          type: "success",
          text: "Restored default portfolio data.",
        });
      }
    } finally {
      setSaving(false);
    }
  };

  const updateData = (updater: (prev: StudioData) => StudioData) => {
    setStudioData((prev) => (prev ? updater(prev) : prev));
    setDirty(true);
    setStatusBanner(null);
  };

  const fetchLinkMetadata = async (
    url: string
  ): Promise<FetchedMetadata | null> => {
    const res = await fetch("/api/admin/fetch-metadata", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    const data = (await res.json()) as {
      metadata?: FetchedMetadata;
      error?: string;
    };

    if (!res.ok || !data.metadata) {
      setStatusBanner({
        type: "error",
        text: data.error || "Could not extract metadata from that link.",
      });
      return null;
    }

    return data.metadata;
  };

  const handleQuickImport = async (
    e: React.FormEvent,
    cat: PortfolioCategory
  ) => {
    e.preventDefault();
    const rawUrl = (quickImportUrlByCat[cat.id] ?? "").trim();
    if (!rawUrl) return;

    setFetchingKey(`cat:${cat.id}`);
    setStatusBanner(null);
    try {
      const meta = await fetchLinkMetadata(rawUrl);
      if (!meta) return;

      const defaultThumb = "/images/thumb-lucky-official.svg";
      const resolvedImage = meta.image || defaultThumb;

      const newItem: PortfolioItem = {
        id: `item-${Date.now().toString(36)}`,
        title: meta.title || "Untitled Track / Project",
        subtitle: meta.subtitle || cat.title,
        externalUrl: meta.externalUrl,
        sourcePlatform: meta.sourcePlatform,
        platformNote: meta.platformNote,
        categoryId: cat.id,
        categoryLabel: cat.title,
        role:
          meta.sourcePlatform === "youtube"
            ? "Audio Production / Mix & Master"
            : meta.sourcePlatform === "spotify"
            ? "Music Production & Mastering"
            : "Studio Deliverable",
        year: meta.year || String(new Date().getFullYear()),
        duration: meta.duration || "0:40",
        image: resolvedImage,
        fetchedImage: meta.image,
        description:
          meta.description ||
          "Produced, mixed, and mastered at Amplogic Audio.",
        deliverables: ["Mixing", "Mastering"],
        audioProfile:
          meta.sourcePlatform === "spotify"
            ? "acoustic-soul"
            : "indie-master",
      };

      updateData((prev) => ({
        ...prev,
        categories: prev.categories.map((c) =>
          c.id === cat.id ? { ...c, items: [...c.items, newItem] } : c
        ),
      }));

      setQuickImportUrlByCat((prev) => ({ ...prev, [cat.id]: "" }));
      setExpandedItemId(newItem.id);
      setStatusBanner({
        type: meta.warning ? "error" : "success",
        text:
          meta.warning ||
          `Auto-fetched details for "${newItem.title}" (${meta.sourcePlatform.toUpperCase()}). Remember to click Save Changes.`,
      });
    } finally {
      setFetchingKey(null);
    }
  };

  const handleRefetchExistingItem = async (
    catId: string,
    item: PortfolioItem
  ) => {
    const url = (item.externalUrl ?? "").trim();
    if (!url) {
      setStatusBanner({
        type: "error",
        text: "Paste a YouTube, Spotify, or Google Drive link first.",
      });
      return;
    }

    setFetchingKey(`item:${item.id}`);
    setStatusBanner(null);
    try {
      const meta = await fetchLinkMetadata(url);
      if (!meta) return;

      updateItem(catId, item.id, {
        externalUrl: meta.externalUrl,
        sourcePlatform: meta.sourcePlatform,
        title: meta.title || item.title,
        subtitle: meta.subtitle || item.subtitle,
        platformNote: meta.platformNote ?? item.platformNote,
        duration: meta.duration || item.duration,
        year: meta.year || item.year,
        description: meta.description || item.description,
        fetchedImage: meta.image || item.fetchedImage,
        // Keep custom Cloudinary image if admin explicitly uploaded one; otherwise apply fetched thumbnail
        image: isCloudinaryUrl(item.image)
          ? item.image
          : meta.image || item.image,
      });

      setStatusBanner({
        type: meta.warning ? "error" : "success",
        text:
          meta.warning ||
          `Updated details from ${meta.sourcePlatform.toUpperCase()}. Click Save Changes to publish.`,
      });
    } finally {
      setFetchingKey(null);
    }
  };

  // Category & Item helpers
  const moveCategory = (idx: number, dir: -1 | 1) => {
    updateData((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.categories.length) return prev;
      const next = [...prev.categories];
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...prev, categories: next };
    });
  };

  const addCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newCategoryTitle.trim().toUpperCase();
    if (!title) return;
    const id =
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "-" +
      Date.now().toString(36);

    updateData((prev) => ({
      ...prev,
      categories: [...prev.categories, { id, title, items: [] }],
    }));
    setNewCategoryTitle("");
  };

  const deleteCategory = (catId: string) => {
    updateData((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== catId),
    }));
  };

  const addItemToCategory = (cat: PortfolioCategory) => {
    const newItem: PortfolioItem = {
      id: `item-${Date.now().toString(36)}`,
      title: "New Studio Project",
      subtitle: cat.title,
      categoryId: cat.id,
      categoryLabel: cat.title,
      role: "Mixing & Mastering",
      year: String(new Date().getFullYear()),
      duration: "0:40",
      image: "/images/thumb-lucky-official.svg",
      description: "Produced, mixed, and mastered at Amplogic Audio.",
      deliverables: ["Mixing", "Mastering"],
      audioProfile: "acoustic-soul",
    };

    updateData((prev) => ({
      ...prev,
      categories: prev.categories.map((c) =>
        c.id === cat.id ? { ...c, items: [...c.items, newItem] } : c
      ),
    }));
    setExpandedItemId(newItem.id);
  };

  const updateItem = (
    catId: string,
    itemId: string,
    patch: Partial<PortfolioItem>
  ) => {
    updateData((prev) => ({
      ...prev,
      categories: prev.categories.map((c) =>
        c.id !== catId
          ? c
          : {
              ...c,
              items: c.items.map((item) =>
                item.id === itemId ? { ...item, ...patch } : item
              ),
            }
      ),
    }));
  };

  const moveItem = (catId: string, idx: number, dir: -1 | 1) => {
    updateData((prev) => ({
      ...prev,
      categories: prev.categories.map((c) => {
        if (c.id !== catId) return c;
        const target = idx + dir;
        if (target < 0 || target >= c.items.length) return c;
        const nextItems = [...c.items];
        [nextItems[idx], nextItems[target]] = [
          nextItems[target],
          nextItems[idx],
        ];
        return { ...c, items: nextItems };
      }),
    }));
  };

  const deleteItem = (catId: string, itemId: string) => {
    updateData((prev) => ({
      ...prev,
      categories: prev.categories.map((c) =>
        c.id !== catId
          ? c
          : { ...c, items: c.items.filter((i) => i.id !== itemId) }
      ),
    }));
  };

  // Studio Tour room helpers
  const addTourRoom = () => {
    const newRoom: StudioTourRoom = {
      id: `room-${Date.now().toString(36)}`,
      name: "New Studio Space",
      subtitle: "Acoustic Suite",
      image: "/images/studio/studio-control-room.svg",
      description: "Describe the acoustic treatment, mics, and gear in this room.",
      specs: ["Acoustically Treated"],
    };
    updateData((prev) => ({
      ...prev,
      tourSpaces: [...prev.tourSpaces, newRoom],
    }));
  };

  const updateTourRoom = (roomId: string, patch: Partial<StudioTourRoom>) => {
    updateData((prev) => ({
      ...prev,
      tourSpaces: prev.tourSpaces.map((r) =>
        r.id === roomId ? { ...r, ...patch } : r
      ),
    }));
  };

  const moveTourRoom = (idx: number, dir: -1 | 1) => {
    updateData((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.tourSpaces.length) return prev;
      const next = [...prev.tourSpaces];
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...prev, tourSpaces: next };
    });
  };

  const deleteTourRoom = (roomId: string) => {
    updateData((prev) => ({
      ...prev,
      tourSpaces: prev.tourSpaces.filter((r) => r.id !== roomId),
    }));
  };

  // Enquiries actions
  const toggleEnquiryStatus = async (item: EnquiryRecord) => {
    const nextStatus = item.status === "new" ? "reviewed" : "new";
    const res = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, status: nextStatus }),
    });
    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((e) => (e.id === item.id ? { ...e, status: nextStatus } : e))
      );
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    const res = await fetch(`/api/enquiries?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#a7a7a7] px-4">
        <div className="rounded-2xl bg-white px-8 py-6 text-sm font-medium text-[#111111] shadow-lg">
          Loading Amplogic Studio Admin...
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#a7a7a7] px-4 py-10">
        <main
          id="main-content"
          tabIndex={-1}
          className="linktree-sheet w-full max-w-md rounded-[24px] p-6 sm:p-8"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111111] shadow-xs">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </span>
            <Link
              href="/"
              className="text-xs font-semibold text-[#333333] underline underline-offset-2 hover:text-[#111111]"
            >
              Back to Live Page
            </Link>
          </div>

          <h1 className="mt-5 text-2xl font-bold text-[#111111]">
            Amplogic Studio Admin
          </h1>
          <p className="mt-1 text-sm text-[#4a4a4a]">
            Sign in to auto-import YouTube, Spotify &amp; Drive links, upload custom Cloudinary thumbnails, manage the Studio Tour, and review enquiries.
          </p>

          <div className="mt-4 rounded-xl border border-black/10 bg-white/80 p-3 text-xs text-[#333333]">
            <p className="flex items-center gap-1.5 font-semibold">
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Database:{" "}
                {storageMode === "mongodb"
                  ? "MongoDB Connected"
                  : mongoConfigured
                  ? "MongoDB Error (Fallback Active)"
                  : "Local Fallback (Set MONGODB_URI for MongoDB)"}
              </span>
            </p>
            {mongoError && (
              <p className="mt-1 text-[0.7rem] text-red-700">{mongoError}</p>
            )}
          </div>

          {!adminConfigured && (
            <p className="mt-4 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-700">
              <code>ADMIN_PASSWORD</code> is not set in your environment variables. Add it in Vercel / <code>.env.local</code> to enable admin login.
            </p>
          )}

          {isDevFallbackPassword && (
            <p className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
              Development mode: <code>ADMIN_PASSWORD</code> is unset, so the temporary local password is{" "}
              <code>amplogic-admin</code>.
            </p>
          )}

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            {authError && (
              <p
                role="alert"
                className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700"
              >
                {authError}
              </p>
            )}

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold text-[#222222]"
              >
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoFocus
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter studio admin password"
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-[#111111] focus:border-[#111111]"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn || !adminConfigured}
              className="flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full bg-[#111111] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loggingIn ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-[#efefef] text-[#111111]">
      {/* Sticky Studio Admin Header */}
      <header className="sticky top-0 z-30 border-b border-black/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <h1 className="text-base font-bold text-[#111111] sm:text-lg">
              Amplogic Studio Admin
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold ${
                storageMode === "mongodb"
                  ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border border-amber-200 bg-amber-50 text-amber-800"
              }`}
            >
              <Database className="h-3 w-3" aria-hidden="true" />
              <span>
                {storageMode === "mongodb" ? "MongoDB Live" : "Local Fallback"}
              </span>
            </span>
            {dirty && (
              <span className="rounded-full bg-neutral-900 px-2.5 py-0.5 text-[0.68rem] font-semibold text-white">
                Unsaved
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111111] hover:bg-[#f5f5f5]"
            >
              <span>View Live</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={handleSaveAll}
              disabled={saving || !dirty}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#111111] px-4 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-45"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{saving ? "Saving..." : "Save Changes"}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              aria-label="Sign out"
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-white px-3 py-1.5 text-xs font-medium text-[#555555] hover:bg-[#f5f5f5] hover:text-[#111111]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <nav
          aria-label="Admin sections"
          className="mx-auto flex max-w-5xl gap-1.5 overflow-x-auto px-4 pb-2.5 sm:px-6"
        >
          {(
            [
              { id: "links", label: "Links & Categories", icon: Layers },
              { id: "profile", label: "Profile & Avatar", icon: User },
              { id: "tour", label: "Studio Tour", icon: Camera },
              {
                id: "enquiries",
                label: `Enquiries (${enquiries.length})`,
                icon: Inbox,
              },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#111111] text-white"
                    : "bg-[#f4f4f4] text-[#4a4a4a] hover:bg-[#e7e7e7] hover:text-[#111111]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-5xl px-4 py-6 sm:px-6"
      >
        {statusBanner && (
          <div
            role="status"
            className={`mb-5 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium ${
              statusBanner.type === "success"
                ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                : "border-red-300 bg-red-50 text-red-800"
            }`}
          >
            <span className="flex items-center gap-2">
              {statusBanner.type === "success" && (
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{statusBanner.text}</span>
            </span>
            <button
              type="button"
              onClick={() => setStatusBanner(null)}
              className="shrink-0 cursor-pointer underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* TAB 1: PROFILE & AVATAR */}
        {activeTab === "profile" && studioData && (
          <section className="space-y-6">
            <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-xs sm:p-6">
              <h2 className="text-base font-bold text-[#111111]">
                Studio Profile &amp; Cloudinary Avatar
              </h2>
              <p className="mt-1 text-xs text-[#666666]">
                Paste your Cloudinary URL for the studio profile picture and update your Linktree bio.
              </p>

              <div className="mt-5 space-y-4">
                <ImageLinkField
                  label="Studio Logo / Avatar (Cloudinary PNG URL)"
                  value={studioData.profile.avatar}
                  previewShape="free"
                  onChange={(avatar) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, avatar },
                    }))
                  }
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                      Handle
                    </label>
                    <input
                      type="text"
                      value={studioData.profile.handle}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          profile: { ...prev.profile, handle: e.target.value },
                        }))
                      }
                      className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3.5 py-2 text-sm text-[#111111] focus:border-[#111111] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                      Studio Display Name
                    </label>
                    <input
                      type="text"
                      value={studioData.profile.name}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          profile: { ...prev.profile, name: e.target.value },
                        }))
                      }
                      className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3.5 py-2 text-sm text-[#111111] focus:border-[#111111] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#222222]">
                    Bio Tagline
                  </label>
                  <textarea
                    rows={2}
                    value={studioData.profile.bio}
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, bio: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3.5 py-2 text-sm text-[#111111] focus:border-[#111111] focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-black/10 bg-white p-5">
              <div>
                <h3 className="text-sm font-bold text-[#111111]">
                  Restore Default Seed Data
                </h3>
                <p className="text-xs text-[#666666]">
                  Resets profile, links, and studio tour rooms to the initial Amplogic Audio seed.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetSeed}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset to Seed</span>
              </button>
            </div>
          </section>
        )}

        {/* TAB 2: PORTFOLIO LINKS & CATEGORIES */}
        {activeTab === "links" && studioData && (
          <section className="space-y-5">
            {/* Add New Category Bar */}
            <form
              onSubmit={addCategory}
              className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-black/10 bg-white p-4 shadow-xs"
            >
              <input
                type="text"
                value={newCategoryTitle}
                onChange={(e) => setNewCategoryTitle(e.target.value)}
                placeholder="New Category Heading (e.g. PODCAST PRODUCTION)"
                className="min-w-[220px] flex-1 rounded-lg border border-black/15 bg-[#fafafa] px-3.5 py-2 text-xs text-[#111111] focus:border-[#111111] focus:bg-white"
              />
              <button
                type="submit"
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add Category</span>
              </button>
            </form>

            {studioData.categories.map((cat, cIdx) => {
              const isImporting = fetchingKey === `cat:${cat.id}`;
              return (
                <div
                  key={cat.id}
                  className="rounded-2xl border border-black/10 bg-white p-4 shadow-xs sm:p-5"
                >
                  {/* Category Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3.5">
                    <input
                      type="text"
                      value={cat.title}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          categories: prev.categories.map((c) =>
                            c.id === cat.id
                              ? { ...c, title: e.target.value }
                              : c
                          ),
                        }))
                      }
                      aria-label="Category heading"
                      className="min-w-[220px] flex-1 rounded-lg border border-transparent bg-transparent px-2 py-1 text-sm font-bold uppercase tracking-[0.04em] text-[#111111] hover:border-black/10 focus:border-black/25 focus:bg-[#fafafa]"
                    />

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => moveCategory(cIdx, -1)}
                        disabled={cIdx === 0}
                        aria-label="Move category up"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 text-[#555555] hover:bg-[#f5f5f5] disabled:opacity-30"
                      >
                        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveCategory(cIdx, 1)}
                        disabled={cIdx === studioData.categories.length - 1}
                        aria-label="Move category down"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 text-[#555555] hover:bg-[#f5f5f5] disabled:opacity-30"
                      >
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => addItemToCategory(cat)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-black/15 bg-white px-3 text-xs font-semibold text-[#111111] hover:bg-[#f5f5f5]"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                        <span>Blank Link</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCategory(cat.id)}
                        aria-label={`Delete ${cat.title}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-red-200 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Quick Auto-Import from YouTube / Spotify / Google Drive */}
                  <form
                    onSubmit={(e) => handleQuickImport(e, cat)}
                    className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-black/15 bg-[#f7f7f7] p-2.5"
                  >
                    <Link2
                      className="ml-1 h-3.5 w-3.5 shrink-0 text-[#555555]"
                      aria-hidden="true"
                    />
                    <input
                      type="url"
                      value={quickImportUrlByCat[cat.id] ?? ""}
                      onChange={(e) =>
                        setQuickImportUrlByCat((prev) => ({
                          ...prev,
                          [cat.id]: e.target.value,
                        }))
                      }
                      placeholder="Paste YouTube, Spotify, or Google Drive link to auto-fetch title, thumbnail & duration..."
                      className="min-w-[210px] flex-1 bg-transparent px-1 py-1 text-xs text-[#111111] placeholder:text-[#777777] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={
                        isImporting || !(quickImportUrlByCat[cat.id] ?? "").trim()
                      }
                      className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full bg-[#111111] px-3.5 py-1 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-45"
                    >
                      {isImporting ? (
                        <>
                          <Loader2
                            className="h-3 w-3 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Fetching...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          <span>Fetch &amp; Add</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Items in Category */}
                  <div className="mt-3 space-y-2.5">
                    {cat.items.length === 0 ? (
                      <p className="py-4 text-center text-xs text-[#666666]">
                        No links in this category yet. Paste a YouTube/Spotify/Drive link above or click &ldquo;Blank Link&rdquo;.
                      </p>
                    ) : (
                      cat.items.map((item, iIdx) => {
                        const isExpanded = expandedItemId === item.id;
                        const isRefetching = fetchingKey === `item:${item.id}`;
                        return (
                          <div
                            key={item.id}
                            className="rounded-xl border border-black/10 bg-[#fafafa] p-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2.5">
                              <div className="flex min-w-0 flex-1 items-center gap-3">
                                <img
                                  src={item.image}
                                  alt=""
                                  className="h-10 w-10 shrink-0 rounded-lg bg-[#1a1a1a] object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-xs font-bold text-[#111111]">
                                    {item.title}
                                  </p>
                                  <p className="truncate text-[0.7rem] text-[#666666]">
                                    {item.subtitle}
                                    {item.duration ? ` • ${item.duration}` : ""}
                                    {isCloudinaryUrl(item.image)
                                      ? " • Cloudinary"
                                      : ""}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => moveItem(cat.id, iIdx, -1)}
                                  disabled={iIdx === 0}
                                  aria-label="Move link up"
                                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#555555] disabled:opacity-30"
                                >
                                  <ArrowUp className="h-3 w-3" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => moveItem(cat.id, iIdx, 1)}
                                  disabled={iIdx === cat.items.length - 1}
                                  aria-label="Move link down"
                                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#555555] disabled:opacity-30"
                                >
                                  <ArrowDown
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedItemId(
                                      isExpanded ? null : item.id
                                    )
                                  }
                                  className="cursor-pointer rounded-full border border-black/15 bg-white px-3 py-1 text-[0.7rem] font-semibold text-[#111111] hover:bg-[#f0f0f0]"
                                >
                                  {isExpanded ? "Done" : "Edit"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => deleteItem(cat.id, item.id)}
                                  aria-label={`Delete ${item.title}`}
                                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-red-200 bg-white text-red-600 hover:bg-red-50"
                                >
                                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                                </button>
                              </div>
                            </div>

                            {isExpanded && (
                              <div className="mt-3.5 space-y-3 border-t border-black/10 pt-3.5">
                                {/* Direct YouTube / Spotify / Drive Link + Re-Fetch */}
                                <div>
                                  <label className="mb-1 block text-xs font-semibold text-[#222222]">
                                    Direct Link URL (YouTube / Spotify / Google Drive)
                                  </label>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <input
                                      type="url"
                                      value={item.externalUrl ?? ""}
                                      onChange={(e) =>
                                        updateItem(cat.id, item.id, {
                                          externalUrl: e.target.value,
                                        })
                                      }
                                      placeholder="https://youtube.com/watch?v=... or https://open.spotify.com/track/..."
                                      className="min-w-[200px] flex-1 rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs text-[#111111]"
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleRefetchExistingItem(cat.id, item)
                                      }
                                      disabled={
                                        isRefetching ||
                                        !(item.externalUrl ?? "").trim()
                                      }
                                      className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full bg-[#111111] px-3 py-1 text-[0.7rem] font-semibold text-white hover:opacity-90 disabled:opacity-45"
                                    >
                                      {isRefetching ? (
                                        <>
                                          <Loader2
                                            className="h-3 w-3 animate-spin"
                                            aria-hidden="true"
                                          />
                                          <span>Fetching...</span>
                                        </>
                                      ) : (
                                        <>
                                          <Sparkles
                                            className="h-3 w-3"
                                            aria-hidden="true"
                                          />
                                          <span>Auto-Fetch Details</span>
                                        </>
                                      )}
                                    </button>
                                  </div>
                                </div>

                                <ImageLinkField
                                  label="Thumbnail Image (Auto-Fetched or Custom Cloudinary URL)"
                                  value={item.image}
                                  fetchedImage={item.fetchedImage}
                                  onChange={(image) =>
                                    updateItem(cat.id, item.id, { image })
                                  }
                                />

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                  <div>
                                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                                      Link Title
                                    </label>
                                    <input
                                      type="text"
                                      value={item.title}
                                      onChange={(e) =>
                                        updateItem(cat.id, item.id, {
                                          title: e.target.value,
                                        })
                                      }
                                      className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs text-[#111111]"
                                    />
                                  </div>
                                  <div>
                                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                                      Subtitle / Client / Artist
                                    </label>
                                    <input
                                      type="text"
                                      value={item.subtitle}
                                      onChange={(e) =>
                                        updateItem(cat.id, item.id, {
                                          subtitle: e.target.value,
                                        })
                                      }
                                      className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs text-[#111111]"
                                    />
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                  <div>
                                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                                      Platform Badge (Optional)
                                    </label>
                                    <input
                                      type="text"
                                      value={item.platformNote ?? ""}
                                      onChange={(e) =>
                                        updateItem(cat.id, item.id, {
                                          platformNote: e.target.value,
                                        })
                                      }
                                      placeholder="e.g. YouTube · Adidev Bhakti"
                                      className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs text-[#111111]"
                                    />
                                  </div>
                                  <div>
                                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                                      Role
                                    </label>
                                    <input
                                      type="text"
                                      value={item.role}
                                      onChange={(e) =>
                                        updateItem(cat.id, item.id, {
                                          role: e.target.value,
                                        })
                                      }
                                      className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs text-[#111111]"
                                    />
                                  </div>
                                  <div>
                                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                                      Audio Preview Mood
                                    </label>
                                    <select
                                      value={item.audioProfile}
                                      onChange={(e) =>
                                        updateItem(cat.id, item.id, {
                                          audioProfile: e.target
                                            .value as AudioProfile,
                                        })
                                      }
                                      className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs text-[#111111]"
                                    >
                                      {AUDIO_PROFILES.map((ap) => (
                                        <option key={ap.value} value={ap.value}>
                                          {ap.label}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                  <div>
                                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                                      Year
                                    </label>
                                    <input
                                      type="text"
                                      value={item.year}
                                      onChange={(e) =>
                                        updateItem(cat.id, item.id, {
                                          year: e.target.value,
                                        })
                                      }
                                      className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs text-[#111111]"
                                    />
                                  </div>
                                  <div>
                                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                                      Duration
                                    </label>
                                    <input
                                      type="text"
                                      value={item.duration}
                                      onChange={(e) =>
                                        updateItem(cat.id, item.id, {
                                          duration: e.target.value,
                                        })
                                      }
                                      className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs text-[#111111]"
                                    />
                                  </div>
                                  <div>
                                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                                      Deliverables (comma-separated)
                                    </label>
                                    <input
                                      type="text"
                                      value={item.deliverables.join(", ")}
                                      onChange={(e) =>
                                        updateItem(cat.id, item.id, {
                                          deliverables: e.target.value
                                            .split(",")
                                            .map((s) => s.trim())
                                            .filter(Boolean),
                                        })
                                      }
                                      className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs text-[#111111]"
                                    />
                                  </div>
                                </div>

                                <div>
                                  <label className="mb-1 block text-xs font-semibold text-[#222222]">
                                    Project Notes
                                  </label>
                                  <textarea
                                    rows={2}
                                    value={item.description}
                                    onChange={(e) =>
                                      updateItem(cat.id, item.id, {
                                        description: e.target.value,
                                      })
                                    }
                                    className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs text-[#111111]"
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* TAB 3: STUDIO TOUR GALLERY */}
        {activeTab === "tour" && studioData && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/10 bg-white p-4 shadow-xs sm:p-5">
              <div>
                <h2 className="text-base font-bold text-[#111111]">
                  Studio Tour Rooms ({studioData.tourSpaces.length})
                </h2>
                <p className="text-xs text-[#666666]">
                  Paste Cloudinary URLs for real photographs of your control room, vocal booth, and gear.
                </p>
              </div>
              <button
                type="button"
                onClick={addTourRoom}
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add Studio Space</span>
              </button>
            </div>

            {studioData.tourSpaces.map((room, rIdx) => (
              <div
                key={room.id}
                className="space-y-4 rounded-2xl border border-black/10 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2 border-b border-black/10 pb-3">
                  <span className="text-sm font-bold text-[#111111]">
                    #{rIdx + 1} · {room.name}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveTourRoom(rIdx, -1)}
                      disabled={rIdx === 0}
                      aria-label="Move room up"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 text-[#555555] disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveTourRoom(rIdx, 1)}
                      disabled={rIdx === studioData.tourSpaces.length - 1}
                      aria-label="Move room down"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 text-[#555555] disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteTourRoom(room.id)}
                      aria-label={`Delete ${room.name}`}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <ImageLinkField
                  label="Studio Room Photo (Cloudinary URL)"
                  value={room.image}
                  previewShape="wide"
                  onChange={(image) => updateTourRoom(room.id, { image })}
                />

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                      Room Name
                    </label>
                    <input
                      type="text"
                      value={room.name}
                      onChange={(e) =>
                        updateTourRoom(room.id, { name: e.target.value })
                      }
                      className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3 py-2 text-xs text-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                      Subtitle
                    </label>
                    <input
                      type="text"
                      value={room.subtitle}
                      onChange={(e) =>
                        updateTourRoom(room.id, { subtitle: e.target.value })
                      }
                      className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3 py-2 text-xs text-[#111111]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#222222]">
                    Room Description
                  </label>
                  <textarea
                    rows={2}
                    value={room.description}
                    onChange={(e) =>
                      updateTourRoom(room.id, { description: e.target.value })
                    }
                    className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3 py-2 text-xs text-[#111111]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#222222]">
                    Acoustic &amp; Gear Highlights (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={room.specs.join(", ")}
                    onChange={(e) =>
                      updateTourRoom(room.id, {
                        specs: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3 py-2 text-xs text-[#111111]"
                  />
                </div>
              </div>
            ))}
          </section>
        )}

        {/* TAB 4: ENQUIRIES INBOX */}
        {activeTab === "enquiries" && (
          <section className="space-y-3">
            {enquiries.length === 0 ? (
              <div className="rounded-2xl border border-black/10 bg-white p-10 text-center text-sm text-[#666666]">
                No client enquiries received yet.
              </div>
            ) : (
              enquiries.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-black/10 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-[#111111]">
                          {item.name}
                          {item.company ? ` · ${item.company}` : ""}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold ${
                            item.status === "new"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {item.status === "new" ? "New" : "Reviewed"}
                        </span>
                        <span className="rounded-full bg-[#f3f3f3] px-2.5 py-0.5 text-[0.68rem] font-medium text-[#333333]">
                          {item.service}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#555555]">
                        {item.email}
                        {item.budget ? ` · ${item.budget}` : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleEnquiryStatus(item)}
                        className="cursor-pointer rounded-full border border-black/15 px-3 py-1 text-xs font-semibold text-[#111111] hover:bg-[#f5f5f5]"
                      >
                        {item.status === "new" ? "Mark Reviewed" : "Reopen"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteEnquiry(item.id)}
                        aria-label="Delete enquiry"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-red-200 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#222222]">
                    {item.message}
                  </p>
                  <p className="mt-2 text-[0.7rem] text-[#777777]">
                    Received {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </section>
        )}
      </main>
    </div>
  );
}
