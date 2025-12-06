import { Controller, Get, Query } from "@nestjs/common";
import { PROFILES as SEED } from "../seed/profiles";
import { PROFILES } from "../data/db";
import { scoreV2 } from "../services/matching";
import { MatchPreferences, ScoringWeights } from "../domain/types";
import { canonicalCity, toTitleCase } from "../services/normalization";

@Controller("/search")
export class SearchController {
  @Get("")
  search(
    @Query()
    q: {
      age_min?: string;
      age_max?: string;
      location?: string;
      religion?: string;
      community?: string;
      caste?: string;
      limit?: string;
      cursor?: string;
      explain?: string;
      include_sensitive?: string;
      w_location?: string;
      w_religion?: string;
      w_community?: string;
      w_caste?: string;
      w_age?: string;
      w_education?: string;
      w_profession?: string;
      w_languages?: string;
    }
  ) {
    const all = PROFILES.length ? PROFILES : SEED;
    const normLocation = canonicalCity(q.location);
    const normReligion = toTitleCase(q.religion);
    const normCommunity = toTitleCase(q.community);
    const normCaste = toTitleCase(q.caste);
    const items = all.filter((p) => {
      if (q.age_min && p.age < Number(q.age_min)) return false;
      if (q.age_max && p.age > Number(q.age_max)) return false;
      if (normLocation && p.location !== normLocation) return false;
      if (normReligion && p.religion !== normReligion) return false;
      if (normCommunity && p.community !== normCommunity) return false;
      if (normCaste && p.caste !== normCaste) return false;
      return true;
    });
    const limit = q.limit ? Math.max(1, Math.min(Number(q.limit), 50)) : items.length;
    const explain = q.explain === "true";
    const includeSensitive = q.include_sensitive === "true";
    const weights: ScoringWeights = {
      location: q.w_location ? Number(q.w_location) : undefined,
      religion: q.w_religion ? Number(q.w_religion) : undefined,
      community: q.w_community ? Number(q.w_community) : undefined,
      caste: q.w_caste ? Number(q.w_caste) : undefined,
      age: q.w_age ? Number(q.w_age) : undefined,
      education: q.w_education ? Number(q.w_education) : undefined,
      profession: q.w_profession ? Number(q.w_profession) : undefined,
      languages: q.w_languages ? Number(q.w_languages) : undefined,
    };
    const prefs: MatchPreferences = {
      age: q.age_min ? Number(q.age_min) : undefined,
      location: normLocation,
      religion: normReligion,
      community: normCommunity,
      caste: normCaste,
      includeSensitive,
    };
    const ranked = items
      .map((p) => ({ p, r: scoreV2(p, prefs, weights, { normalize: true, version: "v2" }) }))
      .sort((a, b) => b.r.total - a.r.total);
    const startIndex = q.cursor ? ranked.findIndex((x) => x.p.id === q.cursor) + 1 : 0;
    const page = ranked.slice(startIndex, startIndex + limit);
    const nextCursor = page.length === limit ? page[page.length - 1].p.id : undefined;
    const itemsOut = explain ? page.map((x) => ({ ...x.r, profile: x.p })) : page.map((x) => x.p);
    return { items: itemsOut, meta: { total: ranked.length, limit, nextCursor, scorer_version: "v2" } };
  }
}

