import locations from './indiaLocations.json';

/** All states & union territories of India, sorted by name. */
export const indianStates = locations.states;

const citiesByIso = locations.citiesByStateIso;

const isoByStateName = new Map(indianStates.map((s) => [s.name, s.isoCode]));

export function getCitiesForStateName(stateName) {
  if (!stateName) return [];
  const iso = isoByStateName.get(stateName);
  if (!iso) return [];
  return citiesByIso[iso] ?? [];
}