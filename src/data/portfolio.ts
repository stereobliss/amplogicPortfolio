export type AudioProfile =
  | "noir-thriller"
  | "romantic-drama"
  | "tactical-score"
  | "acoustic-soul"
  | "commercial-anthem"
  | "fantasy-orchestral"
  | "corporate-clean"
  | "playful-kids"
  | "indie-master";

export type SourcePlatform = "youtube" | "spotify" | "drive" | "custom";

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  externalUrl?: string;
  sourcePlatform?: SourcePlatform;
  platformNote?: string;
  categoryId: string;
  categoryLabel: string;
  role: string;
  year: string;
  duration: string;
  image: string;
  fetchedImage?: string;
  description: string;
  deliverables: string[];
  audioProfile: AudioProfile;
  featured?: boolean;
}

export interface PortfolioCategory {
  id: string;
  title: string;
  items: PortfolioItem[];
}

export interface StudioTourRoom {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  description: string;
  specs: string[];
}

export interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  company?: string;
  service: string;
  budget?: string;
  message: string;
  createdAt: string;
  status: "new" | "reviewed";
}

export const STUDIO_PROFILE = {
  // handle: "@Amplogic_Audio",
  name: "Amplogic Audio",
  bio: "Amplogic Audio is your one stop solution for all your musical needs.",
  avatar: "/images/studio/studio-control-room.svg",
};

export const STUDIO_TOUR_SPACES: StudioTourRoom[] = [
  {
    id: "control-room",
    name: "Control Room A",
    subtitle: "Calibrated Monitoring & Producer Desk",
    image: "/images/studio/studio-control-room.svg",
    description:
      "Acoustically tuned control suite featuring custom timber quadratic diffusers, dual nearfield studio monitors, and an ergonomic DAW & MIDI production desk.",
    specs: ["Custom Timber Diffusion", "Dual Nearfield Monitors", "61-Key Studio Controller"],
  },
  {
    id: "vocal-booth",
    name: "Vocal & Dubbing Booth",
    subtitle: "Isolated Recording & OTT Lip-Sync Room",
    image: "/images/studio/studio-vocal-booth.svg",
    description:
      "Whisper-quiet isolated vocal booth with large-diaphragm condenser microphones, warm tungsten lighting, and direct visual sightline for dubbing direction.",
    specs: ["Tube & FET Condensers", "Zero-Bleed Isolation", "Direct Talkback Sightline"],
  },
  {
    id: "mixing-suite",
    name: "Mixing & Mastering Suite",
    subtitle: "Analog Summing & Loudness Compliance",
    image: "/images/studio/studio-mixing-suite.svg",
    description:
      "Dedicated console and outboard processing chain calibrated for webshows, broadcast commercials, Spotify/Apple Digital Masters, and OTT deliverables.",
    specs: ["Tactile Console Faders", "Analog Outboard Chain", "OTT -14/-24 LKFS QC"],
  },
  {
    id: "live-room",
    name: "Live Acoustic Room",
    subtitle: "Guitars, Instruments & Foley Tracking",
    image: "/images/studio/studio-live-room.svg",
    description:
      "Warm hardwood live room tailored for steel-string guitars, percussion, intimate ensembles, and custom Foley layering.",
    specs: ["Hardwood Acoustic Floor", "Vintage Ribbon Mics", "Isolated Amp Routing"],
  },
];

