import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  PORTFOLIO_CATEGORIES,
  STUDIO_PROFILE,
  STUDIO_TOUR_SPACES,
  type EnquiryRecord,
  type PortfolioCategory,
  type PortfolioItem,
  type StudioTourRoom,
} from "@/data/portfolio";
import { getMongoDb, isMongoConfigured } from "./mongodb";

export interface StudioProfile {
  handle: string;
  name: string;
  bio: string;
  avatar: string;
}

export interface StudioData {
  profile: StudioProfile;
  categories: PortfolioCategory[];
  tourSpaces: StudioTourRoom[];
  updatedAt: string;
}

export type StorageMode = "mongodb" | "local-file" | "seed-fallback";

export interface StudioDataResult {
  data: StudioData;
  storageMode: StorageMode;
  mongoError?: string;
}

interface StudioConfigDoc extends StudioData {
  _id: string;
}

export const DEFAULT_STUDIO_DATA: StudioData = {
  profile: STUDIO_PROFILE,
  categories: PORTFOLIO_CATEGORIES,
  tourSpaces: STUDIO_TOUR_SPACES,
  updatedAt: new Date("2026-12-15T00:00:00.000Z").toISOString(),
};

function getLocalStudioFilePath(): string {
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return path.join(os.tmpdir(), "amplogic-studio-db.json");
  }
  return path.join(process.cwd(), "data", "studio-db.json");
}

function getLocalEnquiriesFilePath(): string {
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return path.join(os.tmpdir(), "amplogic-enquiries.json");
  }
  return path.join(process.cwd(), "data", "enquiries.json");
}

export function isValidExternalUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isValidImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/images/")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function sanitizeStudioData(input: Partial<StudioData>): StudioData {
  const profile: StudioProfile = {
    handle: input.profile?.handle?.trim() || DEFAULT_STUDIO_DATA.profile.handle,
    name: input.profile?.name?.trim() || DEFAULT_STUDIO_DATA.profile.name,
    bio: input.profile?.bio?.trim() || DEFAULT_STUDIO_DATA.profile.bio,
    avatar:
      input.profile?.avatar && isValidImageUrl(input.profile.avatar)
        ? input.profile.avatar.trim()
        : DEFAULT_STUDIO_DATA.profile.avatar,
  };

  const categories: PortfolioCategory[] = Array.isArray(input.categories)
    ? input.categories
        .filter((cat) => cat && typeof cat.title === "string" && cat.title.trim())
        .map((cat, cIdx) => {
          const catTitle = cat.title.trim();
          const catId =
            cat.id?.trim() ||
            catTitle
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "") ||
            `category-${cIdx + 1}`;

          const items: PortfolioItem[] = Array.isArray(cat.items)
            ? cat.items
                .filter((item) => item && typeof item.title === "string" && item.title.trim())
                .map((item, iIdx) => ({
                  id:
                    item.id?.trim() ||
                    `${catId}-${iIdx + 1}-${Date.now().toString(36)}`,
                  title: item.title.trim(),
                  subtitle: item.subtitle?.trim() || catTitle,
                  externalUrl:
                    item.externalUrl && isValidExternalUrl(item.externalUrl)
                      ? item.externalUrl.trim()
                      : undefined,
                  sourcePlatform: item.sourcePlatform || undefined,
                  platformNote: item.platformNote?.trim() || undefined,
                  categoryId: catId,
                  categoryLabel: item.categoryLabel?.trim() || catTitle,
                  role: item.role?.trim() || "Audio Production",
                  year: item.year?.trim() || String(new Date().getFullYear()),
                  duration: item.duration?.trim() || "0:40",
                  image:
                    item.image && isValidImageUrl(item.image)
                      ? item.image.trim()
                      : "/images/thumb-lucky-official.svg",
                  fetchedImage:
                    item.fetchedImage && isValidImageUrl(item.fetchedImage)
                      ? item.fetchedImage.trim()
                      : undefined,
                  description:
                    item.description?.trim() ||
                    "Produced, mixed, and mastered at Amplogic Audio.",
                  deliverables: Array.isArray(item.deliverables)
                    ? item.deliverables.map((d) => String(d).trim()).filter(Boolean)
                    : ["Mixing", "Mastering"],
                  audioProfile: item.audioProfile || "acoustic-soul",
                  featured: Boolean(item.featured),
                }))
            : [];

          return {
            id: catId,
            title: catTitle,
            items,
          };
        })
    : DEFAULT_STUDIO_DATA.categories;

  const tourSpaces: StudioTourRoom[] = Array.isArray(input.tourSpaces)
    ? input.tourSpaces
        .filter((room) => room && typeof room.name === "string" && room.name.trim())
        .map((room, rIdx) => ({
          id: room.id?.trim() || `room-${rIdx + 1}-${Date.now().toString(36)}`,
          name: room.name.trim(),
          subtitle: room.subtitle?.trim() || "Amplogic Audio Studio",
          image:
            room.image && isValidImageUrl(room.image)
              ? room.image.trim()
              : "/images/studio/studio-control-room.svg",
          description:
            room.description?.trim() ||
            "Acoustically treated room calibrated for music and OTT production.",
          specs: Array.isArray(room.specs)
            ? room.specs.map((s) => String(s).trim()).filter(Boolean)
            : ["Acoustically Treated"],
        }))
    : DEFAULT_STUDIO_DATA.tourSpaces;

  return {
    profile,
    categories,
    tourSpaces,
    updatedAt: new Date().toISOString(),
  };
}

