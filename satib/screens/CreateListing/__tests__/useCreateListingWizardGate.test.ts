/* eslint-disable lingui/no-unlocalized-strings */
import { initialListingWizardDraft, type ListingWizardDraft } from '@/features/listing-wizard';

import { useCreateListingWizardGate } from '../hooks/useCreateListingWizardGate';

describe('useCreateListingWizardGate', () => {
  it('blocks preview on step0 when draft invalid', () => {
    const gate = useCreateListingWizardGate({
      stepIndex: 0,
      draft: initialListingWizardDraft,
      categoryTreeRoot: null,
      step2Gate: { status: 'ready', schema: [] },
      minPhotos: 3,
      step0TolerateSingleSegmentNonLeaf: false,
    });

    expect(gate.previewDecision.allowed).toBe(false);
    if (!gate.previewDecision.allowed) {
      expect(gate.previewDecision.blockedStep).toBe(0);
      expect(gate.previewDecision.reason).toBe('step0_invalid');
    }
  });

  it('blocks preview on step1 when step0 valid but address invalid', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: '0123456789012345',
      categoryId: 'leaf',
      categoryPath: [{ id: 'leaf', title: 'Leaf' }],
      subcategoryId: null,
    };

    const gate = useCreateListingWizardGate({
      stepIndex: 0,
      draft,
      categoryTreeRoot: { id: 'root', title: 'Root', children: [{ id: 'leaf', title: 'Leaf', children: [] }] },
      step2Gate: { status: 'ready', schema: [] },
      minPhotos: 3,
      step0TolerateSingleSegmentNonLeaf: false,
    });

    expect(gate.previewDecision.allowed).toBe(false);
    if (!gate.previewDecision.allowed) {
      expect(gate.previewDecision.blockedStep).toBe(1);
      expect(gate.previewDecision.reason).toBe('step1_invalid');
    }
  });

  it('does not block preview by step3 when photos are optional', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: 'ab',
      categoryId: 'leaf',
      categoryPath: [{ id: 'leaf', title: 'Leaf' }],
      subcategoryId: null,
      location: { latitude: 41.31, longitude: 69.24, addressLabel: 'Tashkent' },
      description: 'valid',
      contacts: {
        ...initialListingWizardDraft.contacts,
        name: 'User',
        phone: { countryId: 'uz', nationalDigits: '901234567' },
      },
    };

    const gate = useCreateListingWizardGate({
      stepIndex: 3,
      draft,
      categoryTreeRoot: { id: 'root', title: 'Root', children: [{ id: 'leaf', title: 'Leaf', children: [] }] },
      step2Gate: { status: 'ready', schema: [] },
      minPhotos: 0,
      step0TolerateSingleSegmentNonLeaf: false,
    });

    expect(gate.nextDecision.allowed).toBe(true);
    expect(gate.previewDecision.allowed).toBe(true);
  });
});

