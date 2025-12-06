const env = (name: string, fallback?: string) => process.env[name] ?? fallback;

export const flags = {
  scorerV2Default: env("SCORER_V2_DEFAULT", "true") === "true",
};

export function isEnabled(name: keyof typeof flags): boolean {
  return !!flags[name];
}
