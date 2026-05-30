export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  period: string;
  comingSoon?: boolean;
}

export interface TravelPin {
  id: string;
  name: string;
  country: string;
  coordinates: [number, number];
  gradient: string; // Tailwind gradient classes for card bg
  emoji: string;
  journal: string;
  photos: string[];
  visited: string;
}

export interface MusicEntry {
  id: string;
  artist: string;
  title: string;
  type: "album" | "track" | "playlist";
  coverUrl?: string;
  note: string;
}
