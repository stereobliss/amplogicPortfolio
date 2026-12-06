"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { EnquiryRecord, PortfolioItem } from "@/data/portfolio";
import { studioAudio } from "@/lib/audioEngine";
import {
  getLocalEnquiries,
  getRecentPlayedIds,
  getSavedCreditIds,
  pushRecentPlayedId,
  saveLocalEnquiry,
  toggleSavedCreditId,
} from "@/lib/localStore";

interface StudioContextValue {
  activeTrack: PortfolioItem | null;
  isPlaying: boolean;
  playProgress: number;
  playTrack: (item: PortfolioItem) => void;
  togglePlayPause: () => void;
  stopTrack: () => void;
  savedIds: string[];
  toggleSaved: (id: string) => void;
  recentIds: string[];
  selectedProject: PortfolioItem | null;
  openProject: (item: PortfolioItem) => void;
  closeProject: () => void;
  enquiryOpen: boolean;
  enquiryPresetService: string;
  openEnquiry: (service?: string) => void;
  closeEnquiry: () => void;
  enquiries: EnquiryRecord[];
  addEnquiry: (record: EnquiryRecord) => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [activeTrack, setActiveTrack] = useState<PortfolioItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playProgress, setPlayProgress] = useState(0);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(
    null
  );
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryPresetService, setEnquiryPresetService] =
    useState("Mixing & Mastering");
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);

  useEffect(() => {
    setSavedIds(getSavedCreditIds());
    setRecentIds(getRecentPlayedIds());
    setEnquiries(getLocalEnquiries());

    fetch("/api/enquiries")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { enquiries?: EnquiryRecord[] } | null) => {
        if (data?.enquiries && data.enquiries.length > 0) {
          setEnquiries(data.enquiries);
        }
      })
      .catch(() => {
        // Keep localStorage enquiries if API unavailable
      });

    return () => {
      studioAudio.stop();
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setPlayProgress((prev) => (prev >= 100 ? 0 : prev + 1.5));
    }, 220);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const playTrack = useCallback(
    (item: PortfolioItem) => {
      if (activeTrack?.id === item.id && isPlaying) {
        studioAudio.stop();
        setIsPlaying(false);
        return;
      }
      setActiveTrack(item);
      setPlayProgress(4);
      setIsPlaying(true);
      studioAudio.start(item.audioProfile);
      setRecentIds(pushRecentPlayedId(item.id));
    },
    [activeTrack?.id, isPlaying]
  );

  const togglePlayPause = useCallback(() => {
    if (!activeTrack) return;
    if (isPlaying) {
      studioAudio.stop();
      setIsPlaying(false);
    } else {
      studioAudio.start(activeTrack.audioProfile);
      setIsPlaying(true);
    }
  }, [activeTrack, isPlaying]);

  const stopTrack = useCallback(() => {
    studioAudio.stop();
    setIsPlaying(false);
    setActiveTrack(null);
    setPlayProgress(0);
  }, []);

  const toggleSaved = useCallback((id: string) => {
    setSavedIds(toggleSavedCreditId(id));
  }, []);

  const openProject = useCallback((item: PortfolioItem) => {
    setSelectedProject(item);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const openEnquiry = useCallback((service = "Mixing & Mastering") => {
    setEnquiryPresetService(service);
    setEnquiryOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setEnquiryOpen(false);
  }, []);

  const addEnquiry = useCallback((record: EnquiryRecord) => {
    const next = saveLocalEnquiry(record);
    setEnquiries(next);
  }, []);

  return (
    <StudioContext.Provider
      value={{
        activeTrack,
        isPlaying,
        playProgress,
        playTrack,
        togglePlayPause,
        stopTrack,
        savedIds,
        toggleSaved,
        recentIds,
        selectedProject,
        openProject,
        closeProject,
        enquiryOpen,
        enquiryPresetService,
        openEnquiry,
        closeEnquiry,
        enquiries,
        addEnquiry,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error("useStudio must be used inside StudioProvider");
  }
  return ctx;
}
