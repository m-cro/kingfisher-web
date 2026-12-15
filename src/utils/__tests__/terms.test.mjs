import test from 'node:test';
import assert from 'node:assert/strict';
import { sortTermsDesc, sortOfferingsAsc, buildSearchPath } from '../terms.js';

test('sortTermsDesc sorts chronologically newest first (Fall after Summer)', () => {
  const sorted = sortTermsDesc([
    { year: 2026, season: 'Spring', yearTerm: '2026-sp' },
    { year: 2026, season: 'Fall', yearTerm: '2026-fa' },
    { year: 2026, season: 'Summer', yearTerm: '2026-su' },
    { year: 2025, season: 'Winter', yearTerm: '2025-wi' },
  ]);
  assert.deepEqual(sorted.map(t => t.yearTerm), ['2026-fa', '2026-su', '2026-sp', '2025-wi']);
});

test('sortOfferingsAsc sorts oldest first and handles missing yearTerm safely', () => {
  const sorted = sortOfferingsAsc([
    { yearTerm: '2026-fa' },
    { yearTerm: '2025-wi' },
    { yearTerm: '2026-sp' },
    { yearTerm: '2026-su' },
    {},
  ]);
  assert.deepEqual(sorted.map(o => o.yearTerm), [undefined, '2025-wi', '2026-sp', '2026-su', '2026-fa']);
});

test('buildSearchPath encodes query and subject safely without localStorage', () => {
  assert.equal(buildSearchPath({ q: 'CS 225', subject: 'C&S' }), '/search?q=CS+225&subject=C%26S');
  assert.equal(buildSearchPath(), '/search');
});
