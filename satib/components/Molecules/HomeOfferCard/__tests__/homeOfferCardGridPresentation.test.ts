import { deriveHomeOfferCardGridPromotionVm } from '../homeOfferCardGridPresentation';

describe('deriveHomeOfferCardGridPromotionVm', () => {
  const colors = {
    promotionIconHighlight: 'H',
    homeOfferGridImageBorder: 'B',
    promotionWashPrice: 'P',
    promotionWashUrgent: 'U',
    promotionWashTop: 'T',
    homeOfferGridSurface: 'S',
    promotionIconUrgent: 'uText',
    promotionIconTop: 'tText',
    listingDetailsTextPrimary: 'text',
  } as any;

  it('does not invent badge text when missing', () => {
    const urgent = deriveHomeOfferCardGridPromotionVm({ badge: undefined, promotionCodes: ['URGENT'] }, colors);
    expect(urgent.showBadge).toBe(false);
    expect(urgent.badgeText).toBe('');

    const top = deriveHomeOfferCardGridPromotionVm({ badge: undefined, promotionCodes: ['TOP'] }, colors);
    expect(top.showBadge).toBe(false);
    expect(top.badgeText).toBe('');
  });

  it('prefers explicit badge over fallbacks', () => {
    const vm = deriveHomeOfferCardGridPromotionVm({ badge: 'Акция', promotionCodes: ['URGENT', 'TOP'] }, colors);
    expect(vm.badgeText).toBe('Акция');
  });

  it('dedupes and trims promotionCodes', () => {
    const vm = deriveHomeOfferCardGridPromotionVm(
      { badge: undefined, promotionCodes: [' URGENT ', 'URGENT', '', 'PRICE_HIGHLIGHT'] },
      colors,
    );
    expect(vm.promotionCodes).toEqual(['URGENT', 'PRICE_HIGHLIGHT']);
  });

  it('uses highlight border color when AD_HIGHLIGHT active', () => {
    const vm = deriveHomeOfferCardGridPromotionVm({ badge: undefined, promotionCodes: ['AD_HIGHLIGHT'] }, colors);
    expect(vm.frameBorderColor).toBe('#4CB1F3');
  });

  it('treats PINNED like TOP for top styling', () => {
    const vm = deriveHomeOfferCardGridPromotionVm({ badge: 'Топ', promotionCodes: ['pinned'] }, colors);
    expect(vm.isTop).toBe(true);
    expect(vm.badgeBgColor).toBe('#F7F7F7');
  });

  it('sets iconKind lightning when URGENT is active', () => {
    const vm = deriveHomeOfferCardGridPromotionVm({ badge: 'Срочно', promotionCodes: ['URGENT'] }, colors);
    expect(vm.iconKind).toBe('lightning');
  });

  it('sets iconKind crown when TOP is active without URGENT', () => {
    const vm = deriveHomeOfferCardGridPromotionVm({ badge: 'Топ', promotionCodes: ['TOP'] }, colors);
    expect(vm.iconKind).toBe('crown');
  });

  it('URGENT wins iconKind over TOP', () => {
    const vm = deriveHomeOfferCardGridPromotionVm({ badge: 'Срочно', promotionCodes: ['TOP', 'URGENT'] }, colors);
    expect(vm.iconKind).toBe('lightning');
  });

  it('sets iconKind none when badge text exists but no urgent/top codes', () => {
    const vm = deriveHomeOfferCardGridPromotionVm({ badge: 'Акция', promotionCodes: [] }, colors);
    expect(vm.showBadge).toBe(true);
    expect(vm.iconKind).toBe('none');
  });

  it('hides TOP badge when TOP promotion is active', () => {
    const vm = deriveHomeOfferCardGridPromotionVm({ badge: 'Топ', promotionCodes: ['TOP'] }, colors);
    expect(vm.showBadge).toBe(false);
  });
});

