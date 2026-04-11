/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Расширенные сценарии Cosmos: объявления, списки, действия листинга.
 */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

import advertisementCardFixtures from '@/components/Molecules/AdvertisementCard/AdvertisementCard.fixture';
import advertisementCountsFixtures from '@/components/Molecules/AdvertisementCountsRow/AdvertisementCountsRow.fixture';
import advertisementListingCountsFixtures from '@/components/Molecules/AdvertisementListingCountsRow/AdvertisementListingCountsRow.fixture';
import advertisementHeaderFixtures from '@/components/Molecules/AdvertisementHeader/AdvertisementHeader.fixture';
import advertisementFilterRowFixtures from '@/components/Molecules/AdvertisementFilterRow/AdvertisementFilterRow.fixture';
import advertisementListFixtures from '@/components/Organisms/AdvertisementList/AdvertisementList.fixture';
import imageCornerBadgeFixtures from '@/components/Molecules/ImageCornerBadge/ImageCornerBadge.fixture';
import symbolStatInlineFixtures from '@/components/Molecules/SymbolStatInline/SymbolStatInline.fixture';
import listingActiveFixtures from '@/components/Molecules/ListingActiveActionsRow/ListingActiveActionsRow.fixture';
import listingModerationFixtures from '@/components/Molecules/ListingModerationActionsRow/ListingModerationActionsRow.fixture';
import symbolCornerFixtures from '@/components/Molecules/SymbolCornerMenuButton/SymbolCornerMenuButton.fixture';
import roundedThumbnailFixtures from '@/components/Molecules/RoundedThumbnail/RoundedThumbnail.fixture';
import {
  AdvertisementCard,
  ADVERTISEMENT_CARD_COPY_RU,
} from '@/components/Molecules/AdvertisementCard';
import { ListingActiveActionsRow } from '@/components/Molecules/ListingActiveActionsRow/ListingActiveActionsRow';
import { ListingModerationActionsRow } from '@/components/Molecules/ListingModerationActionsRow/ListingModerationActionsRow';

type FixtureFn = React.ComponentType;

describe('Cosmos · сценарий «карточка объявления и агрегированные счётчики»', () => {
  it('Active: карточка с id и кнопкой «ещё»', () => {
    const Active = advertisementCardFixtures.Active as FixtureFn;
    const { getByTestId } = render(<Active />);
    expect(getByTestId('advertisement-card-ad-1')).toBeTruthy();
    expect(getByTestId('advertisement-more-ad-1')).toBeTruthy();
  });

  it('Moderation: другой id и статус модерации', () => {
    const Moderation = advertisementCardFixtures.Moderation as FixtureFn;
    const { getByTestId } = render(<Moderation />);
    expect(getByTestId('advertisement-card-ad-2')).toBeTruthy();
    expect(getByTestId('advertisement-delete-ad-2')).toBeTruthy();
  });

  it('AdvertisementCountsRow Default: ненулевые метрики отображаются', () => {
    const Default = advertisementCountsFixtures.Default as FixtureFn;
    const { getByText } = render(<Default />);
    expect(getByText('12')).toBeTruthy();
    expect(getByText('5')).toBeTruthy();
  });

  it('AdvertisementCountsRow ZeroCounts: нули не скрывают строку', () => {
    const ZeroCounts = advertisementCountsFixtures.ZeroCounts as FixtureFn;
    expect(() => render(<ZeroCounts />)).not.toThrow();
    const { getAllByText } = render(<ZeroCounts />);
    expect(getAllByText('0').length).toBeGreaterThanOrEqual(1);
  });

  it('AdvertisementListingCountsRow: четыре inline-стата', () => {
    const Default = advertisementListingCountsFixtures.Default as FixtureFn;
    const { getByText } = render(<Default />);
    expect(getByText('120')).toBeTruthy();
    expect(getByText('34')).toBeTruthy();
  });

  it('тап по more на карточке вызывает onPressMore', () => {
    const onPressMore = jest.fn();
    const item = {
      id: 'x1',
      title: 'T',
      priceText: '1',
      locationText: 'L',
      activeText: 'A',
      counts: { views: 1, likes: 1, messages: 1, comments: 1, saves: 1 },
      status: 'active' as const,
    };
    const { getByTestId } = render(
      <AdvertisementCard
        copy={ADVERTISEMENT_CARD_COPY_RU}
        item={item}
        onPressAdvertise={() => undefined}
        onPressEdit={() => undefined}
        onPressDelete={() => undefined}
        onPressMore={onPressMore}
      />,
    );
    fireEvent.press(getByTestId('advertisement-more-x1'));
    expect(onPressMore).toHaveBeenCalledWith('x1');
  });
});

