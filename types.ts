export enum WorkType {
  DRAMA = '电视剧',
  VARIETY = '综艺',
  INTERVIEW = '采访',
  BTS = '花絮'
}

export interface Work {
  id: string;
  title: string;
  year: string;
  type: WorkType;
  coverUrl: string;
  recommendation: string; // One sentence recommendation
  link: string; // External link
}

export interface MaterialCategory {
  id: string;
  title: string;
  icon: string; // Lucide icon name or emoji
  description: string;
  driveLink: string;
}

export interface UpdateLog {
  id: string;
  date: string;
  content: string;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  tag: string;
}

export interface Quote {
  text: string;
  source: string;
}