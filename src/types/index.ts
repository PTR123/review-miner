export interface Review {
  id: string;
  text: string;
  category?: CategoryType;
  keywords?: string[];
}

export type CategoryType =
  | 'ui-ux'
  | 'reporting'
  | 'pricing'
  | 'migration'
  | 'support'
  | 'integrations'
  | 'reliability';

export interface CategoryConfig {
  id: CategoryType;
  label: string;
  keywords: string[];
  color: string;
  icon: string;
}

export interface ClusterResult {
  category: CategoryType;
  count: number;
  reviews: Review[];
  topKeywords: string[];
}

export interface MVPBrief {
  title: string;
  problemStatement: string;
  targetAudience: string;
  keyFeatures: string[];
  differentiators: string[];
  markdown: string;
}