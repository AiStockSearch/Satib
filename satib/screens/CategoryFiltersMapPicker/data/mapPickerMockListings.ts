import type { MapLatLngBounds } from '../utils/mapBoundsUtils';
import { isCoordinateInBounds } from '../utils/mapBoundsUtils';

/** Демо-точки около Ташкента для списка/маркеров до подключения API. */
export type MapPickerMockListing = {
  id: string;
  city: string;
  district: string;
  latitude: number;
  longitude: number;
  title: string;
  priceLabel: string;
  /** Символ или краткое обозначение валюты для отображения (₽, $, сум, …). */
  currencySymbol: string;
  address: string;
};

export const MAP_PICKER_MOCK_CITIES = ['Ташкент', 'Самарканд', 'Казань'] as const;

export const MAP_PICKER_MOCK_DISTRICTS: Readonly<Record<string, ReadonlyArray<string>>> = {
  Ташкент: ['Мирабадский', 'Алмазар', 'Чиланзар', 'Юнусабад', 'Яшнабад', 'Все районы'],
  Самарканд: ['Центр', 'Улугбек район', 'Все районы'],
  Казань: ['Вахитовский', 'Приволжский', 'Советский', 'Все районы'],
};

/** Условный прямоугольник «город в кадре» до полигонов с бэкенда / OSM. */
export const MAP_PICKER_CITY_VIEW_BOUNDS: Partial<Record<string, MapLatLngBounds>> = {
  Ташкент: {
    northEast: { latitude: 41.45, longitude: 69.46 },
    southWest: { latitude: 41.15, longitude: 69.08 },
  },
  Самарканд: {
    northEast: { latitude: 39.72, longitude: 67.06 },
    southWest: { latitude: 39.58, longitude: 66.88 },
  },
  Казань: {
    northEast: { latitude: 55.92, longitude: 49.35 },
    southWest: { latitude: 55.72, longitude: 48.88 },
  },
};

/** Совпадение мок-города по координатам (без геокодера): для сценария «геолокация → город». */
export function tryMatchMockCityByCoordinates(latitude: number, longitude: number): string | null {
  for (const [city, box] of Object.entries(MAP_PICKER_CITY_VIEW_BOUNDS)) {
    if (box && isCoordinateInBounds(latitude, longitude, box)) {
      return city;
    }
  }
  return null;
}

export const MAP_PICKER_MOCK_LISTINGS: ReadonlyArray<MapPickerMockListing> = [
  {
    id: 'm1',
    city: 'Ташкент',
    district: 'Алмазар',
    latitude: 41.315,
    longitude: 69.285,
    title: '2-к квартира, Алмазар',
    priceLabel: '3 600 000 сум/мес',
    currencySymbol: 'сум',
    address: 'ул. Афросиаб, 27',
  },
  {
    id: 'm2',
    city: 'Ташкент',
    district: 'Яшнабад',
    latitude: 41.308,
    longitude: 69.272,
    title: '3-к квартира, Яшнабад',
    priceLabel: '2 583 460 сум',
    currencySymbol: 'сум',
    address: 'пр. Бунёдкор, 12',
  },
  {
    id: 'm3',
    city: 'Ташкент',
    district: 'Мирабадский',
    latitude: 41.322,
    longitude: 69.255,
    title: 'Студия, Мирабад',
    priceLabel: 'от 2,5 млн сум',
    currencySymbol: 'сум',
    address: 'ул. Шахрисабз, 4',
  },
  {
    id: 'm4',
    city: 'Ташкент',
    district: 'Чиланзар',
    latitude: 41.3,
    longitude: 69.3,
    title: '2-к, Чиланзар',
    priceLabel: '45 000 USD',
    currencySymbol: '$',
    address: 'Чиланзар-8',
  },
  {
    id: 'm5',
    city: 'Ташкент',
    district: 'Мирабадский',
    latitude: 41.328,
    longitude: 69.29,
    title: 'Пентхаус',
    priceLabel: '8 200 000 сум',
    currencySymbol: 'сум',
    address: 'Центр',
  },
  {
    id: 'm6',
    city: 'Ташкент',
    district: 'Юнусабад',
    latitude: 41.285,
    longitude: 69.26,
    title: '1-к Юнусабад',
    priceLabel: '1,9 млн сум',
    currencySymbol: 'сум',
    address: 'Юнусабад-15',
  },
  {
    id: 'k1',
    city: 'Казань',
    district: 'Вахитовский',
    latitude: 55.796,
    longitude: 49.108,
    title: '2-к, Кремль',
    priceLabel: '45 000 ₽/мес',
    currencySymbol: '₽',
    address: 'ул. Кремлёвская, 15',
  },
  {
    id: 'k2',
    city: 'Казань',
    district: 'Приволжский',
    latitude: 55.82,
    longitude: 49.152,
    title: 'Студия, Дербищи',
    priceLabel: '18 000 ₽',
    currencySymbol: '₽',
    address: 'пр. Ямашева, 100',
  },
  {
    id: 'k3',
    city: 'Казань',
    district: 'Советский',
    latitude: 55.765,
    longitude: 49.22,
    title: '3-к, Горки',
    priceLabel: '6,2 млн ₽',
    currencySymbol: '₽',
    address: 'ул. Рихарда Зорге, 66',
  },
  {
    id: 'k4',
    city: 'Казань',
    district: 'Вахитовский',
    latitude: 55.788,
    longitude: 49.122,
    title: '1-к, центр',
    priceLabel: '32 000 ₽/мес',
    currencySymbol: '₽',
    address: 'ул. Баумана, 58',
  },
];

export function filterMockListingsByBounds(
  bounds: MapLatLngBounds | null,
  listings: ReadonlyArray<MapPickerMockListing>
): MapPickerMockListing[] {
  if (!bounds) {
    return [...listings];
  }
  return listings.filter((x) => isCoordinateInBounds(x.latitude, x.longitude, bounds));
}

export function filterMockListingsByQuery(
  query: string,
  listings: ReadonlyArray<MapPickerMockListing>
): MapPickerMockListing[] {
  const q = query.trim().toLowerCase();
  if (q.length === 0) {
    return [...listings];
  }
  return listings.filter(
    (x) =>
      x.title.toLowerCase().includes(q) ||
      x.address.toLowerCase().includes(q) ||
      x.priceLabel.toLowerCase().includes(q) ||
      x.currencySymbol.toLowerCase().includes(q) ||
      x.district.toLowerCase().includes(q) ||
      x.city.toLowerCase().includes(q)
  );
}

/** Фильтр по населённому пункту и району («Все районы» / пустой район — без отсечения по району). */
export function filterMockListingsByLocation(
  city: string | null | undefined,
  district: string | null | undefined,
  listings: ReadonlyArray<MapPickerMockListing>
): MapPickerMockListing[] {
  let next = [...listings];
  if (city && city.trim().length > 0) {
    const c = city.trim();
    next = next.filter((x) => x.city === c);
  }
  if (district && district.trim().length > 0) {
    const d = district.trim();
    if (d !== 'Все районы') {
      next = next.filter((x) => x.district === d);
    }
  }
  return next;
}
