/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Cosmos: Home-организмы, маркетинг, обёртки, типографика, переключатели.
 */
import React from 'react';
import { Alert } from 'react-native';
import { render } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

jest.mock('react-native-reanimated', () => {
  const { View } = require('react-native');
  const createAnimatedComponent = (c: unknown) => c;
  const enteringChain = { duration: () => ({}) };
  const Easing = {
    out: (fn: (t: number) => number) => fn,
    cubic: (t: number) => t,
    quad: (t: number) => t,
  };
  return {
    __esModule: true,
    default: {
      View,
      createAnimatedComponent,
    },
    createAnimatedComponent,
    Easing,
    useSharedValue: (initial: number) => ({ value: initial }),
    withTiming: (v: number) => v,
    interpolateColor: (_v: number, _r: number[], colors: string[]) => colors[0],
    useAnimatedStyle: (fn: () => object) => fn(),
    FadeInDown: enteringChain,
    FadeOutUp: enteringChain,
  };
});

jest.mock('react-native-reanimated-carousel', () => {
  const React = require('react');
  const { View } = require('react-native');
  function MockCarousel({ data, renderItem }: { data: Array<{ id: string }>; renderItem: (o: any) => React.ReactNode }) {
    return (
      <View testID='reanimated-carousel-mock'>
        {data.map((item, index) => (
          <View key={item.id}>{renderItem({ item, index })}</View>
        ))}
      </View>
    );
  }
  return { __esModule: true, default: MockCarousel };
});

const mockNavigate = jest.fn();
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ navigate: mockNavigate }),
}));

jest.mock('@/components/ExternalLink', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ComponentPressableSocialIcon: ({ testID }: { testID?: string }) => <View testID={testID} />,
  };
});

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 12, left: 0 }),
  };
});

import homeAccordionFixtures from '@/components/Organisms/HomeAccordionBlock/HomeAccordionBlock.fixture';
import homeOfferCardFixtures from '@/components/Molecules/HomeOfferCard/__fixtures__/HomeOfferCard.fixture';
import homeSectionHeaderFixtures from '@/components/Molecules/HomeSectionHeader/HomeSectionHeader.fixture';
import marketingContactsBlockFixtures from '@/components/Organisms/Marketing/MarketingContactsBlock/MarketingContactsBlock.fixture';
import marketingContactsButtonFixtures from '@/components/Molecules/MarketingContactsButton/MarketingContactsButton.fixture';
import marketingContactsRowFixtures from '@/components/Molecules/MarketingContactsRow/MarketingContactsRow.fixture';
import smoothToggleFixtures from '@/components/Molecules/SmoothToggleSwitch/SmoothToggleSwitch.fixture';
import profileSummaryFixtures from '@/components/Molecules/ProfileSummary/ProfileSummary.fixture';
import typographyFixtures from '@/components/Typography/Typography.fixture';
import legalFooterFixtures from '@/components/Organisms/LegalFooter/LegalFooter.fixture';
import settingsCheckboxFixtures from '@/components/Molecules/SettingsFormCheckboxRow/SettingsFormCheckboxRow.fixture';
import illustratedEmptyFixtures from '@/components/Organisms/IllustratedEmptyState/IllustratedEmptyState.fixture';
import appBottomTabsFixtures from '@/components/AppBottomTabs/AppBottomTabs.fixture';
import appHeaderFixtures from '@/wrapper/AppHeader/AppHeader.fixture';
import scrollPaginatedFixtures from '@/wrapper/ScrollPaginatedFlatList/ScrollPaginatedFlatList.fixture';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

const safeAreaInitialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

function withAppProviders(ui: React.ReactElement) {
  return (
    <AppRestyleProvider forcedScheme='light'>
      <LinguiProvider>
        <SafeAreaProvider initialMetrics={safeAreaInitialMetrics}>{ui}</SafeAreaProvider>
      </LinguiProvider>
    </AppRestyleProvider>
  );
}

type FixtureFn = React.ComponentType;

describe('Cosmos · сценарий «Home: аккордеон, карточки офферов, секции»', () => {
  it('HomeAccordionBlock Default: блок и карусель популярных карточек', () => {
    const Default = homeAccordionFixtures.Default as FixtureFn;
    const { getByTestId } = render(withAppProviders(<Default />));
    expect(getByTestId('home-accordion-block')).toBeTruthy();
    expect(getByTestId('home-accordion-parallax-carousel')).toBeTruthy();
    expect(getByTestId('reanimated-carousel-mock')).toBeTruthy();
  });

  it('HomeAccordionBlock WithTitle: заголовок секции и карусель', () => {
    const WithTitle = homeAccordionFixtures.WithTitle as FixtureFn;
    const { getByTestId, getByText } = render(withAppProviders(<WithTitle />));
    expect(getByTestId('home-accordion-block')).toBeTruthy();
    expect(getByTestId('home-section-header')).toBeTruthy();
    expect(getByText('Подборка')).toBeTruthy();
  });

  it('HomeAccordionBlock WithChildren: слот под каруселью', () => {
    const WithChildren = homeAccordionFixtures.WithChildren as FixtureFn;
    const { getByTestId } = render(withAppProviders(<WithChildren />));
    expect(getByTestId('home-accordion-footer-slot')).toBeTruthy();
  });

  it('HomeOfferCard Grid и GridWithBadge (grid не рисует badge — проверяем id и заголовок)', () => {
    const Grid = homeOfferCardFixtures.Grid as FixtureFn;
    const GridWithBadge = homeOfferCardFixtures.GridWithBadge as FixtureFn;
    expect(() => render(<Grid />)).not.toThrow();
    const { getByTestId, getByText } = render(<GridWithBadge />);
    expect(getByTestId('home-offer-card-offer-badge')).toBeTruthy();
    expect(getByText('Длинное название предложения в две строки максимум')).toBeTruthy();
  });

  it('HomeOfferCard Featured и промо-вариант', () => {
    const Featured = homeOfferCardFixtures.Featured as FixtureFn;
    const FeaturedPromoRu = homeOfferCardFixtures.FeaturedPromoRu as FixtureFn;
    expect(() => render(<Featured />)).not.toThrow();
    const { getByText } = render(<FeaturedPromoRu />);
    expect(getByText('Подать заявку')).toBeTruthy();
  });

  it('HomeSectionHeader: фикстура не пустая', () => {
    const keys = Object.keys(homeSectionHeaderFixtures);
    expect(keys.length).toBeGreaterThan(0);
    const First = homeSectionHeaderFixtures[keys[0] as keyof typeof homeSectionHeaderFixtures] as FixtureFn;
    expect(() => render(<First />)).not.toThrow();
  });
});

