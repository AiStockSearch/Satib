import type { ListingWizardDraft } from '@/features/listing-wizard';
import { formatPriceDisplay } from '@/utils/formatPrice';

export type PreviewCardBuildInput = {
  draft: ListingWizardDraft;
  fallback: {
    defaultTitle: string;
    defaultPriceText: string;
    defaultImageUri: string;
    defaultSellerName: string;
    profileSellerName?: string;
    defaultSellerAvatarUri?: string;
  };
  format: {
    currencyCode: string;
    freeLabel: string;
    exchangeLabel: string;
    negotiableLabel: string;
  };
};

export type PreviewCardViewModel = {
  title: string;
  priceText: string;
  imageUri: string;
  sellerName: string;
  sellerAvatarUri?: string;
};

function parseCompactPriceAmount(raw: string): number | null {
  const normalized = String(raw ?? '').trim().replace(/[\s\u00a0\u202f]/g, '');
  if (!normalized) return null;
  const n = Number(normalized.replace(/,/g, '.'));
  return Number.isFinite(n) ? n : null;
}

function buildPriceText(
  draft: ListingWizardDraft,
  format: PreviewCardBuildInput['format'],
): string {
  if (draft.options.negotiable) return format.negotiableLabel;
  if (draft.options.exchangePossible) return format.exchangeLabel;
  const amount = parseCompactPriceAmount(draft.priceAmount);
  if (amount == null) return format.freeLabel;
  return formatPriceDisplay({ priceText: String(amount), currencyCode: format.currencyCode });
}

function pickDraftImageUri(draft: ListingWizardDraft): string | null {
  for (const photoId of draft.photoIds) {
    const candidate = draft.mediaById[photoId];
    const localUri = String(candidate?.localUri ?? '').trim();
    if (localUri.length > 0) return localUri;
  }
  return null;
}

function resolveSellerName(input: PreviewCardBuildInput): string {
  const draftName = String(input.draft.contacts.name ?? '').trim();
  if (draftName.length > 0) return draftName;

  const profileName = String(input.fallback.profileSellerName ?? '').trim();
  if (profileName.length > 0) return profileName;

  return input.fallback.defaultSellerName;
}

export class PreviewCardViewModelBuilder {
  static build(input: PreviewCardBuildInput): PreviewCardViewModel {
    const title = String(input.draft.title ?? '').trim() || input.fallback.defaultTitle;
    const priceText = buildPriceText(input.draft, input.format) || input.fallback.defaultPriceText;
    const imageUri = pickDraftImageUri(input.draft) || input.fallback.defaultImageUri;
    const sellerName = resolveSellerName(input);

    return {
      title,
      priceText,
      imageUri,
      sellerName,
      sellerAvatarUri: input.fallback.defaultSellerAvatarUri,
    };
  }
}
