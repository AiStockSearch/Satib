import React from 'react';
import { View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';
import { listingActionToolbarStyles } from './ListingActionToolbar.styles';

const sortSvg = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.16663 6.66654L6.07737 4.7558C6.40281 4.43036 6.93044 4.43036 7.25588 4.7558L9.16663 6.66654M6.66662 4.99987L6.66663 14.9999M11.6666 14.1665L13.5774 16.0773C13.9028 16.4027 14.4304 16.4027 14.7559 16.0773L16.6666 14.1665M14.1666 15.8332V5.83321" stroke="#111111" stroke-width="1.25" stroke-linecap="round"/>
</svg>
`;

const filterSvg = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.5 5.83594L9.16663 5.83594" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="1.66667" cy="1.66667" r="1.66667" transform="matrix(-1 0 0 1 5.83337 4.16797)" stroke="currentColor" stroke-width="1.25"/>
<path d="M2.50004 14.168L10.8334 14.168" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="15.8333" cy="14.1667" r="1.66667" stroke="currentColor" stroke-width="1.25"/>
</svg>
`;

export type ListingActionToolbarProps = {
  sortLabel: string;
  filtersLabel: string;
  onPressSort: () => void;
  onPressFilters: () => void;
  sortActive?: boolean;
  filtersBadgeVisible?: boolean;
  filtersBadgeCount?: number;
  showOnMapLabel?: string;
  onPressShowOnMap?: () => void;
  testIDs?: {
    sortButton?: string;
    filtersButton?: string;
    sortActiveIndicator?: string;
    filtersBadge?: string;
    showOnMapButton?: string;
  };
};

export function ListingActionToolbar({
  sortLabel,
  filtersLabel,
  onPressSort,
  onPressFilters,
  sortActive = false,
  filtersBadgeVisible = false,
  filtersBadgeCount,
  showOnMapLabel,
  onPressShowOnMap,
  testIDs,
}: ListingActionToolbarProps) {
  const hasShowOnMapAction = Boolean(showOnMapLabel && onPressShowOnMap);

  return (
    <View style={listingActionToolbarStyles.container}>
      {hasShowOnMapAction ? (
        <View style={listingActionToolbarStyles.showOnMapWrap}>
          <CtaButton
            label={showOnMapLabel ?? ''}
            size='s'
            variant='successSolid'
            onPress={onPressShowOnMap ?? (() => { })}
            testID={testIDs?.showOnMapButton}
          />
        </View>
      ) : null}
      <View style={listingActionToolbarStyles.actionsRow}>
        <View style={listingActionToolbarStyles.buttonWrap}>
          <CtaButton
            label={sortLabel}
            size='m'
            leftSlot={<SvgXml xml={sortSvg} width={vs(16)} height={vs(16)} />}
            variant='tertiarySolid'
            flex
            onPress={onPressSort}
            testID={testIDs?.sortButton}
          />
          {sortActive ? (
            <View
              style={listingActionToolbarStyles.sortActiveDot}
              testID={testIDs?.sortActiveIndicator}
              accessible={false}
            />
          ) : null}
        </View>
        <View style={listingActionToolbarStyles.buttonWrap}>
          <CtaButton
            label={filtersLabel}
            size='m'
            leftSlot={<SvgXml xml={filterSvg} width={vs(16)} height={vs(16)} color='white' />}
            variant='neutralSolid'
            flex
            onPress={onPressFilters}
            testID={testIDs?.filtersButton}
          />
          {filtersBadgeVisible ? (
            <View style={listingActionToolbarStyles.filtersActiveDot} testID={testIDs?.filtersBadge}>
              {typeof filtersBadgeCount === 'number' && filtersBadgeCount > 0 ? (
                <Typography
                  weight='bold'
                  style={{
                    lineHeight: vs(12),
                    fontSize: s(12),
                    color: 'white',
                  }}
                >
                  {filtersBadgeCount}
                </Typography>
              ) : null}
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}
