
export interface ReedConfig {
  // PART 1
  discovery: string;
  role: string;
  experience: string;
  instrument: string;
  // PART 2
  thickness: string;
  toneColor: string;
  toneColorCustom?: string;
  resistance: string;
  // PART 3
  concerns: string[];
  habits: string;
  // PART 4
  additionalNotes: string;
}

export interface FeedbackConfig {
  satisfaction: string;
  keepSameStyle: string;
  thicknessChange: string;
  toneChange: string;
  resistanceChange: string;
  improvements: string[];
  improvementsCustom?: string;
  additionalNotes: string;
}

export interface RecommendationResponse {
  cane: string;
  shape: string;
  profile: string;
  reason: string;
}

export enum PricingPlan {
  STUDENT = 'Standard (학생용)',
  PRO = 'Elite (전문가용)',
  SUBSCRIPTION = 'Concierge (정기구독)'
}
