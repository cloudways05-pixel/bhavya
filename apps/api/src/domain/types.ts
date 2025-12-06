export type Profile = {
  id: string;
  displayName: string;
  age: number;
  heightCm?: number;
  religion?: string;
  community?: string;
  caste?: string;
  location?: string;
  languages?: string[];
  education?: string;
  profession?: string;
  incomeAnnual?: number;
};

export type Preference = {
  userId: string;
  minAge?: number;
  maxAge?: number;
  religions?: string[];
  communities?: string[];
  castes?: string[];
  locations?: string[];
  education?: string[];
  professions?: string[];
};

export type ScoringWeights = {
  location?: number;
  religion?: number;
  community?: number;
  caste?: number;
  age?: number;
  education?: number;
  profession?: number;
  languages?: number;
};

export type MatchPreferences = {
  age?: number;
  location?: string;
  religion?: string;
  community?: string;
  caste?: string;
  education?: string;
  profession?: string;
  languages?: string[];
  includeSensitive?: boolean;
  hardFilters?: {
    ageMin?: number;
    ageMax?: number;
    verifiedOnly?: boolean;
    cities?: string[];
  };
};

export type ScoreBreakdownItem = {
  key: string;
  value?: string;
  weight: number;
  contribution: number;
  reason?: string;
};

export type ScoredProfile = {
  profile: Profile;
  score: number;
  breakdown?: ScoreBreakdownItem[];
  scorerVersion: string;
};