describe('Cosmos · сценарий «шапка листинга, фильтр-ряд, список карточек»', () => {
  it('AdvertisementHeader: счётчик корзины 3', () => {
    const Default = advertisementHeaderFixtures.Default as FixtureFn;
    const { getByText } = render(<Default />);
    expect(getByText('3')).toBeTruthy();
    expect(getByText('Объявления')).toBeTruthy();
  });

  it('AdvertisementHeader EmptyCart: ноль корзины', () => {
    const EmptyCart = advertisementHeaderFixtures.EmptyCart as FixtureFn;
    const { getByText } = render(<EmptyCart />);
    expect(getByText('0')).toBeTruthy();
  });

  it('AdvertisementFilterRow: подпись фильтра и поиск', () => {
    const Default = advertisementFilterRowFixtures.Default as FixtureFn;
    const { getByText } = render(<Default />);
    expect(getByText('Все объявления')).toBeTruthy();
  });

  it('AdvertisementList TwoItems: список с testID', () => {
    const TwoItems = advertisementListFixtures.TwoItems as FixtureFn;
    const { getByTestId } = render(
      <LinguiProvider>
        <TwoItems />
      </LinguiProvider>
    );
    expect(getByTestId('advertisement-list')).toBeTruthy();
    expect(getByTestId('advertisement-card-ad-list-1')).toBeTruthy();
    expect(getByTestId('advertisement-card-ad-list-2')).toBeTruthy();
  });

  it('ImageCornerBadge: метка NEW', () => {
    const NewGreen = imageCornerBadgeFixtures.NewGreen as FixtureFn;
    const { getByText } = render(<NewGreen />);
    expect(getByText('NEW')).toBeTruthy();
  });

  it('SymbolStatInline: числовое значение рядом с иконкой', () => {
    const Default = symbolStatInlineFixtures.Default as FixtureFn;
    const { getByText } = render(<Default />);
    expect(getByText('42')).toBeTruthy();
  });
});

describe('Cosmos · сценарий «действия активного/модерируемого листинга и миниатюра»', () => {
  it('ListingActiveActionsRow: кнопка рекламы и меню', () => {
    const Default = listingActiveFixtures.Default as FixtureFn;
    const { getByTestId } = render(<Default />);
    expect(getByTestId('cosmos-listing-advertise')).toBeTruthy();
    expect(getByTestId('cosmos-listing-more')).toBeTruthy();
  });

  it('ListingModerationActionsRow: редактирование и удаление', () => {
    const Default = listingModerationFixtures.Default as FixtureFn;
    const { getByTestId } = render(<Default />);
    expect(getByTestId('cosmos-listing-edit')).toBeTruthy();
    expect(getByTestId('cosmos-listing-delete')).toBeTruthy();
  });

  it('SymbolCornerMenuButton: hit area с testID', () => {
    const Default = symbolCornerFixtures.Default as FixtureFn;
    const { getByTestId } = render(<Default />);
    expect(getByTestId('cosmos-symbol-corner-menu')).toBeTruthy();
  });

  it('RoundedThumbnail: карточный размер 88', () => {
    const Card88 = roundedThumbnailFixtures.Card88 as FixtureFn;
    const { getByTestId } = render(<Card88 />);
    expect(getByTestId('cosmos-rounded-thumbnail')).toBeTruthy();
  });

  it('ListingActive: press на рекламу вызывает callback', () => {
    const onPressAdvertise = jest.fn();
    const { getByTestId } = render(
      <ListingActiveActionsRow
        advertiseLabel='Рекламировать'
        advertiseTestID='adv-btn'
        moreTestID='more-btn'
        onPressAdvertise={onPressAdvertise}
        onPressMore={() => undefined}
      />,
    );
    fireEvent.press(getByTestId('adv-btn'));
    expect(onPressAdvertise).toHaveBeenCalled();
  });

  it('ListingModeration: press удаления вызывает callback', () => {
    const onPressDelete = jest.fn();
    const { getByTestId } = render(
      <ListingModerationActionsRow
        editLabel='Edit'
        editTestID='e'
        deleteTestID='d'
        onPressEdit={() => undefined}
        onPressDelete={onPressDelete}
      />,
    );
    fireEvent.press(getByTestId('d'));
    expect(onPressDelete).toHaveBeenCalled();
  });
});