describe('Cosmos · сценарий «маркетинг, контакты, подсказки, пустые состояния»', () => {
  it('MarketingContactsBlock Default: заголовок и строки', () => {
    const Default = marketingContactsBlockFixtures.Default as FixtureFn;
    const { getByText } = render(<Default />);
    expect(getByText('Контакты')).toBeTruthy();
    expect(getByText('Телефон')).toBeTruthy();
  });

  it('MarketingContactsButton: CTA виден (вариант Telegram)', () => {
    const Telegram = marketingContactsButtonFixtures.Telegram as FixtureFn;
    const { getByText } = render(<Telegram />);
    expect(getByText('Написать в Telegram')).toBeTruthy();
  });

  it('MarketingContactsRow: телефон и длинное значение', () => {
    const Phone = marketingContactsRowFixtures.Phone as FixtureFn;
    const LongValue = marketingContactsRowFixtures.LongValue as FixtureFn;
    const { getByText } = render(<Phone />);
    expect(getByText('Телефон')).toBeTruthy();
    expect(getByText('+998-71-120-55-00')).toBeTruthy();
    const { getByText: getLong } = render(<LongValue />);
    expect(getLong('Реквизиты')).toBeTruthy();
  });

  it('SettingsFormCheckboxRow: первая фикстура рендерится', () => {
    const keys = Object.keys(settingsCheckboxFixtures);
    expect(keys.length).toBeGreaterThan(0);
    const Comp = settingsCheckboxFixtures[keys[0] as keyof typeof settingsCheckboxFixtures] as FixtureFn;
    expect(() => render(withAppProviders(<Comp />))).not.toThrow();
  });

  it('IllustratedEmptyState Default по testID', () => {
    const Default = illustratedEmptyFixtures.Default as FixtureFn;
    const { getByTestId } = render(<Default />);
    expect(getByTestId('illustrated-empty-default')).toBeTruthy();
  });

  it('LegalFooter: юридический текст с моками навигации и ExternalLink', () => {
    const Default = legalFooterFixtures.Default as FixtureFn;
    const { getByText } = render(withAppProviders(<Default />));
    expect(getByText('Satib — онлайн-платформа объявлений.')).toBeTruthy();
  });
});

describe('Cosmos · сценарий «переключатели, профиль, таббар, хедер, скролл-лист»', () => {
  it('SmoothToggle Off / On / Disabled', () => {
    const Off = smoothToggleFixtures.Off as FixtureFn;
    const On = smoothToggleFixtures.On as FixtureFn;
    const Disabled = smoothToggleFixtures.Disabled as FixtureFn;
    expect(() => render(<Off />)).not.toThrow();
    expect(() => render(<On />)).not.toThrow();
    expect(() => render(<Disabled />)).not.toThrow();
  });

  it('ProfileSummary: первая фикстура рендерится', () => {
    const keys = Object.keys(profileSummaryFixtures);
    expect(keys.length).toBeGreaterThan(0);
    const Comp = profileSummaryFixtures[keys[0] as keyof typeof profileSummaryFixtures] as FixtureFn;
    expect(() => render(<Comp />)).not.toThrow();
  });

  it('Typography fixture: варианты текста', () => {
    const keys = Object.keys(typographyFixtures);
    expect(keys.length).toBeGreaterThan(0);
    const Comp = typographyFixtures[keys[0] as keyof typeof typographyFixtures] as FixtureFn;
    expect(() => render(<Comp />)).not.toThrow();
  });

  it('AppBottomTabs HomeActive с Lingui + SafeArea (как в Cosmos)', () => {
    const HomeActive = appBottomTabsFixtures.HomeActive as FixtureFn;
    expect(() => render(withAppProviders(<HomeActive />))).not.toThrow();
  });

  it('AppHeader Title: заголовок с Lingui + safe area', () => {
    const Title = appHeaderFixtures.Title as FixtureFn;
    const { getByText } = render(withAppProviders(<Title />));
    expect(getByText('Избранное')).toBeTruthy();
  });

  it('ScrollPaginatedFlatList Default: список с testID', () => {
    const Default = scrollPaginatedFixtures.Default as FixtureFn;
    const { getByTestId, getByText } = render(withAppProviders(<Default />));
    expect(getByTestId('cosmos-scroll-paginated-default')).toBeTruthy();
    expect(getByText('Элемент 1')).toBeTruthy();
  });
});
