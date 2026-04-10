/// <reference types="jest" />

import { activeDotSlot, segmentIndicesForSlot, slotFullyPreviewSeen } from '@/components/Modal/PushNotificationPromptModal';

describe('pushQueuePagerDots', () => {
  describe('activeDotSlot', () => {
    it('maps 15 items to three coarse slots', () => {
      expect(activeDotSlot(0, 15)).toBe(0);
      expect(activeDotSlot(7, 15)).toBe(1);
      expect(activeDotSlot(14, 15)).toBe(2);
    });

    it('handles 2 items: ends map to slot 0 and 2', () => {
      expect(activeDotSlot(0, 2)).toBe(0);
      expect(activeDotSlot(1, 2)).toBe(2);
    });
  });

  describe('segmentIndicesForSlot', () => {
    it('splits 15 indices into three non-empty segments', () => {
      const s0 = segmentIndicesForSlot(0, 15);
      const s1 = segmentIndicesForSlot(1, 15);
      const s2 = segmentIndicesForSlot(2, 15);
      expect(s0.length + s1.length + s2.length).toBe(15);
      expect(s0[0]).toBe(0);
      expect(s2[s2.length - 1]).toBe(14);
    });

    it('middle slot empty for total 2', () => {
      expect(segmentIndicesForSlot(1, 2)).toEqual([]);
    });
  });

  describe('slotFullyPreviewSeen', () => {
    it('returns true only when every index in segment is seen', () => {
      const ids = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o'];
      const seen: Record<string, true> = {};
      for (let i = 0; i < 5; i += 1) seen[ids[i]!] = true;
      expect(slotFullyPreviewSeen(0, 15, ids, seen)).toBe(true);
      expect(slotFullyPreviewSeen(1, 15, ids, seen)).toBe(false);
    });
  });
});

