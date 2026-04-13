import { buildListingPromotionPreviewVm } from '../buildListingPromotionPreviewVm';

describe('buildListingPromotionPreviewVm', () => {
  it('maps urgent + priceHighlight like PNG cards 1/3', () => {
    expect(
      buildListingPromotionPreviewVm({
        services: { urgent: true, priceHighlight: true, colorHighlight: false },
      }),
    ).toEqual({
      showUrgentBadge: true,
      pricePresentation: 'pill',
      cardFrame: 'default',
    });
  });

  it('maps colorHighlight without urgent like PNG cards 2/4', () => {
    expect(
      buildListingPromotionPreviewVm({
        services: { urgent: false, priceHighlight: false, colorHighlight: true },
      }),
    ).toEqual({
      showUrgentBadge: false,
      pricePresentation: 'plain',
      cardFrame: 'emphasized',
    });
  });

  it('maps colorHighlight + priceHighlight + urgent (all on)', () => {
    expect(
      buildListingPromotionPreviewVm({
        services: { urgent: true, priceHighlight: true, colorHighlight: true },
      }),
    ).toEqual({
      showUrgentBadge: true,
      pricePresentation: 'pill',
      cardFrame: 'emphasized',
    });
  });

  it('maps all off', () => {
    expect(
      buildListingPromotionPreviewVm({
        services: { urgent: false, priceHighlight: false, colorHighlight: false },
      }),
    ).toEqual({
      showUrgentBadge: false,
      pricePresentation: 'plain',
      cardFrame: 'default',
    });
  });
});
