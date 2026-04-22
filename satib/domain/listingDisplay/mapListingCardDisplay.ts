import { buildListingAddressDisplay } from './buildListingAddressDisplay';
import { buildListingPriceDisplay } from './buildListingPriceDisplay';
import { buildListingPromotionTone } from './buildListingPromotionTone';
import type { ListingPriceDisplay } from './types';
import { validateListingDisplayItem } from './validateListingDisplayItem';

type ListingCardAddressInput = {
  addressRaw?: string | null;
  address?: string | null;
  locationLine?: string | null;
  city?: string | null;
  region?: string | null;
};

type ListingCardPriceInput = {
  mode: ListingPriceDisplay['kind'];
  amount?: number;
  currency?: string;
  paidStatusCodes?: string[];
};

type ListingCardPromotionInput = {
  promotedNow: boolean;
  paidStatusCodes?: string[];
};

type MapListingCardDisplayInput = {
  id: string;
  titleText: string;
  images?: string[];
  addressInput: ListingCardAddressInput;
  priceInput: ListingCardPriceInput;
  promotionInput: ListingCardPromotionInput;
  fallbackTitle: string;
};

export function mapListingCardDisplay(input: MapListingCardDisplayInput) {
  const address = buildListingAddressDisplay(input.addressInput);
  const price = buildListingPriceDisplay({
    ...input.priceInput,
    paidStatusCodes: input.priceInput.paidStatusCodes ?? [],
  });
  const promotion = buildListingPromotionTone(input.promotionInput);
  const validated = validateListingDisplayItem({
    id: input.id,
    titleText: input.titleText,
    images: input.images,
    addressText: address.text,
  });

  const fallbackTitle = input.fallbackTitle.trim();
  const titleText =
    validated.value.titleText === 'Без названия' && fallbackTitle
      ? fallbackTitle
      : validated.value.titleText;

  return {
    titleText,
    images: validated.value.images,
    addressText: validated.value.addressText,
    price,
    promotion,
  };
}
