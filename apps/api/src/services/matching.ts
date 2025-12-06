import { Profile, MatchPreferences, ScoringWeights, ScoreBreakdownItem } from "../domain/types";

export function score(profile: Profile, prefs: Partial<Profile>): number {
  let s = 0;
  if (prefs.location && profile.location === prefs.location) s += 2;
  if (prefs.religion && profile.religion === prefs.religion) s += 2;
  if (prefs.community && profile.community === prefs.community) s += 2;
  if (prefs.caste && profile.caste === prefs.caste) s += 1;
  if (typeof prefs.age === "number") {
    const diff = Math.abs((prefs.age as number) - profile.age);
    s += Math.max(0, 2 - Math.min(diff, 2));
  }
  return s;
}

function cap(n: number | undefined, max: number): number {
  const v = typeof n === "number" ? n : 0;
  return Math.min(Math.max(v, 0), max);
}

export function scoreV2(
  profile: Profile,
  prefs: MatchPreferences,
  weights: ScoringWeights = {},
  options: { maxWeightPerKey?: number; normalize?: boolean; ageBand?: number; version?: string } = {}
): { total: number; breakdown: ScoreBreakdownItem[]; version: string } {
  const maxW = options.maxWeightPerKey ?? 5;
  const ageBand = options.ageBand ?? 5;
  const version = options.version ?? "v2";
  const w = {
    location: cap(weights.location, maxW) || 2,
    religion: cap(weights.religion, maxW) || 2,
    community: cap(weights.community, maxW) || 2,
    caste: cap(weights.caste, maxW) || 1,
    age: cap(weights.age, maxW) || 2,
    education: cap(weights.education, maxW) || 1,
    profession: cap(weights.profession, maxW) || 1,
    languages: cap(weights.languages, maxW) || 1,
  };

  const breakdown: ScoreBreakdownItem[] = [];
  let sum = 0;
  let maxSum = 0;

  const sensitiveAllowed = !!prefs.includeSensitive;

  if (prefs.location && profile.location) {
    maxSum += w.location;
    if (profile.location === prefs.location) {
      sum += w.location;
      breakdown.push({ key: "location", value: profile.location, weight: w.location, contribution: w.location, reason: "Same city" });
    } else {
      breakdown.push({ key: "location", value: profile.location, weight: w.location, contribution: 0 });
    }
  }

  if (prefs.religion && profile.religion) {
    maxSum += sensitiveAllowed ? w.religion : 0;
    if (sensitiveAllowed && profile.religion === prefs.religion) {
      sum += w.religion;
      breakdown.push({ key: "religion", value: profile.religion, weight: w.religion, contribution: w.religion, reason: "Religion match" });
    }
  }

  if (prefs.community && profile.community) {
    maxSum += sensitiveAllowed ? w.community : 0;
    if (sensitiveAllowed && profile.community === prefs.community) {
      sum += w.community;
      breakdown.push({ key: "community", value: profile.community, weight: w.community, contribution: w.community, reason: "Community match" });
    }
  }

  if (prefs.caste && profile.caste) {
    maxSum += sensitiveAllowed ? w.caste : 0;
    if (sensitiveAllowed && profile.caste === prefs.caste) {
      sum += w.caste;
      breakdown.push({ key: "caste", value: profile.caste, weight: w.caste, contribution: w.caste, reason: "Caste match" });
    }
  }

  if (typeof prefs.age === "number" && typeof profile.age === "number") {
    maxSum += w.age;
    const diff = Math.abs(prefs.age - profile.age);
    const frac = Math.max(0, 1 - diff / ageBand);
    const contrib = frac * w.age;
    sum += contrib;
    breakdown.push({ key: "age", value: String(profile.age), weight: w.age, contribution: contrib, reason: "Age proximity" });
  }

  if (prefs.education && profile.education) {
    maxSum += w.education;
    if (profile.education === prefs.education) {
      sum += w.education;
      breakdown.push({ key: "education", value: profile.education, weight: w.education, contribution: w.education, reason: "Education match" });
    }
  }

  if (prefs.profession && profile.profession) {
    maxSum += w.profession;
    if (profile.profession === prefs.profession) {
      sum += w.profession;
      breakdown.push({ key: "profession", value: profile.profession, weight: w.profession, contribution: w.profession, reason: "Occupation match" });
    }
  }

  if (prefs.languages && profile.languages && profile.languages.length) {
    maxSum += w.languages;
    const intersect = prefs.languages.filter((x) => profile.languages!.includes(x));
    if (intersect.length) {
      sum += w.languages;
      breakdown.push({ key: "languages", value: intersect.join(","), weight: w.languages, contribution: w.languages, reason: "Language overlap" });
    }
  }

  const total = options.normalize && maxSum > 0 ? (sum / maxSum) * 100 : sum;
  return { total, breakdown, version };
}

