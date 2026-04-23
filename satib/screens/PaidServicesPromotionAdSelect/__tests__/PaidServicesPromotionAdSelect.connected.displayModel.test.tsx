/* eslint-disable lingui/no-unlocalized-strings */
import { createInitialPaidServicesFlowState } from '@/screens/PaidServices/flow/paidServicesFlowInitialState';

import {
  buildNextSelectedAdIdsOnItemToggle,
  buildPaidServicesPromotionAdSelectVm,
} from '../domain';

describe('PaidServicesPromotionAdSelect VM display model', () => {
  const promotedBadgeText = 'Рекламируется';

  it('builds display fields for page items from listing display factories', () => {
    const state = createInitialPaidServicesFlowState();
    const vm = buildPaidServicesPromotionAdSelectVm(state, [
      {
        id: 'ad-1',
        status: 'advertised',
        title: '  ',
        priceKind: 'fixed',
        priceAmount: 250000,
        priceCurrency: 'UZS',
        locationText: 'Ташкент, Юнусабад',
        photoUrls: ['https://example.com/a1.jpg', 'https://example.com/a2.jpg'],
        paidStatusCodes: ['urgent'],
      },
    ], promotedBadgeText);

    expect(vm.pageItems).toHaveLength(1);
    expect(vm.pageItems[0]).toEqual(
      expect.objectContaining({
        id: 'ad-1',
        title: 'Без названия',
      })
    );
    expect(vm.pageItems[0].display.images).toEqual([
      'https://example.com/a1.jpg',
      'https://example.com/a2.jpg',
    ]);
    expect(vm.pageItems[0].display.price.text).toBe('250 000 сум');
    expect(vm.pageItems[0].display.address.text).toBe('Ташкент, Юнусабад');
    expect(vm.pageItems[0].display.promotionTone.toneKey).toBe('active');
  });

  it('uses normalized price mode without legacy priceText fallback', () => {
    const state = createInitialPaidServicesFlowState();
    const vm = buildPaidServicesPromotionAdSelectVm(state, [
      {
        id: 'ad-free',
        status: 'advertised',
        title: 'Free ad',
        priceKind: 'free',
        locationText: 'Ташкент',
      },
    ], promotedBadgeText);

    expect(vm.pageItems[0].display.price.kind).toBe('free');
    expect(vm.pageItems[0].display.price.text).toBe('Бесплатно');
  });

  it('applies fallback title/address/images safely', () => {
    const state = createInitialPaidServicesFlowState();
    const vm = buildPaidServicesPromotionAdSelectVm(state, [
      {
        id: 'ad-fallback',
        status: 'moderation',
        title: ' ',
        locationText: ' ',
      },
    ], promotedBadgeText);

    expect(vm.pageItems[0].title).toBe('Без названия');
    expect(vm.pageItems[0].display.address.text).toBe('Адрес не указан');
    expect(vm.pageItems[0].display.images).toEqual([]);
  });

  it('marks active as selectable in VM', () => {
    const state = createInitialPaidServicesFlowState();
    const vm = buildPaidServicesPromotionAdSelectVm(state, [
      {
        id: 'ad-active',
        status: 'active',
        title: 'Active',
      },
    ], promotedBadgeText);

    expect(vm.pageItems[0].selectable).toBe(true);
    expect(vm.pageItems[0].checked).toBe(false);
  });

  it('marks moderation as non-selectable in VM', () => {
    const state = createInitialPaidServicesFlowState();
    const vm = buildPaidServicesPromotionAdSelectVm(state, [
      {
        id: 'ad-mod',
        status: 'moderation',
        title: 'Mod',
      },
    ], promotedBadgeText);

    expect(vm.pageItems[0].selectable).toBe(false);
  });

  it('single-mode item toggle keeps only tapped id', () => {
    const state = createInitialPaidServicesFlowState();
    const vm = buildPaidServicesPromotionAdSelectVm(
      {
        ...state,
        promotionAdSelection: {
          ...state.promotionAdSelection,
          selectedAdIds: ['ad-1'],
          selectedMode: 'single',
        },
      },
      [
        { id: 'ad-1', status: 'moderation', title: 'One' },
        { id: 'ad-2', status: 'active', title: 'Two' },
      ],
      promotedBadgeText
    );

    const next = buildNextSelectedAdIdsOnItemToggle({
      pageItems: vm.pageItems,
      selectedAdIds: vm.selectedAdIds,
      selectedMode: 'single',
      adId: 'ad-2',
    });

    expect(next).toEqual(['ad-2']);
  });
});
