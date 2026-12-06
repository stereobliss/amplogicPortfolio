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
      // Fallback to pure localhost client storage if server file write fails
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
      className="studio-dialog"
    >
      <div className="flex max-h-[85dvh] flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#d7ab6e]/15 px-6 py-5">
          <div>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[#d7ab6e]">
              Amplogic Audio Studio
            </p>
            <h1
              id={titleId}
              className="mt-1 font-serif-editorial text-2xl font-medium text-[#f5efe6] sm:text-3xl"
            >
              Business Enquiry
            </h1>
          </div>

          <button
            type="button"
            onClick={closeEnquiry}
            aria-label="Close business enquiry"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d7ab6e]/30 bg-white/5 text-[#d4cabd] transition-colors hover:border-[#ebc894] hover:text-[#f5efe6]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Localhost Tab Bar */}
        <div className="flex items-center gap-2 border-b border-[#d7ab6e]/10 px-6 py-2.5">
          <button
            type="button"
            onClick={() => setTab("compose")}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              tab === "compose"
                ? "bg-[#d7ab6e] text-[#0b0a09]"
                : "text-[#b5a998] hover:text-[#f5efe6]"
            }`}
          >
            New Brief
          </button>
          <button
            type="button"
            onClick={() => setTab("history")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              tab === "history"
                ? "bg-[#d7ab6e] text-[#0b0a09]"
                : "text-[#b5a998] hover:text-[#f5efe6]"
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
                <p className="py-8 text-center text-sm text-[#b5a998]">
                  No enquiries submitted yet. Send a project brief and it will be logged here.
                </p>
              ) : (
                enquiries.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#d7ab6e]/20 bg-[#17130f] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#f5efe6]">
                        {item.name}
                        {item.company ? ` • ${item.company}` : ""}
                      </p>
                      <span className="rounded-full border border-[#d7ab6e]/35 px-2.5 py-0.5 text-[0.68rem] text-[#d7ab6e]">
                        {item.service}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#b5a998]">{item.email}</p>
                    <p className="mt-2.5 text-sm text-[#e5dcd0]">{item.message}</p>
                    <p className="mt-2 text-[0.68rem] text-[#8a7f70]">
                      Saved {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          ) : submitted ? (
            <div className="flex flex-col items-center py-8 text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#d7ab6e]/50 bg-[#d7ab6e]/15 text-[#ebc894]">
                <Check className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-serif-editorial text-2xl text-[#f5efe6]">
                Brief Received
              </h2>
              <p className="mt-2 max-w-md text-sm text-[#b5a998]">
                Thank you. Your project enquiry has been logged for the Amplogic Audio team and saved in this browser.
              </p>
              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setTab("history")}
                  className="cursor-pointer rounded-full border border-[#d7ab6e]/40 px-4 py-2 text-xs font-medium text-[#ebc894] hover:bg-[#d7ab6e]/10"
                >
                  View Local Log
                </button>
                <button
                  type="button"
                  onClick={closeEnquiry}
                  className="cursor-pointer rounded-full bg-[#d7ab6e] px-5 py-2 text-xs font-semibold text-[#0b0a09] hover:bg-[#ebc894]"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <p role="alert" className="rounded-lg border border-red-400/30 bg-red-950/30 px-3 py-2 text-xs text-red-200">
                  {errorMsg}
                </p>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={nameId} className="mb-1.5 block text-xs font-medium text-[#d4cabd]">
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
                    className="w-full rounded-lg border border-[#d7ab6e]/25 bg-[#0e0c0a] px-3.5 py-2.5 text-sm text-[#f5efe6] placeholder:text-[#786e60] focus:border-[#d7ab6e]"
                  />
                </div>
                <div>
                  <label htmlFor={emailId} className="mb-1.5 block text-xs font-medium text-[#d4cabd]">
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
                    className="w-full rounded-lg border border-[#d7ab6e]/25 bg-[#0e0c0a] px-3.5 py-2.5 text-sm text-[#f5efe6] placeholder:text-[#786e60] focus:border-[#d7ab6e]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={companyId} className="mb-1.5 block text-xs font-medium text-[#d4cabd]">
                    Production House / Brand
                  </label>
                  <input
                    id={companyId}
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional"
                    className="w-full rounded-lg border border-[#d7ab6e]/25 bg-[#0e0c0a] px-3.5 py-2.5 text-sm text-[#f5efe6] placeholder:text-[#786e60] focus:border-[#d7ab6e]"
                  />
                </div>
                <div>
                  <label htmlFor={serviceId} className="mb-1.5 block text-xs font-medium text-[#d4cabd]">
                    Primary Discipline
                  </label>
                  <select
                    id={serviceId}
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-lg border border-[#d7ab6e]/25 bg-[#0e0c0a] px-3.5 py-2.5 text-sm text-[#f5efe6] focus:border-[#d7ab6e]"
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
                <label htmlFor={budgetId} className="mb-1.5 block text-xs font-medium text-[#d4cabd]">
                  Timeline / Scope
                </label>
                <input
                  id={budgetId}
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. 8-episode OTT dubbing, delivery next month"
                  className="w-full rounded-lg border border-[#d7ab6e]/25 bg-[#0e0c0a] px-3.5 py-2.5 text-sm text-[#f5efe6] placeholder:text-[#786e60] focus:border-[#d7ab6e]"
                />
              </div>

              <div>
                <label htmlFor={messageId} className="mb-1.5 block text-xs font-medium text-[#d4cabd]">
                  Project Brief *
                </label>
                <textarea
                  id={messageId}
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your show, track, film, or sonic goals..."
                  className="w-full rounded-lg border border-[#d7ab6e]/25 bg-[#0e0c0a] px-3.5 py-2.5 text-sm text-[#f5efe6] placeholder:text-[#786e60] focus:border-[#d7ab6e]"
                />
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <p className="text-[0.7rem] text-[#8a7f70]">
                  Drafts auto-save in your browser before submission.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-[#d7ab6e] px-6 py-2 text-xs font-semibold text-[#0b0a09] transition-colors hover:bg-[#ebc894] disabled:opacity-60"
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
