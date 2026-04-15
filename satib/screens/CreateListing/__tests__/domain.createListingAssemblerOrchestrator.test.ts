import { initialListingWizardDraft } from '@/features/listing-wizard';
import { createListingAssemblerOrchestrator } from '@/screens/CreateListing/domain/publish';

type AssembleCreateInput = Parameters<
  ReturnType<typeof createListingAssemblerOrchestrator>['assembleCreate']
>[0];

const defaultSettings = {
  market: 'uz',
  locale: 'ru',
  versionById: 24,
  versionTree: '24',
} as any;

const defaultResolvedLocation = { country_code: 'UZ', region_code: 'tashkent' } as any;

const createAssembleCreateInput = (
  draftOverrides: Partial<AssembleCreateInput['draft']> = {},
  overrides: Partial<Pick<AssembleCreateInput, 'settings' | 'resolvedLocation'>> = {},
): AssembleCreateInput => ({
  draft: { ...initialListingWizardDraft, ...draftOverrides },
  settings: overrides.settings ?? defaultSettings,
  resolvedLocation: overrides.resolvedLocation ?? defaultResolvedLocation,
});

describe('CreateListingAssemblerOrchestrator', () => {
  it('returns invalid result with fix_category when category is missing', () => {
    const orchestrator = createListingAssemblerOrchestrator();

    const result = orchestrator.assembleCreate(
      createAssembleCreateInput({
        categoryId: null,
        subcategoryId: null,
      }),
    );

    expect(result.isValid).toBe(false);
    expect(result.status).toBe('invalid');
    expect(result.nextAction).toBe('fix_category');
  });

  it('returns success payload with selected currency and leaf category', () => {
    const orchestrator = createListingAssemblerOrchestrator();

    const result = orchestrator.assembleCreate(
      createAssembleCreateInput({
        ...initialListingWizardDraft,
        categoryId: 'parent',
        subcategoryId: 'leaf',
        priceAmount: '100',
        priceCurrency: 'USD',
        options: { ...initialListingWizardDraft.options, negotiable: false, exchangePossible: false },
        location: { latitude: 1, longitude: 2, addressLabel: 'addr', cityName: 'Ташкент' },
      }),
    );

    expect(result.isValid).toBe(true);
    expect(result.status).toBe('success');
    expect(result.nextAction).toBe('submit');
    expect(result.payload?.priceCurrency).toBe('USD');
    expect(result.payload?.categoryId).toBe('leaf');
  });
});
