type StateCities = { [state: string]: string[] };

export const STATE_TO_CITIES: StateCities = {
  Maharashtra: ["Mumbai", "Pune", "Nagpur"],
  Karnataka: ["Bengaluru", "Mysuru", "Mangaluru"],
  Delhi: ["New Delhi"],
  Telangana: ["Hyderabad", "Warangal"],
};

export function getCitiesByState(state?: string): string[] {
  if (!state) return [];
  return STATE_TO_CITIES[state] ?? [];
}

export function isValidCity(state?: string, city?: string): boolean {
  if (!state || !city) return false;
  const cities = getCitiesByState(state);
  return cities.includes(city);
}
