/*
 * Product families shown in the admin panel. Built from the site's own data
 * (home.js "Find your Force" products + vehicles.js catalogue), so it stays in sync.
 */
import { products as homeProducts } from '../../data/home.js';
import { catalogue } from '../../data/vehicles.js';

const FAMILIES = [
  { id: 'traveller', name: 'Traveller N', home: 'Traveller N' },
  { id: 'urbania', name: 'Urbania DX', home: 'Urbania DX' },
  { id: 'monobus', name: 'Monobus', home: 'Monobus' },
  { id: 'trax', name: 'Trax', home: 'Trax' },
  { id: 'special-applications', name: 'Special Applications', home: 'Special Applications' },
  { id: 'gurkha', name: 'Gurkha', home: 'Gurkha' },
  { id: 'ev', name: 'EV', home: 'EV' },
];

export const productFamilies = FAMILIES.map((f) => {
  const home = homeProducts.find((p) => p.name === f.home) || {};
  const groups = (catalogue[f.id] || [])
    .map((g) => ({ title: g.title, models: (g.models || []).map((m) => ({ name: m.name, image: m.image })) }))
    .filter((g) => g.models.length);
  return {
    id: f.id,
    name: f.name,
    image: home.image || '',
    description: home.description || '',
    groups,
    modelCount: groups.reduce((n, g) => n + g.models.length, 0),
  };
});

export const OTHER_FAMILY = { id: 'other', name: 'Other / Not sure' };

export const familyName = (id) => productFamilies.find((f) => f.id === id)?.name ?? OTHER_FAMILY.name;

/** Work out the product family from a model name typed/selected in a form. */
export function productFamilyOf(model = '') {
  const m = String(model).toLowerCase();
  if (!m) return 'other';
  if (/\bev\b|e-traveller|citibus/.test(m)) return 'ev';
  if (/prison|troop|forensic|medical unit|cash van|first responder|jungle safari|police|special/.test(m)) return 'special-applications';
  if (m.includes('urbania')) return 'urbania';
  if (m.includes('monobus')) return 'monobus';
  if (m.includes('traveller')) return 'traveller';
  if (m.includes('trax') || m.includes('citiline') || m.includes('cruiser') || m.includes('gama') || m.includes('toofan')) return 'trax';
  if (m.includes('gurkha')) return 'gurkha';
  return 'other';
}
