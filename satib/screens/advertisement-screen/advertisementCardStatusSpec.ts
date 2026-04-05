import type { AdvertisementItemModel, AdvertisementStatus } from '@/types/advertisementScreen.types';

/**
 * Спецификация карточек «Мои объявления» (витринные состояния).
 *
 * Соответствие макету «Статусы объявления»:
 *
 * 1. **active** — без бейджа на превью. Блок статуса: зелёные иконка часов + «Активно ещё N дней».
 *    Кнопки: «Рекламировать» (зелёная) + «⋯».
 *    Счётчики: просмотры, лайки, звонки, сообщения.
 *
 * 2. **advertised** — бейдж на превью: «Рекламируется» (зелёный фон). Статус: строка 1 как у active;
 *    строка 2: жёлтая молния + «До конца продвижения: N дней». Кнопки: «Продлить рекламу» + «⋯».
 *
 * 3. **moderation** — бейдж «На модерации» (нейтральный). Статус: «Проверяется модератором» + подсказка до 24 ч.
 *    Кнопки: «Редактировать» (обводка) + корзина. Счётчики часто нули.
 *
 * 4. **inactive** — бейдж «Неактивно». Статус: пауза + «Публикация приостановлена» + дата/подсказка.
 *    Кнопки: «Опубликовать повторно» (синяя) + корзина. В футере карточки без иконки звонка (3 метрики).
 *
 * 5. **withdrawn** — бейдж «Снят с показа». Статус: предупреждение + «Скрыто администрацией» + причина.
 *    Кнопки как у inactive. Счётчики полные (4 метрики), как у active.
 *
 * Фильтр в шапке: id `archive` в модалке → элементы со статусом `withdrawn`;
 * id `unpublished` → `inactive`. «Активные» → `active` и `advertised`.
 */

export const ADVERTISEMENT_STATUS_BADGE_LABEL: Record<AdvertisementStatus, string | null> = {
  active: null,
  advertised: 'Рекламируется',
  moderation: 'На модерации',
  inactive: 'Неактивно',
  withdrawn: 'Снят с показа',
};

/** Пять эталонных карточек для Cosmos / документации (данные совпадают с макетом). */
export const ADVERTISEMENT_CARD_SPEC_SAMPLES: AdvertisementItemModel[] = [
  {
    id: 'spec-active',
    title: 'HP Pavilion 15, 2021 года выпус...',
    priceText: '278 878 сум',
    locationText: 'Ташкент, Алмазарский р-н',
    status: 'active',
    statusText: 'Активно еще 13 дней',
    counts: { views: 72, likes: 12, calls: 10, messages: 10 },
  },
  {
    id: 'spec-advertised',
    title: 'HP Pavilion 15, 2021 года выпус...',
    priceText: '278 878 сум',
    locationText: 'Ташкент, Алмазарский р-н',
    status: 'advertised',
    statusText: 'Активно еще 13 дней',
    statusHint: 'До конца продвижения: 3 дня',
    counts: { views: 72, likes: 12, calls: 10, messages: 10 },
  },
  {
    id: 'spec-moderation',
    title: 'HP Pavilion 15, 2021 года выпус...',
    priceText: '278 878 сум',
    locationText: 'Ташкент, Алмазарский р-н',
    status: 'moderation',
    statusText: 'Проверяется модератором',
    statusHint: 'Обычно это занимает до 24 часов',
    counts: { views: 0, likes: 0, calls: 0, messages: 0 },
  },
  {
    id: 'spec-inactive',
    title: 'HP Pavilion 15, 2021 года выпус...',
    priceText: '278 878 сум',
    locationText: 'Ташкент, Алмазарский р-н',
    status: 'inactive',
    statusText: 'Публикация приостановлена',
    statusHint: 'Неактивно с 12 ноября 2024 года',
    counts: { views: 72, likes: 12, calls: 10, messages: 10 },
  },
  {
    id: 'spec-withdrawn',
    title: 'HP Pavilion 15, 2021 года выпус...',
    priceText: '278 878 сум',
    locationText: 'Ташкент, Алмазарский р-н',
    status: 'withdrawn',
    statusText: 'Скрыто администрацией',
    statusHint: 'Правила нарушены / Срок истек',
    counts: { views: 72, likes: 12, calls: 10, messages: 10 },
  },
];

export function buildAdvertisementFallbackCatalogItem(index: number): AdvertisementItemModel {
  const cycle: AdvertisementStatus[] = ['active', 'advertised', 'moderation', 'inactive', 'withdrawn'];
  const status = cycle[index % cycle.length]!;
  const base = ADVERTISEMENT_CARD_SPEC_SAMPLES.find((s) => s.status === status) ?? ADVERTISEMENT_CARD_SPEC_SAMPLES[0]!;
  return {
    ...base,
    id: `ad-${index + 1}`,
    title: `HP Pavilion 15, объявление ${index + 1}...`,
    createdAt: new Date(Date.UTC(2026, 2, 1, 12, 0, 0) + index * 3600_000).toISOString(),
    score: index % 2 === 0 ? index : -index,
    hasPhoto: index % 3 !== 0,
    counts: {
      ...base.counts,
      views: index,
      likes: index,
      calls: index,
      messages: index,
    },
  };
}
