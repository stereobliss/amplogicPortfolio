"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Check, Inbox, Send, X } from "lucide-react";
import type { EnquiryRecord } from "@/data/portfolio";
import {
  clearEnquiryDraft,
  getEnquiryDraft,
  saveEnquiryDraft,
} from "@/lib/localStore";
import { useStudio } from "./StudioProvider";

const SERVICE_OPTIONS = [
  "Mixing & Mastering",
  "OTT Platform Dubbing",
  "Original Music & Score",
  "Ad Films & Sonic Branding",
  "Animation BGM / Kids Content",
  "Corporate VO",
];

export function EnquiryDialog() {
  const {
    enquiryOpen,
    enquiryPresetService,
    closeEnquiry,
    enquiries,
    addEnquiry,
  } = useStudio();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const nameId = useId();
  const emailId = useId();
  const companyId = useId();
  const serviceId = useId();
  const budgetId = useId();
  const messageId = useId();

  const [tab, setTab] = useState<"compose" | "history">("compose");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState("Mixing & Mastering");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const draft = getEnquiryDraft();
    setName(draft.name);
    setEmail(draft.email);
    setCompany(draft.company);
    setBudget(draft.budget);
    setMessage(draft.message);
  }, []);

  useEffect(() => {
    if (enquiryOpen) {
      setService(
        SERVICE_OPTIONS.includes(enquiryPresetService)
          ? enquiryPresetService
          : "Mixing & Mastering"
      );
      setSubmitted(false);
      setErrorMsg("");
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    } else if (dialogRef.current?.open) {
      dialogRef.current.close();
      dialogRef.current.returnValue = "";
    }
  }, [enquiryOpen, enquiryPresetService]);

  useEffect(() => {
    saveEnquiryDraft({ name, email, company, service, budget, message });
  }, [name, email, company, service, budget, message]);

  // Light-dismiss fallback for browsers without closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) closeEnquiry();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [closeEnquiry]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          service,
          budget,
          message,
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as { enquiry: EnquiryRecord };
        addEnquiry(data.enquiry);
      } else {
        const err = (await res.json()) as { error?: string };
        throw new Error(err.error || "Please check required fields.");
      }
    } catch {
      const localRecord: EnquiryRecord = {
        id: `local_${Date.now().toString(36)}`,
        name: name.trim(),
        email: email.trim(),
        company: company.trim() || undefined,
        service,
        budget: budget.trim() || undefined,
        message: message.trim(),
        createdAt: new Date().toISOString(),
        status: "new",
      };
      addEnquiry(localRecord);
    } finally {
      setSubmitting(false);
    }

    clearEnquiryDraft();
    setName("");
    setEmail("");
    setCompany("");
    setBudget("");
    setMessage("");
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        closeEnquiry();
      }}
      className="lt-dialog"
    >
      <div className="flex max-h-[88dvh] flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-black/10 px-6 py-4">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#666666]">
              @Amplogic_Audio
            </p>
            <h1 id={titleId} className="mt-0.5 text-xl font-bold text-[#111111]">
              Business Enquiry
            </h1>
          </div>

          <button
            type="button"
            onClick={closeEnquiry}
            aria-label="Close business enquiry"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-[#f5f5f5] text-[#111111] transition-colors hover:bg-[#e5e5e5]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="flex items-center gap-2 border-b border-black/10 px-6 py-2.5">
          <button
            type="button"
            onClick={() => setTab("compose")}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              tab === "compose"
                ? "bg-[#111111] text-white"
                : "text-[#555555] hover:text-[#111111]"
            }`}
          >
            New Brief
          </button>
          <button
            type="button"
            onClick={() => setTab("history")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              tab === "history"
                ? "bg-[#111111] text-white"
                : "text-[#555555] hover:text-[#111111]"
            }`}
          >
            <Inbox className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Saved Enquiries ({enquiries.length})</span>
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          {tab === "history" ? (
            <div className="space-y-3">
              {enquiries.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#555555]">
                  No enquiries submitted yet. Send a project brief and it will be logged here.
                </p>
              ) : (
                enquiries.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-black/10 bg-[#f7f7f7] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#111111]">
                        {item.name}
                        {item.company ? ` • ${item.company}` : ""}
                      </p>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[0.68rem] font-semibold text-[#111111] shadow-xs">
                        {item.service}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#555555]">{item.email}</p>
                    <p className="mt-2.5 text-sm text-[#222222]">{item.message}</p>
                    <p className="mt-2 text-[0.68rem] text-[#777777]">
                      Saved {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          ) : submitted ? (
            <div className="flex flex-col items-center py-8 text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#111111] text-white">
                <Check className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-bold text-[#111111]">
                Brief Received
              </h2>
              <p className="mt-2 max-w-md text-sm text-[#555555]">
                Thank you. Your project enquiry has been logged for the Amplogic Audio team and saved in this browser.
              </p>
              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setTab("history")}
                  className="cursor-pointer rounded-full border border-black/15 px-4 py-2 text-xs font-semibold text-[#111111] hover:bg-[#f5f5f5]"
                >
                  View Saved Log
                </button>
                <button
                  type="button"
                  onClick={closeEnquiry}
                  className="cursor-pointer rounded-full bg-[#111111] px-5 py-2 text-xs font-semibold text-white hover:opacity-90"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {errorMsg}
                </p>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={nameId} className="mb-1.5 block text-xs font-semibold text-[#222222]">
                    Your Name *
                  </label>
                  <input
                    id={nameId}
                    type="text"
                    required
                    autoFocus
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Mehta"
                    className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#888888] focus:border-[#111111] focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor={emailId} className="mb-1.5 block text-xs font-semibold text-[#222222]">
                    Email Address *
                  </label>
                  <input
                    id={emailId}
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rohan@studio.in"
                    className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#888888] focus:border-[#111111] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={companyId} className="mb-1.5 block text-xs font-semibold text-[#222222]">
                    Production House / Brand
                  </label>
                  <input
                    id={companyId}
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional"
                    className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#888888] focus:border-[#111111] focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor={serviceId} className="mb-1.5 block text-xs font-semibold text-[#222222]">
                    Primary Discipline
                  </label>
                  <select
                    id={serviceId}
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#111111] focus:bg-white"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor={budgetId} className="mb-1.5 block text-xs font-semibold text-[#222222]">
                  Timeline / Scope
                </label>
                <input
                  id={budgetId}
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. 8-episode OTT dubbing, delivery next month"
                  className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#888888] focus:border-[#111111] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor={messageId} className="mb-1.5 block text-xs font-semibold text-[#222222]">
                  Project Brief *
                </label>
                <textarea
                  id={messageId}
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your show, track, film, or sonic goals..."
                  className="w-full rounded-lg border border-black/15 bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#888888] focus:border-[#111111] focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <p className="text-[0.7rem] text-[#666666]">
                  Drafts auto-save in your browser before submission.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-[#111111] px-6 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{submitting ? "Saving..." : "Submit Enquiry"}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
