/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { HOME_FEATURED_MARKETING_PLACEHOLDER_ID } from '@/screens/Home/constants/homeFeaturedMarketingPlaceholder';
import {
  DEFAULT_HOME_BLOCK_VISIBILITY_FLAGS,
  isHomeBlockVisible,
  type HomeBlockVisibilityFlags,
} from '@/screens/Home/domain/homeBlockVisibility';
import { getVisibleHomeBlockKinds } from '@/screens/Home/homeBlocksConfig';

import { createHomeBlocksRenderers } from '../HomeBlocksRenderers';

describe('createHomeBlocksRenderers', () => {
  it('returns all expected kinds', () => {
    const vm: any = {
      categories: [],
      accordionTitle: 'A',
      accordionItems: [],
      featuredItems: [],
      recommendationsTitle: 'R',
      recommendationsItems: [],
    };
    const status: any = {
      categories: { isLoading: false, isError: false, isEmpty: true },
      accordion: { isLoading: false, isError: false, isEmpty: true },
      featured: { isLoading: false, isError: false, isEmpty: true },
      recommendations: { isLoading: false, isError: false, isEmpty: true },
    };

    const renderers = createHomeBlocksRenderers({
      vm,
      status,
      onPressCategory: () => undefined,
      onPressItem: () => undefined,
      featuredMarketingPlaceholder: {
        id: HOME_FEATURED_MARKETING_PLACEHOLDER_ID,
        listRowKey: 'home-featured-marketing-placeholder',
        title: 'Промо',
        subtitle: '',
        priceText: '',
        badge: 'Для бизнеса',
      },
    });

    expect(Object.keys(renderers).sort()).toEqual(
      ['accordion', 'featured', 'recommendations', 'subcategories', 'reels', 'promoSlot'].sort()
    );

    // Smoke render a couple blocks to ensure no crash.
    render(
      <LinguiProvider>
        <>
          {renderers.subcategories()}
          {renderers.recommendations()}
        </>
      </LinguiProvider>
    );
  });

  it('hides accordion, featured, reels and promoSlot when flags are false', () => {
    const flags: HomeBlockVisibilityFlags = {
      accordionEnabled: false,
      featuredEnabled: false,
      reelsEnabled: false,
      promoSlotEnabled: false,
    };

    expect(isHomeBlockVisible('accordion', flags)).toBe(false);
    expect(isHomeBlockVisible('featured', flags)).toBe(false);
    expect(isHomeBlockVisible('reels', flags)).toBe(false);
    expect(isHomeBlockVisible('promoSlot', flags)).toBe(false);
    expect(getVisibleHomeBlockKinds(flags)).toEqual(['subcategories', 'recommendations']);
  });

  it('shows all blocks when all feature flags are true', () => {
    const flags: HomeBlockVisibilityFlags = {
      accordionEnabled: true,
      featuredEnabled: true,
      reelsEnabled: true,
      promoSlotEnabled: true,
    };

    expect(isHomeBlockVisible('accordion', flags)).toBe(true);
    expect(isHomeBlockVisible('featured', flags)).toBe(true);
    expect(isHomeBlockVisible('reels', flags)).toBe(true);
    expect(isHomeBlockVisible('promoSlot', flags)).toBe(true);
    expect(getVisibleHomeBlockKinds(flags)).toEqual([
      'subcategories',
      'accordion',
      'featured',
      'recommendations',
      'reels',
      'promoSlot',
    ]);
  });

  it('home block visibility bridge returns only always-visible kinds by default', () => {
    expect(isHomeBlockVisible('subcategories', DEFAULT_HOME_BLOCK_VISIBILITY_FLAGS)).toBe(true);
    expect(isHomeBlockVisible('recommendations', DEFAULT_HOME_BLOCK_VISIBILITY_FLAGS)).toBe(true);
    expect(isHomeBlockVisible('accordion', DEFAULT_HOME_BLOCK_VISIBILITY_FLAGS)).toBe(false);
    expect(isHomeBlockVisible('featured', DEFAULT_HOME_BLOCK_VISIBILITY_FLAGS)).toBe(false);
    expect(getVisibleHomeBlockKinds()).toEqual(['subcategories', 'recommendations']);
  });
});

