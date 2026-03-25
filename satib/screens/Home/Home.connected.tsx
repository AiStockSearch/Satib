import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';

import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList } from '@/navigation/types';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';
import { useNotificationUnreadCountQuery, notificationUnreadCountQueryKey } from '@/api/notification';
import { useEventBusListener } from '@/core/react/AppCoreProvider';
import { useQueryClient } from '@tanstack/react-query';

import { HomeView } from './Home.screen';
import type { HomeCategory, HomeSectionItem, HomeViewModel } from './Home.types';

type Props = NativeStackScreenProps<AppStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { i18n } = useLingui();
  const qc = useQueryClient();
  const unreadQuery = useNotificationUnreadCountQuery();

  const vm = useMemo<HomeViewModel>(() => {
    const imgRealEstate = require('@/assets/images/values/image.png');
    const imgTransport = require('@/assets/images/values/image-1.png');
    const imgBuilding = require('@/assets/images/values/image-2.png');
    const imgRecommendation = require('@/assets/images/interface.png');

    const realEstate1: HomeSectionItem = {
      id: 'real-estate-1',
      title: i18n._(t`Квартира в новостройке`),
      subtitle: i18n._(t`92 м² • 5 этаж • Ташкент`),
      priceText: '',
      badge: i18n._(t`Популярное`),
      image: imgRealEstate,
    };
    const realEstate2: HomeSectionItem = {
      id: 'real-estate-2',
      title: i18n._(t`Дом с участком`),
      subtitle: i18n._(t`6 соток • 3 комнаты • Чирчик`),
      priceText: '',
      image: imgRealEstate,
    };
    const realEstate3: HomeSectionItem = {
      id: 'real-estate-3',
      title: i18n._(t`Коммерческое помещение`),
      subtitle: i18n._(t`120 м² • Центр • Отличная локация`),
      priceText: '',
      badge: i18n._(t`Скидка`),
      image: imgRealEstate,
    };

    const transport1: HomeSectionItem = {
      id: 'transport-1',
      title: i18n._(t`Автомобиль в отличном состоянии`),
      subtitle: i18n._(t`2018 • 78 000 км • Торг`),
      priceText: '',
      image: imgTransport,
    };
    const transport2: HomeSectionItem = {
      id: 'transport-2',
      title: i18n._(t`Мотоцикл для города`),
      subtitle: i18n._(t`2020 • 9 500 км`),
      priceText: '',
      badge: i18n._(t`Горячее`),
      image: imgTransport,
    };
    const transport3: HomeSectionItem = {
      id: 'transport-3',
      title: i18n._(t`Грузовой автомобиль`),
      subtitle: i18n._(t`2016 • 4.5 т • Проверено`),
      priceText: '',
      image: imgTransport,
    };

    const building1: HomeSectionItem = {
      id: 'building-1',
      title: i18n._(t`Материалы для ремонта`),
      subtitle: i18n._(t`Цены от производителя • Доставка`),
      priceText: '',
      image: imgBuilding,
    };
    const building2: HomeSectionItem = {
      id: 'building-2',
      title: i18n._(t`Бригада строителей`),
      subtitle: i18n._(t`Ремонт • Отделка • Гарантия`),
      priceText: '',
      badge: i18n._(t`Рекомендовано`),
      image: imgBuilding,
    };
    const building3: HomeSectionItem = {
      id: 'building-3',
      title: i18n._(t`Окна и двери`),
      subtitle: i18n._(t`Под заказ • С замером`),
      priceText: '',
      image: imgBuilding,
    };

    const rec1: HomeSectionItem = {
      id: 'rec-1',
      title: i18n._(t`Уютная квартира рядом с парком`),
      subtitle: i18n._(t`88 м² • Виды • Спокойный район`),
      priceText: '',
      image: imgRecommendation,
    };
    const rec2: HomeSectionItem = {
      id: 'rec-2',
      title: i18n._(t`Техника для дома`),
      subtitle: i18n._(t`Новые поступления • Limited`),
      priceText: '',
      badge: i18n._(t`Новое`),
      image: imgRecommendation,
    };
    const rec3: HomeSectionItem = {
      id: 'rec-3',
      title: i18n._(t`Популярное предложение недели`),
      subtitle: i18n._(t`Сравните цены и выберите лучшее`),
      priceText: '',
      image: imgRecommendation,
    };

    return {
      title: i18n._(t`Главная`),
      subtitle: i18n._(t`Подборки по категориям и рекомендации`),
      categories: [
        { id: 'cat-real-estate', label: i18n._(t`Недвижимость`), image: imgRealEstate, offer: realEstate1 },
        { id: 'cat-transport', label: i18n._(t`Транспорт`), image: imgTransport, offer: transport1 },
        { id: 'cat-building', label: i18n._(t`Строительство`), image: imgBuilding, offer: building1 },
        { id: 'cat-recommend', label: i18n._(t`Рекомендации`), image: imgRecommendation, offer: rec1 },
      ],
      accordionTitle: i18n._(t`Популярные предложения`),
      accordionItems: (() => {
        const base = [realEstate1, transport2, building2, realEstate2, transport1];
        return Array.from({ length: 18 }, (_, idx) => {
          const item = base[idx % base.length];
          return { ...item, id: `${item.id}-acc-${idx}` };
        });
      })(),
      featuredTitle: i18n._(t`Для вас`),
      featuredItems: [realEstate3, transport3, building3, rec2],
      recommendationsTitle: i18n._(t`Рекомендации для вас`),
      recommendationsItems: [rec1, rec2, rec3],
    };
  }, [i18n]);

  const onPressItem = useCallback(
    (item: HomeSectionItem) => {
      navigation.navigate('Details', {
        itemId: item.id,
        title: item.title,
      });
    },
    [navigation]
  );

  const onPressCategory = useCallback(
    (category: HomeCategory) => {
      if (category.id === 'cat-real-estate') {
        navigation.navigate(APP_ROUTER.RealEstateCategory);
        return;
      }
      navigation.navigate(APP_ROUTER.Details, {
        itemId: category.offer.id,
        title: category.offer.title,
      });
    },
    [navigation]
  );

  const onPressNotifications = useCallback(() => {
    navigation.navigate(APP_ROUTER.Notifications);
  }, [navigation]);

  useEventBusListener('notifications:invalidate', () => {
    void qc.invalidateQueries({ queryKey: notificationUnreadCountQueryKey() });
  });

  const appHeaderRightActions = useMemo(
    (): AppHeaderAction[] => [
      {
        key: 'notifications',
        testID: 'home-notifications-button',
        accessibilityLabel: i18n._(t`Уведомления`),
        icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
        onPress: onPressNotifications,
        badge: (unreadQuery.data?.count ?? 0) > 0 ? 'dot' : undefined,
      },
    ],
    [i18n, onPressNotifications, unreadQuery.data?.count]
  );

  return (
    <HomeView
      vm={vm}
      onPressItem={onPressItem}
      onPressCategory={onPressCategory}
      appHeaderRightActions={appHeaderRightActions}
    />
  );
}

