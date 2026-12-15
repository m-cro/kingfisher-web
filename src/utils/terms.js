import { getStoredItem, setStoredItem } from './storage.js';

export const SEASON_ORDER = {
  winter: 4,
  fall: 3,
  summer: 2,
  spring: 1,
};

const YEAR_TERM_SEASON_ORDER = {
  sp: 1,
  su: 2,
  fa: 3,
  wi: 4,
};

export function sortTermsDesc(terms) {
  return [...(terms || [])].sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return (SEASON_ORDER[b.season?.toLowerCase()] || 0) - (SEASON_ORDER[a.season?.toLowerCase()] || 0);
  });
}

export function sortOfferingsAsc(offerings) {
  return [...(offerings || [])].sort((a, b) => {
    const [yearA, seasonA] = (a?.yearTerm || '').split('-');
    const [yearB, seasonB] = (b?.yearTerm || '').split('-');
    const numA = Number.parseInt(yearA, 10) || 0;
    const numB = Number.parseInt(yearB, 10) || 0;
    if (numA !== numB) return numA - numB;
    return (YEAR_TERM_SEASON_ORDER[seasonA] || 0) - (YEAR_TERM_SEASON_ORDER[seasonB] || 0);
  });
}

export function getSelectedTerm() {
  return getStoredItem('selectedTerm', null);
}

export function setSelectedTerm(term) {
  setStoredItem('selectedTerm', term);
}

export function buildSearchPath({ q, subject } = {}) {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (subject) params.set('subject', subject);
  const savedTerm = getSelectedTerm();
  if (savedTerm && savedTerm !== 'all') {
    params.set('term', savedTerm);
  }
  const qs = params.toString();
  return qs ? `/search?${qs}` : '/search';
}
