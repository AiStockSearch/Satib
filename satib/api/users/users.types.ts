/**
 * Types for users-service. OpenAPI still has empty UpdateUserDto / balance 200 schema;
 * balance fields verified flexibly via mapBalanceDtoToWalletDisplay.
 */

export type UserMeLang = 'uz' | 'ru' | 'en';

export type UserAvatarDto = {
  url: string;
  position: number;
};

/** Subset of UserMeFullResponseDto — arrays optional for tolerant parsing. */
export type UserMeFullResponseDto = {
  id: string;
  email?: string | null;
  phone: string;
  name?: string | null;
  surname?: string | null;
  patronymic?: string | null;
  role: string;
  country?: string | null;
  street?: string | null;
  city?: string | null;
  state?: string | null;
  zip?: string | null;
  lang: UserMeLang;
  type?: string;
  totalReviews?: number;
  averageRating?: string | null;
  ratingSum?: number;
  avatars?: UserAvatarDto[];
  NotificationSettings?: NotificationSettingsDto | null;
  Requisites?: UserRequisitesDto | null;
};

export type NotificationSettingsDto = {
  email: boolean;
  sms: boolean;
  inApp: boolean;
};

export type UserRequisitesDto = {
  id: string;
  userId: string;
  companyName: string;
  legalAddress: string;
  postalCode: string;
  region: string;
  ogrn: string;
  vatPayer: boolean;
  inn: string;
  contactPerson: string;
  phone: string;
  email: string;
  createdAt: string;
  updatedAt: string;
};

export type UserRequisitesResponseDto = UserRequisitesDto;

export type UpsertUserRequisitesDto = {
  companyName: string;
  legalAddress: string;
  postalCode: string;
  region: string;
  ogrn: string;
  vatPayer: boolean;
  inn: string;
  contactPerson: string;
  phone: string;
  email: string;
};

/** Draft until UpdateUserDto is published in Swagger. */
export type UpdateUserPayload = Partial<{
  name: string;
  surname: string;
  patronymic: string | null;
  email: string | null;
  phone: string | null;
  country: string | null;
  street: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  lang: UserMeLang;
  /**
   * Аватары пользователя. На бекенде это поле уже присутствует в GET /users/me (`avatars`),
   * но UpdateUserDto в Swagger пока не опубликован — поэтому держим как draft-расширение.
   */
  avatars: UserAvatarDto[];
}>;

export type UserMeBalanceSelect = 'all' | 'bonuses' | 'balance' | 'transactions';

export type UserMeBalanceQueryParams = {
  select?: UserMeBalanceSelect;
  cursor?: string;
  limit?: number;
  direction?: 'next' | 'prev';
  types?: string[];
  order?: 'asc' | 'desc';
};

/**
 * Balance response: OpenAPI `GET /users/me/balance` 200 schema still TBD.
 * Live shape / handoff: `memory-bank/backend-handoff-users-service-openapi-gaps-2026-04-04.md` (2026-04-04).
 * Extend aliases in `mapBalanceDtoToWalletDisplay` when backend fields diverge.
 */
export type UserMeBalanceResponseDto = {
  balance?: string | number;
  walletBalance?: string | number;
  bonus?: string | number;
  bonusBalance?: string | number;
  bonuses?: string | number;
  transactions?: unknown[];
  nextCursor?: string | null;
};

export type RequisitesFormVm = {
  companyName: string;
  legalAddress: string;
  index: string;
  region: string;
  egghul: string;
  vatPayerChecked: boolean;
  inn: string;
  contactPerson: string;
  phone: string;
  email: string;
};
