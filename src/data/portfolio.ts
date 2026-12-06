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

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  categoryId: string;
  categoryLabel: string;
  role: string;
  year: string;
  duration: string;
  image: string;
  accentColor: string;
  description: string;
  deliverables: string[];
  audioProfile: AudioProfile;
  featured?: boolean;
  youtubeUrl?: string;
}

export interface PortfolioCategory {
  id: string;
  title: string;
  subtitle?: string;
  tagline: string;
  items: PortfolioItem[];
}

export interface StudioService {
  id: string;
  title: string;
  description: string;
  icon: "sliders" | "waveform";
  image: string;
  capabilities: string[];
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

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: "mixing-mastering",
    title: "Mixing & Mastering",
    description: "Professional audio production for shows and music.",
    icon: "sliders",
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
    icon: "waveform",
    image: "/images/service-dubbing.svg",
    capabilities: [
      "Lip-Sync & Script Adaptation",
      "Multi-Lingual Voice Casting & Direction",
      "Foley & M&E Stem Preservation",
      "Turnkey Delivery for Major OTT Platforms",
    ],
  },
];

export const FEATURED_CREDITS: PortfolioItem[] = [
  {
    id: "lucky-guy",
    title: "LUCKY GUY",
    subtitle: "Webshow | Amazon miniTV",
    categoryId: "webshows",
    categoryLabel: "Webshow",
    role: "Mixing & Mastering",
    year: "2024",
    duration: "0:42",
    image: "/images/work-lucky-guy.svg",
    accentColor: "#d7ab6e",
    description:
      "Full dialogue balancing, immersive city Foley layering, and broadcast-compliant stereo mastering for Amazon miniTV's gritty crime drama.",
    deliverables: ["Dialogue Edit", "5.1 & Stereo Mix", "OTT QC Mastering"],
    audioProfile: "noir-thriller",
    featured: true,
    youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
  },
  {
    id: "ishq-kamina",
    title: "Ishq Kamina",
    subtitle: "Audio Series | Eight Networks",
    categoryId: "ott-dubbing",
    categoryLabel: "Audio Series",
    role: "OTT Platform Dubbing & Sound Design",
    year: "2024",
    duration: "0:38",
    image: "/images/work-ishq-kamina.svg",
    accentColor: "#c85a48",
    description:
      "Emotionally charged vocal direction, spatial binaural soundscapes, and lush score integration across 24 serialized audio episodes.",
    deliverables: ["Voice Direction", "Binaural Soundscape", "Series Mastering"],
    audioProfile: "romantic-drama",
    featured: true,
    youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
  },
  {
    id: "operation-cactus",
    title: "OPERATION CACTUS",
    subtitle: "Audio Series | Eight Networks",
    categoryId: "ott-dubbing",
    categoryLabel: "Audio Series",
    role: "OTT Dubbing & Tactical Soundscape",
    year: "2024",
    duration: "0:45",
    image: "/images/work-operation-cactus.svg",
    accentColor: "#b89f72",
    description:
      "High-impact tactical audio architecture featuring rotor dynamics, radio-comms filtering, and cinematic tension beds for Eight Networks.",
    deliverables: ["Tactical Foley", "Vocal Processing", "Dynamic Mastering"],
    audioProfile: "tactical-score",
    featured: true,
    youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
  },
];

