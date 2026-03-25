import type { ImageSourcePropType } from 'react-native';

import type { HomeSectionItem, HomeViewModel } from '../Home.types';

type Translate = (message: string) => string;

type HomeMockAssets = {
  realEstate: ImageSourcePropType;
  transport: ImageSourcePropType;
  building: ImageSourcePropType;
  recommendation: ImageSourcePropType;
  /**
   * Картинки бегущей полосы «Популярные предложения» (порядок совпадает с `buildRepeatedAccordion`):
   * `realEstate1` → `transport2` → `building2` → `realEstate2` → `transport1`.
   */
  accordionStrip?: readonly [
    ImageSourcePropType,
    ImageSourcePropType,
    ImageSourcePropType,
    ImageSourcePropType,
    ImageSourcePropType,
  ];
};

function buildRepeatedAccordion(items: HomeSectionItem[]): HomeSectionItem[] {
  return Array.from({ length: 18 }, (_, idx) => {
    const item = items[idx % items.length];
    return { ...item, id: `${item.id}-acc-${idx}` };
  });
}

export class HomeSectionListMockBuilder {
  constructor(
    private readonly t: Translate,
    private readonly assets: HomeMockAssets
  ) {}

  build(): HomeViewModel {
    const realEstate1: HomeSectionItem = {
      id: 'real-estate-1',
      title: this.t('Квартира в новостройке'),
      subtitle: this.t('92 м² • 5 этаж • Ташкент'),
      priceText: '',
      badge: this.t('Популярное'),
      image: this.assets.realEstate,
    };
    const realEstate2: HomeSectionItem = {
      id: 'real-estate-2',
      title: this.t('Дом с участком'),
      subtitle: this.t('6 соток • 3 комнаты • Чирчик'),
      priceText: '',
      image: this.assets.realEstate,
    };
    const realEstate3: HomeSectionItem = {
      id: 'real-estate-3',
      title: this.t('Коммерческое помещение'),
      subtitle: this.t('120 м² • Центр • Отличная локация'),
      priceText: '',
      badge: this.t('Скидка'),
      image: this.assets.realEstate,
    };

    const transport1: HomeSectionItem = {
      id: 'transport-1',
      title: this.t('Автомобиль в отличном состоянии'),
      subtitle: this.t('2018 • 78 000 км • Торг'),
      priceText: '',
      image: this.assets.transport,
    };
    const transport2: HomeSectionItem = {
      id: 'transport-2',
      title: this.t('Мотоцикл для города'),
      subtitle: this.t('2020 • 9 500 км'),
      priceText: '',
      badge: this.t('Горячее'),
      image: this.assets.transport,
    };
    const transport3: HomeSectionItem = {
      id: 'transport-3',
      title: this.t('Грузовой автомобиль'),
      subtitle: this.t('2016 • 4.5 т • Проверено'),
      priceText: '',
      image: this.assets.transport,
    };

    const building1: HomeSectionItem = {
      id: 'building-1',
      title: this.t('Материалы для ремонта'),
      subtitle: this.t('Цены от производителя • Доставка'),
      priceText: '',
      image: this.assets.building,
    };
    const building2: HomeSectionItem = {
      id: 'building-2',
      title: this.t('Бригада строителей'),
      subtitle: this.t('Ремонт • Отделка • Гарантия'),
      priceText: '',
      badge: this.t('Рекомендовано'),
      image: this.assets.building,
    };
    const building3: HomeSectionItem = {
      id: 'building-3',
      title: this.t('Окна и двери'),
      subtitle: this.t('Под заказ • С замером'),
      priceText: '',
      image: this.assets.building,
    };

    const rec1: HomeSectionItem = {
      id: 'rec-1',
      title: this.t('Уютная квартира рядом с парком'),
      subtitle: this.t('88 м² • Виды • Спокойный район'),
      priceText: '',
      image: this.assets.recommendation,
    };
    const rec2: HomeSectionItem = {
      id: 'rec-2',
      title: this.t('Техника для дома'),
      subtitle: this.t('Новые поступления • Limited'),
      priceText: '',
      badge: this.t('Новое'),
      image: this.assets.recommendation,
    };
    const rec3: HomeSectionItem = {
      id: 'rec-3',
      title: this.t('Популярное предложение недели'),
      subtitle: this.t('Сравните цены и выберите лучшее'),
      priceText: '',
      image: this.assets.recommendation,
    };


    return {
      title: this.t('Главная'),
      subtitle: this.t('Подборки по категориям и рекомендации'),
      categories: [
        {
          id: 'cat-real-estate',
          label: this.t('Недвижимость'),
          image: this.assets.realEstate,
          tileBackgroundColor: '#EEFAE1',
          offer: realEstate1,
        },
        {
          id: 'cat-transport',
          label: this.t('Транспорт'),
          image: this.assets.transport,
          tileBackgroundColor: '#EFF4FF',
          offer: transport1,
        },
        {
          id: 'cat-building',
          label: this.t('Строительство'),
          image: this.assets.building,
          tileBackgroundColor: '#F4F4FE',
          offer: building1,
        },
        {
          id: 'cat-recommend',
          label: this.t('Рекомендации'),
          image: this.assets.recommendation,
          tileBackgroundColor: '#ECFAF2',
          offer: rec1,
        },
      ],
      accordionTitle: this.t('Популярные предложения'),
      accordionItems: buildRepeatedAccordion([
        {
          ...realEstate1,
          image: this.assets.accordionStrip?.[0] ?? realEstate1.image,
        },
        {
          ...transport2,
          image: this.assets.accordionStrip?.[1] ?? transport2.image,
        },
        {
          ...building2,
          image: this.assets.accordionStrip?.[2] ?? building2.image,
        },
        {
          ...realEstate2,
          image: this.assets.accordionStrip?.[3] ?? realEstate2.image,
        },
        {
          ...transport1,
          image: this.assets.accordionStrip?.[4] ?? transport1.image,
        },
      ]),
      featuredTitle: this.t('Для вас'),
      featuredItems: [realEstate3, transport3, building3, rec2],
      recommendationsTitle: this.t('Рекомендации для вас'),
      recommendationsItems: [rec1, rec2, rec3],
    };
  }
}
