import { Controller, Get, Query } from "@nestjs/common";
import { PROFILES as SEED } from "../seed/profiles";
import { PROFILES } from "../data/db";
import { scoreV2 } from "../services/matching";
import { MatchPreferences, ScoringWeights } from "../domain/types";
import { canonicalCity, toTitleCase } from "../services/normalization";

@Controller("/recommendations")
export class RecommendationsController {
  @Get("")
  list(
    @Query()
    q: {
      baseline_location?: string;
      baseline_religion?: string;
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
    const items = PROFILES.length ? PROFILES : SEED;
    const limit = q.limit ? Math.max(1, Math.min(Number(q.limit), 50)) : 5;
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
      location: canonicalCity(q.baseline_location),
      religion: toTitleCase(q.baseline_religion),
      includeSensitive,
    };
    const scored = items
      .map((p) => ({ p, r: scoreV2(p, prefs, weights, { normalize: true, version: "v2" }) }))
      .sort((a, b) => b.r.total - a.r.total);
    const startIndex = q.cursor ? scored.findIndex((x) => x.p.id === q.cursor) + 1 : 0;
    const page = scored.slice(startIndex, startIndex + limit);
    const nextCursor = page.length === limit ? page[page.length - 1].p.id : undefined;
    const itemsOut = explain ? page.map((x) => ({ ...x.r, profile: x.p })) : page.map((x) => x.p);
    return { items: itemsOut, meta: { total: scored.length, limit, nextCursor, scorer_version: "v2" } };
  }
}