export async function getStudioData(): Promise<StudioDataResult> {
  if (isMongoConfigured()) {
    try {
      const db = await getMongoDb();
      if (db) {
        const col = db.collection<StudioConfigDoc>("studio_config");
        const existing = await col.findOne({ _id: "main" });
        if (existing) {
          const { _id: _omit, ...rest } = existing;
          return { data: rest, storageMode: "mongodb" };
        }
        // Seed initial document automatically on first MongoDB connection
        const seedDoc: StudioConfigDoc = { _id: "main", ...DEFAULT_STUDIO_DATA };
        await col.insertOne(seedDoc);
        return { data: DEFAULT_STUDIO_DATA, storageMode: "mongodb" };
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "MongoDB connection failed";
      return {
        data: DEFAULT_STUDIO_DATA,
        storageMode: "seed-fallback",
        mongoError: message,
      };
    }
  }

  // Fallback to local JSON file if MONGODB_URI is not configured yet
  try {
    const raw = await fs.readFile(getLocalStudioFilePath(), "utf-8");
    const parsed = JSON.parse(raw) as StudioData;
    return { data: parsed, storageMode: "local-file" };
  } catch {
    return { data: DEFAULT_STUDIO_DATA, storageMode: "seed-fallback" };
  }
}

export async function saveStudioData(
  input: Partial<StudioData>
): Promise<StudioDataResult> {
  const sanitized = sanitizeStudioData(input);

  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection<StudioConfigDoc>("studio_config");
      await col.updateOne(
        { _id: "main" },
        { $set: sanitized },
        { upsert: true }
      );
      return { data: sanitized, storageMode: "mongodb" };
    }
  }

  const filePath = getLocalStudioFilePath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(sanitized, null, 2), "utf-8");
  return { data: sanitized, storageMode: "local-file" };
}

export async function listEnquiriesFromDb(): Promise<{
  enquiries: EnquiryRecord[];
  storageMode: StorageMode;
}> {
  if (isMongoConfigured()) {
    try {
      const db = await getMongoDb();
      if (db) {
        const docs = await db
          .collection<EnquiryRecord & { _id?: unknown }>("enquiries")
          .find({}, { projection: { _id: 0 } })
          .sort({ createdAt: -1 })
          .limit(200)
          .toArray();
        return { enquiries: docs, storageMode: "mongodb" };
      }
    } catch {
      // Fall through to local file
    }
  }

  try {
    const raw = await fs.readFile(getLocalEnquiriesFilePath(), "utf-8");
    return {
      enquiries: JSON.parse(raw) as EnquiryRecord[],
      storageMode: "local-file",
    };
  } catch {
    return { enquiries: [], storageMode: "seed-fallback" };
  }
}

export async function createEnquiryInDb(
  record: EnquiryRecord
): Promise<{ enquiry: EnquiryRecord; storageMode: StorageMode }> {
  if (isMongoConfigured()) {
    try {
      const db = await getMongoDb();
      if (db) {
        await db.collection<EnquiryRecord>("enquiries").insertOne({ ...record });
        return { enquiry: record, storageMode: "mongodb" };
      }
    } catch {
      // Fall through to local fallback
    }
  }

  try {
    const filePath = getLocalEnquiriesFilePath();
    let existing: EnquiryRecord[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      existing = JSON.parse(raw) as EnquiryRecord[];
    } catch {
      existing = [];
    }
    const next = [record, ...existing].slice(0, 100);
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(next, null, 2), "utf-8");
    return { enquiry: record, storageMode: "local-file" };
  } catch {
    return { enquiry: record, storageMode: "seed-fallback" };
  }
}

export async function updateEnquiryStatusInDb(
  id: string,
  status: "new" | "reviewed"
): Promise<boolean> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const res = await db
        .collection<EnquiryRecord>("enquiries")
        .updateOne({ id }, { $set: { status } });
      return res.matchedCount > 0;
    }
  }

  const filePath = getLocalEnquiriesFilePath();
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const list = JSON.parse(raw) as EnquiryRecord[];
    const idx = list.findIndex((item) => item.id === id);
    if (idx === -1) return false;
    list[idx] = { ...list[idx], status };
    await fs.writeFile(filePath, JSON.stringify(list, null, 2), "utf-8");
    return true;
  } catch {
    return false;
  }
}

export async function deleteEnquiryInDb(id: string): Promise<boolean> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const res = await db
        .collection<EnquiryRecord>("enquiries")
        .deleteOne({ id });
      return res.deletedCount > 0;
    }
  }

  const filePath = getLocalEnquiriesFilePath();
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const list = JSON.parse(raw) as EnquiryRecord[];
    const next = list.filter((item) => item.id !== id);
    if (next.length === list.length) return false;
    await fs.writeFile(filePath, JSON.stringify(next, null, 2), "utf-8");
    return true;
  } catch {
    return false;
  }
}
