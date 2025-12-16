export enum ContentFormat {
  REELS = 'Reels (Video)',
  CAROUSEL = 'Carousel (Slides)'
}

export interface RiseAnalysis {
  relatable: string;
  insightful: string;
  shareable: string;
  emotional: string;
}

export interface ContentItem {
  id: number;
  sequence: string; // "Slide 1" or "00:00 - 00:05"
  visual: string;
  script_or_caption: string;
  duration_seconds?: number; // Optional, mostly for reels
}

export interface GeneratedResponse {
  hooks: string[];
  rise_analysis: RiseAnalysis;
  content_plan: ContentItem[];
  suggested_caption: string;
  hashtags: string[];
  competitors?: string[];
  sources?: { title: string; uri: string }[];
}

export interface UserInput {
  topic: string;
  audience: string;
  format: ContentFormat;
  tone: string;
  durationOrSlides: string;
  language: string;
}