export const SONGWRITER_AWARD_TRACKS: PortfolioItem[] = [
  {
    id: "survive",
    title: "Survive",
    subtitle: "AKoustic Soul",
    categoryId: "songwriter-award",
    categoryLabel: "Original Music",
    role: "Songwriting, Production & Mastering",
    year: "2024",
    duration: "3:44",
    image: "/images/songwriter-guitar.svg",
    accentColor: "#d7ab6e",
    description:
      "Award-winning acoustic soul ballad built on intimate ribbon-mic guitar tracking, warm analog compression, and soaring vocal harmonies.",
    deliverables: ["Original Composition", "Acoustic Tracking", "Master Release"],
    audioProfile: "acoustic-soul",
    featured: true,
    youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
  },
  {
    id: "i-start-again",
    title: "I Start Again",
    subtitle: "AKoustic Soul",
    categoryId: "songwriter-award",
    categoryLabel: "Original Music",
    role: "Songwriting, Arrangement & Mix",
    year: "2024",
    duration: "4:12",
    image: "/images/work-start-again.svg",
    accentColor: "#d7ab6e",
    description:
      "Reflective acoustic arrangement blending fingerpicked steel-string warmth with subtle cello swells and organic room reverb.",
    deliverables: ["Songwriting", "String Arrangement", "Stereo Mastering"],
    audioProfile: "acoustic-soul",
    featured: true,
    youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    id: "webshows",
    title: "WEBSHOWS",
    subtitle: "(MIXING & MASTERING)",
    tagline: "Bringing stories to life with pristine audio.",
    items: [
      FEATURED_CREDITS[0],
      {
        id: "the-suspect",
        title: "The Suspect",
        subtitle: "Amazon miniTV",
        categoryId: "webshows",
        categoryLabel: "Webshow",
        role: "Mixing & Mastering",
        year: "2024",
        duration: "0:40",
        image: "/images/work-the-suspect.svg",
        accentColor: "#8a99ad",
        description:
          "Claustrophobic interrogation room acoustics, sub-bass tension cues, and razor-sharp dialogue clarity.",
        deliverables: ["Dialogue Cleanup", "Sound Design", "OTT Stereo Mix"],
        audioProfile: "noir-thriller",
      },
      {
        id: "campus-diaries",
        title: "Campus Diaries",
        subtitle: "Amazon miniTV",
        categoryId: "webshows",
        categoryLabel: "Webshow",
        role: "Mixing & Mastering",
        year: "2023",
        duration: "0:36",
        image: "/images/work-campus-diaries.svg",
        accentColor: "#d7ab6e",
        description:
          "Youthful ensemble dialogue leveling, live-crowd ambience beds, and upbeat indie score balancing.",
        deliverables: ["Ensemble Dialogue Mix", "Music Balancing", "Broadcast Master"],
        audioProfile: "indie-master",
      },
      {
        id: "social-media-star",
        title: "Social Media Star",
        subtitle: "Amazon miniTV",
        categoryId: "webshows",
        categoryLabel: "Webshow",
        role: "Mixing & Mastering",
        year: "2024",
        duration: "0:34",
        image: "/images/work-social-star.svg",
        accentColor: "#c88296",
        description:
          "Crisp contemporary vocal sheen paired with punchy electronic transitions and UI sound design.",
        deliverables: ["SFX Design", "Dialogue Mastering", "Final Mix"],
        audioProfile: "commercial-anthem",
      },
    ],
  },
  {
    id: "ott-dubbing",
    title: "OTT PLATFORM DUBBING",
    tagline: "High-quality dubbing for global audiences.",
    items: [
      FEATURED_CREDITS[1],
      FEATURED_CREDITS[2],
      {
        id: "shakchunni-s2",
        title: "Shakchunni S2",
        subtitle: "Eight Networks",
        categoryId: "ott-dubbing",
        categoryLabel: "Audio Series",
        role: "OTT Dubbing & Horror Sound Design",
        year: "2024",
        duration: "0:44",
        image: "/images/work-shakchunni.svg",
        accentColor: "#b84b4b",
        description:
          "Atmospheric supernatural vocal layering, whispered binaural panning, and deep subterranean resonance.",
        deliverables: ["Voice Casting", "Spatial Horror FX", "Master Stems"],
        audioProfile: "tactical-score",
      },
      {
        id: "hunting-dead-rapist",
        title: "Hunting Dead Rapist",
        subtitle: "Eight Networks",
        categoryId: "ott-dubbing",
        categoryLabel: "Audio Series",
        role: "OTT Dubbing & Post-Production",
        year: "2024",
        duration: "0:41",
        image: "/images/work-hunting.svg",
        accentColor: "#788591",
        description:
          "Investigative crime-thriller narration with gritty room-tone continuity and tight dramatic pacing.",
        deliverables: ["Narrative Dubbing", "Ambience Stitching", "Final Mix"],
        audioProfile: "noir-thriller",
      },
    ],
  },
  {
    id: "songwriter-award",
    title: "SONGWRITER OF YEAR AWARD",
    subtitle: "(ORIGINAL)",
    tagline: "Music that speaks beyond words.",
    items: [
      SONGWRITER_AWARD_TRACKS[0],
      SONGWRITER_AWARD_TRACKS[1],
      {
        id: "fading-lights",
        title: "Fading Lights",
        subtitle: "AKoustic Soul",
        categoryId: "songwriter-award",
        categoryLabel: "Original Music",
        role: "Songwriting & Production",
        year: "2024",
        duration: "3:58",
        image: "/images/work-fading-lights.svg",
        accentColor: "#9eb3c2",
        description:
          "Dusk-toned atmospheric folk piece anchored by warm upright piano felt hammers and brushed percussion.",
        deliverables: ["Composition", "Arrangement", "Mastering"],
        audioProfile: "acoustic-soul",
        youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
      },
      {
        id: "better-tomorrow",
        title: "Better Tomorrow",
        subtitle: "AKoustic Soul",
        categoryId: "songwriter-award",
        categoryLabel: "Original Music",
        role: "Songwriting & Mastering",
        year: "2024",
        duration: "4:05",
        image: "/images/work-better-tomorrow.svg",
        accentColor: "#e0a96d",
        description:
          "Uplifting sunrise ballad building from solo acoustic guitar into a warm wide-stereo orchestral crest.",
        deliverables: ["Songwriting", "Live Tracking", "Master Release"],
        audioProfile: "acoustic-soul",
        youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
      },
      {
        id: "pinnacle",
        title: "Pinnacle",
        subtitle: "Utilis Mood Ad",
        categoryId: "songwriter-award",
        categoryLabel: "Original Music",
        role: "Songwriting & Commercial Production",
        year: "2024",
        duration: "3:30",
        image: "/images/work-indie-dreams.svg",
        accentColor: "#c89b5c",
        description:
          "Mood-driven commercial track built for Utilis, blending aspirational lyricism with cinematic production.",
        deliverables: ["Songwriting", "Production", "Commercial Master"],
        audioProfile: "commercial-anthem",
        youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
      },
      {
        id: "the-dance",
        title: "The Dance",
        subtitle: "YTPM Red Corner",
        categoryId: "songwriter-award",
        categoryLabel: "Original Music",
        role: "Composition & Mix",
        year: "2024",
        duration: "3:52",
        image: "/images/work-midnight-echoes.svg",
        accentColor: "#b84b4b",
        description:
          "Rhythmically charged original composition created for the YTPM Red Corner project, blending groove and atmosphere.",
        deliverables: ["Original Composition", "Arrangement", "Master"],
        audioProfile: "indie-master",
        youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
      },
    ],
  },
  {
    id: "ad-films",
    title: "AD FILMS",
    tagline: "Compelling audio for impactful stories.",
    items: [
      {
        id: "brand-anthem",
        title: "Brand Anthem",
        subtitle: "Tata Motors",
        categoryId: "ad-films",
        categoryLabel: "Commercial Film",
        role: "Sound Design & Score",
        year: "2024",
        duration: "0:30",
        image: "/images/work-tata-motors.svg",
        accentColor: "#8ea8c3",
        description:
          "Kinetic automotive engine textures fused with an evocative orchestral-electronic brand swell.",
        deliverables: ["Custom Score", "Automotive Foley", "TV & Digital Mix"],
        audioProfile: "commercial-anthem",
        youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
      },
      {
        id: "go-green",
        title: "Go Green",
        subtitle: "Bisleri",
        categoryId: "ad-films",
        categoryLabel: "Commercial Film",
        role: "Jingle & Acoustic Mix",
        year: "2024",
        duration: "0:30",
        image: "/images/work-bisleri.svg",
        accentColor: "#74b49b",
        description:
          "Organic water-droplet foley percussion and sunlit acoustic motif highlighting sustainability.",
        deliverables: ["Foley Recording", "Vocal Mix", "Broadcast Loudness"],
        audioProfile: "corporate-clean",
        youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
      },
      {
        id: "dream-bigger",
        title: "Dream Bigger",
        subtitle: "Samsung",
        categoryId: "ad-films",
        categoryLabel: "Commercial Film",
        role: "Sonic Branding & Mix",
        year: "2024",
        duration: "0:45",
        image: "/images/work-samsung.svg",
        accentColor: "#d7ab6e",
        description:
          "Wide-screen cinematic synth arpeggios and crisp voiceover presence tailored for flagship launch.",
        deliverables: ["Sonic Identity", "VO Recording", "Atmos Mix"],
        audioProfile: "commercial-anthem",
        youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
      },
      {
        id: "together-stronger",
        title: "Together Stronger",
        subtitle: "HDFC Life",
        categoryId: "ad-films",
        categoryLabel: "Commercial Film",
        role: "Emotional Score & VO Mix",
        year: "2023",
        duration: "0:50",
        image: "/images/work-hdfc.svg",
        accentColor: "#d49a6a",
        description:
          "Warm piano-and-strings narrative bed supporting intimate family storytelling and reassuring narration.",
        deliverables: ["Original Score", "VO Direction", "Master Mix"],
        audioProfile: "romantic-drama",
        youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
      },
      {
        id: "uti-mutual-fund",
        title: "UTI Mutual Fund Ad",
        subtitle: "UTI Mutual Fund",
        categoryId: "ad-films",
        categoryLabel: "Commercial Film",
        role: "Music Production & Mix",
        year: "2024",
        duration: "0:40",
        image: "/images/work-finpro.svg",
        accentColor: "#8ea8c3",
        description:
          "Trust-building financial narrative with clean orchestral underscore and authoritative voiceover direction for UTI Mutual Fund.",
        deliverables: ["Original Score", "VO Direction", "Broadcast Mix"],
        audioProfile: "corporate-clean",
        youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
      },
      {
        id: "dream-arts",
        title: "Dream Arts",
        subtitle: "Dream Arts",
        categoryId: "ad-films",
        categoryLabel: "Commercial Film",
        role: "Jingle & Brand Sound",
        year: "2024",
        duration: "0:35",
        image: "/images/work-techcorp.svg",
        accentColor: "#a882dd",
        description:
          "Uplifting creative brand jingle with live acoustic instruments and bright vocal harmonics for Dream Arts.",
        deliverables: ["Jingle Composition", "Live Recording", "Final Mix"],
        audioProfile: "commercial-anthem",
        youtubeUrl: "https://www.youtube.com/@Amplogic_Audio",
      },
    ],
  },
  {
    id: "animation-bgm",
    title: "ANIMATION BGM",
    tagline: "Immersive sound for animated worlds.",
    items: [
      {
        id: "fantasy-world",
        title: "Fantasy World",
        subtitle: "Animation Series",
        categoryId: "animation-bgm",
        categoryLabel: "Animation BGM",
        role: "Original BGM & World Foley",
        year: "2024",
        duration: "0:42",
        image: "/images/work-fantasy-world.svg",
        accentColor: "#a882dd",
        description:
          "Lush woodland chimes, mystical harp glissandos, and bespoke creature sound effects.",
        deliverables: ["Episodic Score", "Creature Foley", "Stereo Mix"],
        audioProfile: "fantasy-orchestral",
      },
      {
        id: "space-quest",
        title: "Space Quest",
        subtitle: "Animated Film",
        categoryId: "animation-bgm",
        categoryLabel: "Animation BGM",
        role: "Sci-Fi Score & Sound Design",
        year: "2024",
        duration: "0:46",
        image: "/images/work-space-quest.svg",
        accentColor: "#6fa3d2",
        description:
          "Zero-gravity analog synth sweeps, thruster sub-harmonics, and sweeping brass fanfare.",
        deliverables: ["Sci-Fi SFX", "Orchestral Synth Score", "Film Mix"],
        audioProfile: "fantasy-orchestral",
      },
      {
        id: "little-explorers",
        title: "Little Explorers",
        subtitle: "Kids Animation",
        categoryId: "animation-bgm",
        categoryLabel: "Animation BGM",
        role: "BGM & Character SFX",
        year: "2024",
        duration: "0:32",
        image: "/images/work-little-explorers.svg",
        accentColor: "#e2b05b",
        description:
          "Bouncy marimba melodies, expressive cartoon foley cues, and crisp character voice integration.",
        deliverables: ["Theme Music", "Cartoon Foley", "Broadcast Master"],
        audioProfile: "playful-kids",
      },
      {
        id: "the-time-machine",
        title: "The Time Machine",
        subtitle: "Animation Series",
        categoryId: "animation-bgm",
        categoryLabel: "Animation BGM",
        role: "Clockwork Soundscape & BGM",
        year: "2023",
        duration: "0:40",
        image: "/images/work-time-machine.svg",
        accentColor: "#c89b5c",
        description:
          "Intricate mechanical clockwork rhythms interwoven with orchestral suspense motifs.",
        deliverables: ["Mechanical SFX", "Series BGM", "Final Mastering"],
        audioProfile: "fantasy-orchestral",
      },
    ],
  },
  {
    id: "corporate-vo",
    title: "CORPORATE VO",
    tagline: "Professional voice for your brand.",
    items: [
      {
        id: "techcorp",
        title: "TechCorp",
        subtitle: "Corporate Film",
        categoryId: "corporate-vo",
        categoryLabel: "Corporate VO",
        role: "Executive Narration & Mix",
        year: "2024",
        duration: "0:35",
        image: "/images/work-techcorp.svg",
        accentColor: "#7ea1c4",
        description:
          "Authoritative, warm baritone narration paired with minimalist pulse-synth underscore.",
        deliverables: ["VO Casting", "Studio Recording", "Web & Keynote Mix"],
        audioProfile: "corporate-clean",
      },
      {
        id: "healthfirst",
        title: "HealthFirst",
        subtitle: "Corporate Video",
        categoryId: "corporate-vo",
        categoryLabel: "Corporate VO",
        role: "Voiceover & Sound Bed",
        year: "2024",
        duration: "0:33",
        image: "/images/work-healthfirst.svg",
        accentColor: "#74b49b",
        description:
          "Empathetic, reassuring clinical voice direction with gentle acoustic underscores.",
        deliverables: ["VO Direction", "Noise-Free Mastering", "Stereo Mix"],
        audioProfile: "corporate-clean",
      },
      {
        id: "edunext",
        title: "EduNext",
        subtitle: "Brand Film",
        categoryId: "corporate-vo",
        categoryLabel: "Corporate VO",
        role: "Multilingual VO & Mastering",
        year: "2024",
        duration: "0:38",
        image: "/images/work-edunext.svg",
        accentColor: "#d7ab6e",
        description:
          "Clear, engaging educational narration localized across English and regional voice tracks.",
        deliverables: ["Multi-Language VO", "Music Edit", "Loudness Master"],
        audioProfile: "corporate-clean",
      },
      {
        id: "finpro",
        title: "FinPro",
        subtitle: "Explainer Video",
        categoryId: "corporate-vo",
        categoryLabel: "Corporate VO",
        role: "VO & UI Motion SFX",
        year: "2023",
        duration: "0:30",
        image: "/images/work-finpro.svg",
        accentColor: "#98a6b8",
        description:
          "Crisp explainer narration synced to clean tactile UI micro-interactions and warm marimba beds.",
        deliverables: ["VO Recording", "UI Sound Design", "Final Mix"],
        audioProfile: "corporate-clean",
      },
    ],
  },
  {
    id: "kids-content",
    title: "KIDS CONTENT",
    tagline: "Fun. Engaging. Educational.",
    items: [
      {
        id: "mighty-kids",
        title: "Mighty Kids",
        subtitle: "YouTube Series",
        categoryId: "kids-content",
        categoryLabel: "Kids Content",
        role: "Theme Song & Character Mix",
        year: "2024",
        duration: "0:32",
        image: "/images/work-mighty-kids.svg",
        accentColor: "#e5a94c",
        description:
          "High-energy sing-along chorus, bright acoustic instrumentation, and animated character voice processing.",
        deliverables: ["Theme Composition", "Character Dubs", "YouTube Loudness"],
        audioProfile: "playful-kids",
      },
      {
        id: "little-learners",
        title: "Little Learners",
        subtitle: "Educational",
        categoryId: "kids-content",
        categoryLabel: "Kids Content",
        role: "Phonics Audio & BGM",
        year: "2024",
        duration: "0:28",
        image: "/images/work-little-learners.svg",
        accentColor: "#9bc47d",
        description:
          "Ultra-articulate early-learning voiceovers designed for effortless comprehension by young listeners.",
        deliverables: ["Clear Articulation VO", "Gentle BGM", "Episode Mix"],
        audioProfile: "playful-kids",
      },
      {
        id: "story-time",
        title: "Story Time",
        subtitle: "Kids Podcast",
        categoryId: "kids-content",
        categoryLabel: "Kids Content",
        role: "Narration & Bedtime Soundscape",
        year: "2024",
        duration: "0:40",
        image: "/images/work-story-time.svg",
        accentColor: "#d49a6a",
        description:
          "Cozy storytelling voiceovers layered with soft storybook pages, crickets, and gentle music-box themes.",
        deliverables: ["Podcast Production", "Foley Layering", "LUFS Mastering"],
        audioProfile: "playful-kids",
      },
      {
        id: "happy-tots",
        title: "Happy Tots",
        subtitle: "Kids Channel",
        categoryId: "kids-content",
        categoryLabel: "Kids Content",
        role: "Nursery Arrangement & Mix",
        year: "2023",
        duration: "0:30",
        image: "/images/work-happy-tots.svg",
        accentColor: "#8fb8de",
        description:
          "Playful ukulele, glockenspiel, and cheerful vocal harmonies mixed safely for young ears.",
        deliverables: ["Music Production", "Vocal Tuning", "Stereo Master"],
        audioProfile: "playful-kids",
      },
    ],
  },
  {
    id: "music-production",
    title: "MUSIC PRODUCTION",
    subtitle: "MIXING & MASTERING",
    tagline: "From idea to industry-ready.",
    items: [
      {
        id: "indie-dreams",
        title: "Indie Dreams",
        subtitle: "Original Track",
        categoryId: "music-production",
        categoryLabel: "Music Production",
        role: "Full Production & Master",
        year: "2024",
        duration: "3:36",
        image: "/images/work-indie-dreams.svg",
        accentColor: "#d7ab6e",
        description:
          "Dreamy reverb-drenched guitars, analog tape saturation, and punchy modern indie drum bus processing.",
        deliverables: ["Full Arrangement", "Vocal Production", "Streaming Master"],
        audioProfile: "indie-master",
      },
      {
        id: "midnight-echoes",
        title: "Midnight Echoes",
        subtitle: "Original Track",
        categoryId: "music-production",
        categoryLabel: "Music Production",
        role: "Mixing & Mastering",
        year: "2024",
        duration: "4:02",
        image: "/images/work-midnight-echoes.svg",
        accentColor: "#98a6b8",
        description:
          "Late-night electronic R&B production sculpted with deep sub-harmonic clarity and silky top-end air.",
        deliverables: ["Stem Mixing", "Analog Summing", "Apple Digital Master"],
        audioProfile: "noir-thriller",
      },
      {
        id: "the-next-chapter",
        title: "The Next Chapter",
        subtitle: "Original Track",
        categoryId: "music-production",
        categoryLabel: "Music Production",
        role: "Production & Acoustic Mix",
        year: "2024",
        duration: "3:49",
        image: "/images/work-next-chapter.svg",
        accentColor: "#d49a6a",
        description:
          "Organic songwriter arrangement balancing intimate room mics with warm stereo percussion.",
        deliverables: ["Production", "Mixing", "Mastering"],
        audioProfile: "acoustic-soul",
      },
      {
        id: "lost-in-harmony",
        title: "Lost in Harmony",
        subtitle: "Original Track",
        categoryId: "music-production",
        categoryLabel: "Music Production",
        role: "Vinyl-Warmth Mastering",
        year: "2023",
        duration: "4:18",
        image: "/images/work-lost-harmony.svg",
        accentColor: "#c89b5c",
        description:
          "Rich analog-chain mastering delivering effortless dynamic depth, stereo width, and warmth.",
        deliverables: ["Vinyl & Digital Master", "Reference Stems", "QC Check"],
        audioProfile: "indie-master",
      },
    ],
  },
];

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
