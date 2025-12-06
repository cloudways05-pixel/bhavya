export function toTitleCase(s?: string): string | undefined {
  if (!s) return s;
  return s
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function canonicalEducation(s?: string): string | undefined {
  if (!s) return s;
  const v = s.trim().toLowerCase();
  if (["btech", "b.tech", "bachelor of technology"].includes(v)) return "B.Tech";
  if (["be", "b.e", "bachelor of engineering"].includes(v)) return "B.E";
  if (["mba", "master of business administration"].includes(v)) return "MBA";
  return toTitleCase(s.trim());
}

export function canonicalProfession(s?: string): string | undefined {
  if (!s) return s;
  const v = s.trim().toLowerCase();
  if (["software engineer", "developer", "programmer"].includes(v)) return "Software Engineer";
  return toTitleCase(s.trim());
}

export function canonicalCity(s?: string): string | undefined {
  if (!s) return s;
  return toTitleCase(s.trim());
}

export function canonicalState(s?: string): string | undefined {
  if (!s) return s;
  return toTitleCase(s.trim());
}
