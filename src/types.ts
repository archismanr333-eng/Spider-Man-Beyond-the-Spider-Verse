export interface Character {
  id: string;
  name: string;
  codename: string;
  earth: string;
  actor: string;
  origin: string;
  stats: {
    strength: number;
    agility: number;
    intellect: number;
    stealth: number;
    multiverseSync: number;
  };
  abilities: string[];
  signatureWeapon: string;
  colorScheme: {
    primary: string;
    secondary: string;
    neon: string;
    border: string;
    bgGlow: string;
  };
  tagline: string;
  description: string;
  soundEffect: string; // e.g., "THWIP!", "BOOM!", "GZ-ZIP!"
  hologramAsset: string; // Fallback graphics / SVG descriptors
  videoUrl?: string;
  videoTitle?: string;
  universeDetails?: string;
  introHighlights?: string[];
}

export interface MultiverseNode {
  id: string;
  name: string;
  designation: string;
  threatLevel: "MINIMAL" | "STABLE" | "UNSTABLE" | "CRITICAL" | "COLLAPSING";
  dangerColor: string;
  primaryResident: string;
  description: string;
  visualTheme: string;
  storyRelevance: string;
  coords: { x: number; y: number }; // Percentage for placement on our floating grid
}

export interface StoryMoment {
  id: string;
  title: string;
  subtitle: string;
  chapter: string;
  description: string;
  panelText: string;
  accentColor: string;
  imageAlt: string;
  multiverseIndicator: string;
}

export interface SpiderVariant {
  spiderName: string;
  earthDesignation: string;
  originStory: string;
  signatureAbility: string;
  suitTheme: string;
  keyAllies: string[];
  archNemesis: string;
  stats: {
    acrobatics: number;
    combat: number;
    tech: number;
    stealth: number;
    multiverseSync: number;
  };
  comicCardPrompt: string; // Dynamic layout visualizer script
  unlockDate: string;
}

export interface ComicDialogue {
  speaker: string;
  text: string;
  type: "speech" | "thought" | "whisper" | "shout";
}

export interface ComicPanel {
  id: string;
  title?: string;
  caption?: string; // Yellow narrator caption box
  soundEffect?: string; // e.g. "THWIP!", "BZZZT!", "KRA-KOW!", "BOOM!"
  dialogues: ComicDialogue[];
  illustrationTheme: {
    bgColor: string;
    accentColor: string;
    pattern: "halftone" | "speed-lines" | "glitch-matrix" | "spidey-sense" | "dark-alley" | "neon-city";
    svgIcon?: string;
  };
  description: string;
}

export interface ComicPage {
  pageNumber: number;
  title: string;
  narration: string;
  layout: "single-splash" | "dual-split" | "tri-grid" | "quad-grid";
  panels: ComicPanel[];
}

export interface ComicChapter {
  id: string;
  issueNumber: string;
  title: string;
  subtitle: string;
  arc: string;
  releaseDate: string;
  writer: string;
  artist: string;
  coverAccent: string; // Tailwind gradient / hex
  coverTheme: "red-black" | "cyan-magenta" | "purple-gold" | "yellow-black" | "dark-prowler";
  summary: string;
  keyEvents: string[];
  pages: ComicPage[];
}

