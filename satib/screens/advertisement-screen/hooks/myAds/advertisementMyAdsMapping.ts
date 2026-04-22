import type { GetMyAdsParams } from '@/api/ads/adsApi';
import type { AdListItemDto } from '@/api/ads/ads.types';
import { formatListingPriceCompactText } from '@/utils/formatPrice';
import { resolveListingPriceHintFromListDto } from '@/utils/listingPrice';

import type {
  AdvertisementItemModel,
  AdvertisementSortKey,
  AdvertisementStatus,
} from '@/types/advertisementScreen.types';

export const MY_ADS_PAGE_SIZE = 10;

export function mapSortToBackend(sortKey: AdvertisementSortKey): GetMyAdsParams['sort'] {
  switch (sortKey) {
    case 'default':
      return 'date_desc';
    case 'new':
      return 'date_desc';
    case 'old':
      return 'date_asc';
    case 'positive':
      return 'RANK_DESC';
    case 'negative':
      return 'RANK_ASC';
    case 'with-photo':
      return 'views_desc';
  }
}

export type MyAdsStatusFilterId =
  | 'all'
  | 'active'
  | 'draft'
  | 'moderation'
  | 'archive'
  | 'rejected'
  | 'blocked';

/** Синтетический id строки «Сбросить» в модалке статусов «Мои объявления». */
export const MY_ADS_STATUS_MODAL_RESET_FILTERS_ID = 'reset-my-ads-filters';

export function mapMyAdsStatusFilterToBackend(
  statusId: MyAdsStatusFilterId,
): GetMyAdsParams['status'] {
  switch (statusId) {
    case 'all':
      return undefined;
    case 'active':
      return 'ACTIVE';
    case 'draft':
      return 'DRAFT';
    case 'moderation':
      return 'PENDING_MODERATION';
    case 'archive':
      return 'ARCHIVED';
    case 'rejected':
      return 'REJECTED';
    case 'blocked':
      return 'BLOCKED';
    default:
      return undefined;
  }
}

function resolveMyAdsPriceHint(dto: AdListItemDto) {
  return resolveListingPriceHintFromListDto(dto, {
    labels: {
      free: 'Бесплатно',
      exchange: 'Обмен',
      negotiable: 'Договорная',
      missing: 'Цена не указана',
    },
    formatFixed: (amount, currency) => formatListingPriceCompactText(amount, currency),
  });
}

function readOptionalStringField(obj: unknown, field: string): string | null {
  if (!obj || typeof obj !== 'object') return null;
  const v = (obj as Record<string, unknown>)[field];
  if (typeof v !== 'string') return null;
  const s = v.trim();
  return s ? s : null;
}

function formatDayWord(days: number): string {
  const mod10 = days % 10;
  const mod100 = days % 100;
  if (mod10 === 1 && mod100 !== 11) return 'день';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'дня';
  return 'дней';
}

function resolveActiveStatusText(dto: AdListItemDto): string {
  const paidStatusArr = Array.isArray(dto.paidStatus) ? dto.paidStatus : [];
  const now = Date.now();
  const maxActiveUntilTs = paidStatusArr.reduce<number | null>((acc, item) => {
    const ts = Date.parse(String(item?.activeUntil ?? ''));
    if (Number.isNaN(ts)) return acc;
    return acc == null || ts > acc ? ts : acc;
  }, null);

  if (maxActiveUntilTs == null) return 'Активно';

  const daysLeft = Math.max(0, Math.ceil((maxActiveUntilTs - now) / (24 * 60 * 60 * 1000)));
  if (daysLeft <= 0) return 'Активно до конца дня';
  return `Активно еще ${daysLeft} ${formatDayWord(daysLeft)}`;
}

function hasActivePaidPromotion(dto: AdListItemDto): boolean {
  const paid = Array.isArray(dto.paidStatus) ? dto.paidStatus : [];
  const now = Date.now();
  return paid.some((p) => {
    const until = Date.parse(String(p?.activeUntil ?? ''));
    return !Number.isNaN(until) && until > now;
  });
}

function resolvePromotionEndsHint(dto: AdListItemDto): string | undefined {
  const paid = Array.isArray(dto.paidStatus) ? dto.paidStatus : [];
  const now = Date.now();
  let minDays: number | null = null;
  for (const p of paid) {
    const ts = Date.parse(String(p?.activeUntil ?? ''));
    if (Number.isNaN(ts) || ts <= now) continue;
    const days = Math.max(0, Math.ceil((ts - now) / (24 * 60 * 60 * 1000)));
    minDays = minDays == null || days < minDays ? days : minDays;
  }
  if (minDays == null) return undefined;
  return `До конца продвижения: ${minDays} ${formatDayWord(minDays)}`;
}

