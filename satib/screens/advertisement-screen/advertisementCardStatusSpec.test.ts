import {
  ADVERTISEMENT_CARD_SPEC_SAMPLES,
  ADVERTISEMENT_STATUS_BADGE_LABEL,
  buildAdvertisementFallbackCatalogItem,
} from './advertisementCardStatusSpec';

const STATUSES = ['active', 'advertised', 'moderation', 'inactive', 'withdrawn'] as const;

describe('advertisementCardStatusSpec', () => {
  describe('ADVERTISEMENT_STATUS_BADGE_LABEL', () => {
    it('defines a label entry for every card status', () => {
      for (const s of STATUSES) {
        expect(Object.prototype.hasOwnProperty.call(ADVERTISEMENT_STATUS_BADGE_LABEL, s)).toBe(true);
      }
    });

    it('uses null badge only for active listings', () => {
      expect(ADVERTISEMENT_STATUS_BADGE_LABEL.active).toBeNull();
      for (const s of STATUSES) {
        if (s === 'active') continue;
        const label = ADVERTISEMENT_STATUS_BADGE_LABEL[s];
        expect(typeof label).toBe('string');
        expect((label as string).length).toBeGreaterThan(0);
      }
    });
  });

  describe('ADVERTISEMENT_CARD_SPEC_SAMPLES', () => {
    it('keeps five canonical rows with distinct statuses', () => {
      expect(ADVERTISEMENT_CARD_SPEC_SAMPLES).toHaveLength(5);
      const statuses = ADVERTISEMENT_CARD_SPEC_SAMPLES.map((r) => r.status);
      expect(new Set(statuses).size).toBe(5);
    });
  });

  describe('buildAdvertisementFallbackCatalogItem', () => {
    it('cycles statuses by index modulo five', () => {
      expect(buildAdvertisementFallbackCatalogItem(0).status).toBe('active');
      expect(buildAdvertisementFallbackCatalogItem(4).status).toBe('withdrawn');
      expect(buildAdvertisementFallbackCatalogItem(5).status).toBe('active');
    });

    it('uses ad-N ids and preserves status-appropriate base fields', () => {
      const a = buildAdvertisementFallbackCatalogItem(0);
      expect(a.id).toBe('ad-1');
      expect(a.status).toBe('active');
      expect(a.statusText).toBe('Активно еще 13 дней');

      const w = buildAdvertisementFallbackCatalogItem(4);
      expect(w.id).toBe('ad-5');
      expect(w.status).toBe('withdrawn');
      expect(w.statusText).toBe('Скрыто администрацией');
    });

    it('sets createdAt and score from index', () => {
      const first = buildAdvertisementFallbackCatalogItem(0);
      const second = buildAdvertisementFallbackCatalogItem(1);
      expect(first.createdAt).toBeDefined();
      expect(second.createdAt).toBeDefined();
      expect(first.createdAt).not.toBe(second.createdAt);
      expect(first.score).toBe(0);
      expect(second.score).toBe(-1);
    });
  });
});
