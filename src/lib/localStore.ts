"use client";

import type { EnquiryRecord } from "@/data/portfolio";

const KEYS = {
  SAVED_IDS: "amplogic_saved_credits_v1",
  RECENT_IDS: "amplogic_recent_plays_v1",
  ENQUIRIES: "amplogic_local_enquiries_v1",
  DRAFT: "amplogic_enquiry_draft_v1",
} as const;

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function getSavedCreditIds(): string[] {
  return safeRead<string[]>(KEYS.SAVED_IDS, []);
}

export function toggleSavedCreditId(id: string): string[] {
  const current = getSavedCreditIds();
  const exists = current.includes(id);
  const next = exists ? current.filter((item) => item !== id) : [id, ...current];
  safeWrite(KEYS.SAVED_IDS, next);
  return next;
}

export function getRecentPlayedIds(): string[] {
  return safeRead<string[]>(KEYS.RECENT_IDS, []);
}

export function pushRecentPlayedId(id: string): string[] {
  const current = getRecentPlayedIds().filter((item) => item !== id);
  const next = [id, ...current].slice(0, 8);
  safeWrite(KEYS.RECENT_IDS, next);
  return next;
}

export function getLocalEnquiries(): EnquiryRecord[] {
  return safeRead<EnquiryRecord[]>(KEYS.ENQUIRIES, []);
}

export function saveLocalEnquiry(record: EnquiryRecord): EnquiryRecord[] {
  const current = getLocalEnquiries();
  const next = [record, ...current].slice(0, 20);
  safeWrite(KEYS.ENQUIRIES, next);
  return next;
}

export interface EnquiryDraft {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

export function getEnquiryDraft(): EnquiryDraft {
  return safeRead<EnquiryDraft>(KEYS.DRAFT, {
    name: "",
    email: "",
    company: "",
    service: "Mixing & Mastering",
    budget: "",
    message: "",
  });
}

export function saveEnquiryDraft(draft: EnquiryDraft): void {
  safeWrite(KEYS.DRAFT, draft);
}

export function clearEnquiryDraft(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEYS.DRAFT);
}
