"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  STUDIO_TOUR_SPACES,
  type EnquiryRecord,
  type PortfolioItem,
  type StudioTourRoom,
} from "@/data/portfolio";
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
  mediaEmbedItem: PortfolioItem | null;
  openMediaEmbed: (item: PortfolioItem) => void;
  closeMediaEmbed: () => void;
  tourSpaces: StudioTourRoom[];
  setTourSpaces: (spaces: StudioTourRoom[]) => void;
  tourOpen: boolean;
  openStudioTour: () => void;
  closeStudioTour: () => void;
  enquiryOpen: boolean;
  enquiryPresetService: string;
  openEnquiry: (service?: string) => void;
  closeEnquiry: () => void;
  enquiries: EnquiryRecord[];
  addEnquiry: (record: EnquiryRecord) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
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
  const [mediaEmbedItem, setMediaEmbedItem] = useState<PortfolioItem | null>(
    null
  );
  const [tourSpaces, setTourSpaces] = useState<StudioTourRoom[]>(
    STUDIO_TOUR_SPACES
  );
  const [tourOpen, setTourOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryPresetService, setEnquiryPresetService] =
    useState("Mixing & Mastering");
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setSavedIds(getSavedCreditIds());
    setRecentIds(getRecentPlayedIds());
    setEnquiries(getLocalEnquiries());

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

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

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

  const openMediaEmbed = useCallback((item: PortfolioItem) => {
    // Stop synth preview if opening an external media embed
    if (item.externalUrl) {
      studioAudio.stop();
      setIsPlaying(false);
    }
    setMediaEmbedItem(item);
  }, []);

  const closeMediaEmbed = useCallback(() => {
    setMediaEmbedItem(null);
  }, []);

  const openStudioTour = useCallback(() => {
    setTourOpen(true);
  }, []);

  const closeStudioTour = useCallback(() => {
    setTourOpen(false);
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
        mediaEmbedItem,
        openMediaEmbed,
        closeMediaEmbed,
        tourSpaces,
        setTourSpaces,
        tourOpen,
        openStudioTour,
        closeStudioTour,
        enquiryOpen,
        enquiryPresetService,
        openEnquiry,
        closeEnquiry,
        enquiries,
        addEnquiry,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white shadow-lg"
        >
          {toastMessage}
        </div>
      )}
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
