
export enum MilestoneStatus {
  NOT_YET = 'not_yet',
  SOMETIMES = 'sometimes',
  YES = 'yes'
}

export type DevelopmentArea = 'Motor' | 'Cognitive' | 'Language' | 'Social';

export interface Milestone {
  id: string;
  title: string;
  description: string;
  ageMonths: number;
  area: DevelopmentArea;
  whoReference?: string;
}

export interface BabyProfile {
  id: string;
  name: string;
  dob: string;
  gender?: 'Boy' | 'Girl' | 'Other';
  isPreterm: boolean;
  weeksEarly?: number;
}

export interface Activity {
  id: string;
  name: string;
  skill: string;
  duration: string;
  ageRange: string;
  area: DevelopmentArea;
  steps: string[];
  safetyNotes: string;
}

export type DiaperType = 'wet' | 'dirty' | 'mixed';
export type PoopColor = 'mustard' | 'brown' | 'green' | 'dark';
export type PoopConsistency = 'seedy' | 'soft' | 'runny' | 'firm';
export type WetHeaviness = 'light' | 'medium' | 'heavy';

export interface DiaperLog {
  id: string;
  type: DiaperType;
  timestamp: string; // ISO string
  color?: PoopColor;
  consistency?: PoopConsistency;
  heaviness?: WetHeaviness;
  notes?: string;
}

export interface UserState {
  currentBabyId?: string;
  babies: BabyProfile[];
  milestoneProgress: Record<string, MilestoneStatus>; // key: milestoneId
  completedActivities: string[];
  diaperLogs: DiaperLog[];
}
