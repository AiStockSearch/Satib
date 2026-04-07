import type { ListingWizardCtaDockLayout } from '@/components/Molecules/ListingWizardCtaDock';

export type ListingWizardStepCtaVm = {
  layout: ListingWizardCtaDockLayout;
  primaryLabel: string;
  secondaryLabel: string;
  showSecondary: boolean;
  primaryDisabled: boolean;
  previewLabel: string;
};