function mapBackendToUiStatus(dto: AdListItemDto): AdvertisementStatus {
  const backendStatus = String(dto.status ?? '');
  if (backendStatus === 'PENDING_MODERATION') return 'moderation';
  if (backendStatus === 'ARCHIVED') return 'withdrawn';
  if (backendStatus === 'ACTIVE') return hasActivePaidPromotion(dto) ? 'advertised' : 'active';
  if (backendStatus === 'BLOCKED' || backendStatus === 'REJECTED') return 'withdrawn';
  return 'inactive';
}

function buildUiStatusCopy(
  uiStatus: AdvertisementStatus,
  dto: AdListItemDto,
): { statusText: string; statusHint?: string } {
  switch (uiStatus) {
    case 'moderation':
      return {
        statusText: 'Проверяется модератором',
        statusHint: 'Обычно это занимает до 24 часов',
      };
    case 'withdrawn':
      return {
        statusText: 'Объявление в архиве',
        statusHint: 'Объявление было снято с публикации модератором',
      };
    case 'inactive':
      return {
        statusText: 'Публикация приостановлена',
        statusHint: 'Неактивно с 12 ноября 2024 года',
      };
    case 'advertised':
      return {
        statusText: resolveActiveStatusText(dto),
        statusHint: resolvePromotionEndsHint(dto),
      };
    case 'active':
    default:
      return { statusText: resolveActiveStatusText(dto) };
  }
}

export function mapBackendToUiItem(dto: AdListItemDto, _sortKey: AdvertisementSortKey): AdvertisementItemModel {
  const backendStatus = String(dto.status ?? '');
  const uiStatus = mapBackendToUiStatus(dto);
  const { statusText, statusHint } = buildUiStatusCopy(uiStatus, dto);
  const priceHint = resolveMyAdsPriceHint(dto);

  const photos = Array.isArray(dto.photos) ? dto.photos : [];
  const sortedPhotos = [...photos].sort((a, b) => Number(a?.position ?? 0) - Number(b?.position ?? 0));
  const photoUrls = sortedPhotos.map((p) => String(p?.url ?? '')).filter(Boolean);
  const previewUrl = typeof dto.previewUrl === 'string' ? dto.previewUrl : undefined;
  const thumbnailUrl = previewUrl || photoUrls[0];

  const createdAt = typeof dto.createdAt === 'string' ? dto.createdAt : undefined;
  const views = typeof dto.views === 'number' ? dto.views : 0;
  const paidStatusArr = Array.isArray(dto.paidStatus) ? dto.paidStatus : [];
  const paidStatusCodes = paidStatusArr
    .map((x) => (typeof x?.code === 'string' ? x.code.trim() : ''))
    .filter(Boolean);

  return {
    id: String(dto.id ?? ''),
    title: String(dto.title ?? ''),
    priceText: priceHint.text,
    priceKind: priceHint.kind === 'unknown' ? 'missing' : priceHint.kind,
    priceAmount: typeof dto.price === 'number' && Number.isFinite(dto.price) ? dto.price : undefined,
    priceCurrency: typeof dto.currency === 'string' ? dto.currency : undefined,
    locationText:
      String(readOptionalStringField(dto, 'addressRaw') ?? readOptionalStringField(dto, 'address') ?? '')
        .trim()
        .replace(/\s+/g, ' ') ||
      [readOptionalStringField(dto, 'city_name'), readOptionalStringField(dto, 'region_name')].filter(Boolean).join(', '),
    createdAt,
    score: views,
    hasPhoto: Boolean(thumbnailUrl),
    paidStatusCodes,
    photoUrls,
    thumbnailUrl,
    locationSnapshot: dto.locationSnapshot,
    status: uiStatus,
    backendStatus:
      backendStatus === 'DRAFT' ||
      backendStatus === 'PENDING_MODERATION' ||
      backendStatus === 'ACTIVE' ||
      backendStatus === 'ARCHIVED' ||
      backendStatus === 'REJECTED' ||
      backendStatus === 'BLOCKED'
        ? backendStatus
        : undefined,
    statusText,
    statusHint,
    counts: { views, likes: 0, calls: 0, messages: 0 },
  };
}