export const STUDIO_SERVICES = [
  {
    id: "mixing-mastering",
    title: "Mixing & Mastering",
    description: "Professional audio production for shows and music.",
    icon: "sliders" as const,
    image: "/images/service-mixing.svg",
    capabilities: [
      "Dolby Atmos & Stereo Broadcast Mixing",
      "Dialogue Cleanup & Ambience Sculpting",
      "OTT Loudness Compliance (-14 / -24 LKFS)",
      "Analog-Warmth Commercial Mastering",
    ],
  },
  {
    id: "ott-dubbing",
    title: "OTT Platform Dubbing",
    description: "High-quality dubbing for entertainment content.",
    icon: "waveform" as const,
    image: "/images/service-dubbing.svg",
    capabilities: [
      "Lip-Sync & Script Adaptation",
      "Multi-Lingual Voice Casting & Direction",
      "Foley & M&E Stem Preservation",
      "Turnkey Delivery for Major OTT Platforms",
    ],
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    id: "webshows",
    title: "WEBSHOWS (MIXING & MASTERING)",
    items: [
      {
        id: "lucky-guy-official",
        title: "Lucky Guy - Official | Amazon miniTV",
        subtitle: "Amazon miniTV • Official Trailer",
        categoryId: "webshows",
        categoryLabel: "Webshows (Mixing & Mastering)",
        role: "Mixing & Mastering",
        year: "2024",
        duration: "0:42",
        image: "/images/thumb-lucky-official.svg",
        description:
          "Trailer dialogue punch, cinematic sub transitions, and broadcast-compliant loudness mastering for Amazon miniTV's Lucky Guy.",
        deliverables: ["Trailer Mix", "Dialogue Polish", "OTT Loudness Master"],
        audioProfile: "noir-thriller",
        featured: true,
      },
      {
        id: "lucky-guy-season-1",
        title: "Lucky Guy - Season 1 | Amazon miniTV",
        subtitle: "Amazon miniTV • Full Series",
        categoryId: "webshows",
        categoryLabel: "Webshows (Mixing & Mastering)",
        role: "Series Mixing & Mastering",
        year: "2024",
        duration: "0:45",
        image: "/images/thumb-lucky-s1.svg",
        description:
          "Complete episodic dialogue balancing, immersive city Foley layering, and cohesive season-wide stereo mastering.",
        deliverables: ["Episodic Mix", "Foley & Ambience", "Season QC Master"],
        audioProfile: "noir-thriller",
        featured: true,
      },
      {
        id: "the-suspect",
        title: "The Suspect | Amazon miniTV",
        subtitle: "Amazon miniTV",
        categoryId: "webshows",
        categoryLabel: "Webshows (Mixing & Mastering)",
        role: "Mixing & Mastering",
        year: "2024",
        duration: "0:40",
        image: "/images/work-the-suspect.svg",
        description:
          "Claustrophobic interrogation room acoustics, sub-bass tension cues, and razor-sharp dialogue clarity.",
        deliverables: ["Dialogue Cleanup", "Sound Design", "OTT Stereo Mix"],
        audioProfile: "noir-thriller",
      },
      {
        id: "campus-diaries",
        title: "Campus Diaries | Amazon miniTV",
        subtitle: "Amazon miniTV",
        categoryId: "webshows",
        categoryLabel: "Webshows (Mixing & Mastering)",
        role: "Mixing & Mastering",
        year: "2023",
        duration: "0:36",
        image: "/images/work-campus-diaries.svg",
        description:
          "Youthful ensemble dialogue leveling, live-crowd ambience beds, and upbeat indie score balancing.",
        deliverables: ["Ensemble Dialogue Mix", "Music Balancing", "Broadcast Master"],
        audioProfile: "indie-master",
      },
    ],
  },
  {
    id: "ott-dubbing",
    title: "OTT PLATFORM DUBBING",
    items: [
      {
        id: "ishq-kamina",
        title: "Ishq Kamina | Eight Networks",
        subtitle: "Audio Series • Eight Networks",
        categoryId: "ott-dubbing",
        categoryLabel: "OTT Platform Dubbing",
        role: "OTT Dubbing & Sound Design",
        year: "2024",
        duration: "0:38",
        image: "/images/work-ishq-kamina.svg",
        description:
          "Emotionally charged vocal direction, spatial binaural soundscapes, and lush score integration across serialized episodes.",
        deliverables: ["Voice Direction", "Binaural Soundscape", "Series Mastering"],
        audioProfile: "romantic-drama",
        featured: true,
      },
      {
        id: "operation-cactus",
        title: "Operation Cactus | Eight Networks",
        subtitle: "Audio Series • Eight Networks",
        categoryId: "ott-dubbing",
        categoryLabel: "OTT Platform Dubbing",
        role: "OTT Dubbing & Tactical Soundscape",
        year: "2024",
        duration: "0:45",
        image: "/images/work-operation-cactus.svg",
        description:
          "High-impact tactical audio architecture featuring rotor dynamics, radio-comms filtering, and cinematic tension beds.",
        deliverables: ["Tactical Foley", "Vocal Processing", "Dynamic Mastering"],
        audioProfile: "tactical-score",
        featured: true,
      },
      {
        id: "shakchunni-s2",
        title: "Shakchunni S2 | Eight Networks",
        subtitle: "Audio Series • Eight Networks",
        categoryId: "ott-dubbing",
        categoryLabel: "OTT Platform Dubbing",
        role: "OTT Dubbing & Horror Sound Design",
        year: "2024",
        duration: "0:44",
        image: "/images/work-shakchunni.svg",
        description:
          "Atmospheric supernatural vocal layering, whispered binaural panning, and deep subterranean resonance.",
        deliverables: ["Voice Casting", "Spatial Horror FX", "Master Stems"],
        audioProfile: "tactical-score",
      },
      {
        id: "hunting-dead-rapist",
        title: "Hunting Dead Rapist | Eight Networks",
        subtitle: "Audio Series • Eight Networks",
        categoryId: "ott-dubbing",
        categoryLabel: "OTT Platform Dubbing",
        role: "OTT Dubbing & Post-Production",
        year: "2024",
        duration: "0:41",
        image: "/images/work-hunting.svg",
        description:
          "Investigative crime-thriller narration with gritty room-tone continuity and tight dramatic pacing.",
        deliverables: ["Narrative Dubbing", "Ambience Stitching", "Final Mix"],
        audioProfile: "noir-thriller",
      },
    ],
  },
  {
    id: "songwriter-award",
    title: "SONGWRITER OF YEAR AWARD (ORIGINAL)",
    items: [
      {
        id: "survive",
        title: "Survive | AKoustic Soul",
        subtitle: "Original Release • Award Winner",
        categoryId: "songwriter-award",
        categoryLabel: "Songwriter of Year Award",
        role: "Songwriting, Production & Mastering",
        year: "2024",
        duration: "3:44",
        image: "/images/songwriter-guitar.svg",
        description:
          "Award-winning acoustic soul ballad built on intimate ribbon-mic guitar tracking, warm analog compression, and soaring vocal harmonies.",
        deliverables: ["Original Composition", "Acoustic Tracking", "Master Release"],
        audioProfile: "acoustic-soul",
        featured: true,
      },
      {
        id: "i-start-again",
        title: "I Start Again | AKoustic Soul",
        subtitle: "Original Release • AKoustic Soul",
        categoryId: "songwriter-award",
        categoryLabel: "Songwriter of Year Award",
        role: "Songwriting, Arrangement & Mix",
        year: "2024",
        duration: "4:12",
        image: "/images/work-start-again.svg",
        description:
          "Reflective acoustic arrangement blending fingerpicked steel-string warmth with subtle cello swells and organic room reverb.",
        deliverables: ["Songwriting", "String Arrangement", "Stereo Mastering"],
        audioProfile: "acoustic-soul",
        featured: true,
      },
    ],
  },
  {
    id: "ad-films",
    title: "AD FILMS",
    items: [
      {
        id: "brand-anthem",
        title: "Brand Anthem | Tata Motors",
        subtitle: "Commercial Film • Tata Motors",
        categoryId: "ad-films",
        categoryLabel: "Ad Films",
        role: "Sound Design & Score",
        year: "2024",
        duration: "0:30",
        image: "/images/work-tata-motors.svg",
        description:
          "Kinetic automotive engine textures fused with an evocative orchestral-electronic brand swell.",
        deliverables: ["Custom Score", "Automotive Foley", "TV & Digital Mix"],
        audioProfile: "commercial-anthem",
      },
      {
        id: "go-green",
        title: "Go Green | Bisleri",
        subtitle: "Commercial Film • Bisleri",
        categoryId: "ad-films",
        categoryLabel: "Ad Films",
        role: "Jingle & Acoustic Mix",
        year: "2024",
        duration: "0:30",
        image: "/images/work-bisleri.svg",
        description:
          "Organic water-droplet foley percussion and sunlit acoustic motif highlighting sustainability.",
        deliverables: ["Foley Recording", "Vocal Mix", "Broadcast Loudness"],
        audioProfile: "corporate-clean",
      },
      {
        id: "dream-bigger",
        title: "Dream Bigger | Samsung",
        subtitle: "Commercial Film • Samsung",
        categoryId: "ad-films",
        categoryLabel: "Ad Films",
        role: "Sonic Branding & Mix",
        year: "2024",
        duration: "0:45",
        image: "/images/work-samsung.svg",
        description:
          "Wide-screen cinematic synth arpeggios and crisp voiceover presence tailored for flagship launch.",
        deliverables: ["Sonic Identity", "VO Recording", "Atmos Mix"],
        audioProfile: "commercial-anthem",
      },
      {
        id: "together-stronger",
        title: "Together Stronger | HDFC Life",
        subtitle: "Commercial Film • HDFC Life",
        categoryId: "ad-films",
        categoryLabel: "Ad Films",
        role: "Emotional Score & VO Mix",
        year: "2023",
        duration: "0:50",
        image: "/images/work-hdfc.svg",
        description:
          "Warm piano-and-strings narrative bed supporting intimate family storytelling and reassuring narration.",
        deliverables: ["Original Score", "VO Direction", "Master Mix"],
        audioProfile: "romantic-drama",
      },
    ],
  },
  {
    id: "animation-bgm",
    title: "ANIMATION BGM",
    items: [
      {
        id: "fantasy-world",
        title: "Fantasy World | Animation Series",
        subtitle: "Animation Series",
        categoryId: "animation-bgm",
        categoryLabel: "Animation BGM",
        role: "Original BGM & World Foley",
        year: "2024",
        duration: "0:42",
        image: "/images/work-fantasy-world.svg",
        description:
          "Lush woodland chimes, mystical harp glissandos, and bespoke creature sound effects.",
        deliverables: ["Episodic Score", "Creature Foley", "Stereo Mix"],
        audioProfile: "fantasy-orchestral",
      },
      {
        id: "space-quest",
        title: "Space Quest | Animated Film",
        subtitle: "Animated Film",
        categoryId: "animation-bgm",
        categoryLabel: "Animation BGM",
        role: "Sci-Fi Score & Sound Design",
        year: "2024",
        duration: "0:46",
        image: "/images/work-space-quest.svg",
        description:
          "Zero-gravity analog synth sweeps, thruster sub-harmonics, and sweeping brass fanfare.",
        deliverables: ["Sci-Fi SFX", "Orchestral Synth Score", "Film Mix"],
        audioProfile: "fantasy-orchestral",
      },
    ],
  },
  {
    id: "corporate-vo",
    title: "CORPORATE VO",
    items: [
      {
        id: "techcorp",
        title: "TechCorp | Corporate Film",
        subtitle: "Corporate Film",
        categoryId: "corporate-vo",
        categoryLabel: "Corporate VO",
        role: "Executive Narration & Mix",
        year: "2024",
        duration: "0:35",
        image: "/images/work-techcorp.svg",
        description:
          "Authoritative, warm baritone narration paired with minimalist pulse-synth underscore.",
        deliverables: ["VO Casting", "Studio Recording", "Web & Keynote Mix"],
        audioProfile: "corporate-clean",
      },
      {
        id: "edunext",
        title: "EduNext | Brand Film",
        subtitle: "Brand Film",
        categoryId: "corporate-vo",
        categoryLabel: "Corporate VO",
        role: "Multilingual VO & Mastering",
        year: "2024",
        duration: "0:38",
        image: "/images/work-edunext.svg",
        description:
          "Clear, engaging educational narration localized across English and regional voice tracks.",
        deliverables: ["Multi-Language VO", "Music Edit", "Loudness Master"],
        audioProfile: "corporate-clean",
      },
    ],
  },
  {
    id: "kids-content",
    title: "KIDS CONTENT",
    items: [
      {
        id: "mighty-kids",
        title: "Mighty Kids | YouTube Series",
        subtitle: "YouTube Series",
        categoryId: "kids-content",
        categoryLabel: "Kids Content",
        role: "Theme Song & Character Mix",
        year: "2024",
        duration: "0:32",
        image: "/images/work-mighty-kids.svg",
        description:
          "High-energy sing-along chorus, bright acoustic instrumentation, and animated character voice processing.",
        deliverables: ["Theme Composition", "Character Dubs", "YouTube Loudness"],
        audioProfile: "playful-kids",
      },
      {
        id: "story-time",
        title: "Story Time | Kids Podcast",
        subtitle: "Kids Podcast",
        categoryId: "kids-content",
        categoryLabel: "Kids Content",
        role: "Narration & Bedtime Soundscape",
        year: "2024",
        duration: "0:40",
        image: "/images/work-story-time.svg",
        description:
          "Cozy storytelling voiceovers layered with soft storybook pages, crickets, and gentle music-box themes.",
        deliverables: ["Podcast Production", "Foley Layering", "LUFS Mastering"],
        audioProfile: "playful-kids",
      },
    ],
  },
  {
    id: "music-production",
    title: "MUSIC PRODUCTION MIXING & MASTERING",
    items: [
      {
        id: "achyutam-keshavam",
        title: "Achyutam Keshavam Krishna Damodaram | New...",
        subtitle: "YouTube • Adidev Bhakti",
        platformNote: "YouTube · Adidev Bhakti",
        categoryId: "music-production",
        categoryLabel: "Music Production Mixing & Mastering",
        role: "Music Production, Mixing & Mastering",
        year: "2024",
        duration: "4:18",
        image: "/images/thumb-achyutam.svg",
        description:
          "Devotional acoustic & orchestral arrangement blending bansuri, tabla, warm strings, and pristine vocal clarity.",
        deliverables: ["Full Production", "Vocal Mixing", "Streaming Master"],
        audioProfile: "acoustic-soul",
      },
      {
        id: "raastey-kapil",
        title: "Raastey - Kapil Gautam",
        subtitle: "Original Single • Kapil Gautam",
        categoryId: "music-production",
        categoryLabel: "Music Production Mixing & Mastering",
        role: "Arrangement, Mixing & Mastering",
        year: "2023",
        duration: "3:52",
        image: "/images/thumb-raastey.svg",
        description:
          "Atmospheric indie-pop production sculpted with wide stereo guitars, crisp percussive groove, and analog warmth.",
        deliverables: ["Arrangement", "Stem Mixing", "Digital Master"],
        audioProfile: "indie-master",
      },
      {
        id: "tujh-sang-laagi",
        title: "Tujh Sang Laagi",
        subtitle: "Original Track",
        categoryId: "music-production",
        categoryLabel: "Music Production Mixing & Mastering",
        role: "Music Production & Mastering",
        year: "2023",
        duration: "4:06",
        image: "/images/thumb-tujh-sang.svg",
        description:
          "Lush romantic ballad layered with expressive string swells, intimate vocal ambience, and dynamic master headroom.",
        deliverables: ["Music Production", "Mixing", "Mastering"],
        audioProfile: "romantic-drama",
      },
      {
        id: "o-maa-nihar",
        title: "O Maa | Nihar Mayekar | Preeti Pai | Mothers Day 2019",
        subtitle: "Official Music Video • Nihar Mayekar & Preeti Pai",
        categoryId: "music-production",
        categoryLabel: "Music Production Mixing & Mastering",
        role: "Production, Mixing & Mastering",
        year: "2019",
        duration: "4:24",
        image: "/images/thumb-o-maa.svg",
        description:
          "Heartfelt Mother's Day tribute single built around grand piano dynamics and emotive dual vocal production.",
        deliverables: ["Vocal Tracking", "Piano & Strings Mix", "Final Master"],
        audioProfile: "romantic-drama",
      },
      {
        id: "door-tum-official",
        title:
          "Door Tum Official Video | दूर तुम हिंदी प्रेम गीत | Latest Hindi Superhit Love Song | NPreets Music",
        subtitle: "Official Video • NPreets Music",
        categoryId: "music-production",
        categoryLabel: "Music Production Mixing & Mastering",
        role: "Music Production, Mix & Master",
        year: "2023",
        duration: "3:58",
        image: "/images/thumb-door-tum.svg",
        description:
          "Contemporary Hindi romantic single crafted with rich acoustic guitars, warm vocal sheen, and streaming-ready punch.",
        deliverables: ["Full Production", "Mixing", "YouTube & DSP Master"],
        audioProfile: "acoustic-soul",
      },
      {
        id: "vitthal-vitthal-abhang",
        title:
          "Vitthal Vitthal | विठ्ठल विठ्ठल | मराठी अभंग | Super Hit Marathi Abhang | Nihar Mayekar | Preeti Pai",
        subtitle: "Marathi Abhang • Nihar Mayekar & Preeti Pai",
        categoryId: "music-production",
        categoryLabel: "Music Production Mixing & Mastering",
        role: "Traditional Production, Mixing & Mastering",
        year: "2022",
        duration: "4:40",
        image: "/images/thumb-vitthal.svg",
        description:
          "Traditional Marathi devotional Abhang recording capturing live harmonium, pakhawaj percussion, and resonant chorus vocals.",
        deliverables: ["Live Percussion Mix", "Vocal Balancing", "Master Release"],
        audioProfile: "acoustic-soul",
      },
    ],
  },
];

export const FEATURED_CREDITS = PORTFOLIO_CATEGORIES[0].items.slice(0, 2).concat(
  PORTFOLIO_CATEGORIES[1].items.slice(0, 1)
);

export const SONGWRITER_AWARD_TRACKS = PORTFOLIO_CATEGORIES[2].items;

export const ALL_PORTFOLIO_ITEMS: PortfolioItem[] = (() => {
  const seen = new Set<string>();
  const list: PortfolioItem[] = [];
  for (const cat of PORTFOLIO_CATEGORIES) {
    for (const item of cat.items) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        list.push(item);
      }
    }
  }
  return list;
})();
