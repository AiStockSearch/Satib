/* eslint-disable lingui/no-unlocalized-strings */
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';

import { MARKETING_MAP_DEMO_MOSCOW_CENTER } from '@/components/Organisms/Marketing/MarketingMapBlock/marketingMapPreview.constants';
import { useMarketingMapYandexInit } from '@/hooks/useMarketingMapYandexInit';
import type { AppStackParamList } from '@/navigation/types';

import { OurCompanyView } from './OurCompany.screen';
import type { OurCompanyViewModel } from './OurCompany.types';

type Props = NativeStackScreenProps<AppStackParamList, 'OurCompany'>;

export function OurCompanyScreen({ navigation }: Props) {
  const useYandexMap = useMarketingMapYandexInit();

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  const vm = useMemo<OurCompanyViewModel>(() => {
    return {
      requisitesTitle: 'Реквизиты ООО "Satib"',
      requisitesRows: [
        { label: 'Полное наименование', value: 'Общество с ограниченной ответственностью "Satib"' },
        {
          label: 'Юридический адрес',
          value: '105082, г. Ташкент, Спартаковская площадь, д. 16/15, стр. 6',
        },
        {
          label: 'Адрес офиса',
          value: '115035, г. Ташкент, Овчинниковская набережная, д. 18/1, стр. 2',
        },
        { label: 'ОГРН', value: '1167746803180' },
        { label: 'ИНН', value: '9701048328' },
        { label: 'КПП', value: '770101001' },
        { label: 'Код по ОКПО', value: '04266683' },
        {
          label: 'ОКВЭД',
          value:
            '63.11, 46.43, 46.51, 46.52, 47.41, 47.42, 47.61, 61.10, 61.20, 61.30, 61.90, 62.01, 62.02, 62.03, 62.09, 63.11, 70.22, 71.20, 71.20.8, 73.17, 73.20, 74.20',
        },
        { label: 'ОКСФ', value: '16' },
        { label: 'ОКПО', value: '12300' },
        { label: 'Расчетный счет', value: '40702810738000125809 ПАО СБЕРБАНК г. Москва' },
        { label: 'Корреспондентский счет', value: '30101810400000000225' },
        { label: 'БИК', value: '044525225' },
        { label: 'Генеральный директор', value: 'Малышев Сергей Константинович' },
        { label: 'Главный бухгалтер', value: 'Базротер Татьяна Васильевна' },
      ],
      mapCaption: 'Москва • Россия',
      useYandexMap,
      mapLatitude: MARKETING_MAP_DEMO_MOSCOW_CENTER.latitude,
      mapLongitude: MARKETING_MAP_DEMO_MOSCOW_CENTER.longitude,
    };
  }, [useYandexMap]);

  return <OurCompanyView vm={vm} onPressBack={onPressBack} />;
}
