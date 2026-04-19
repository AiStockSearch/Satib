import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import { withRuntimeSafeBlock } from '@/core/runtime';
import type { AppRestyleTheme } from '@/theme';
import { parseDescriptionSegments, truncateDescriptionSegments } from '@/utils/parseDescriptionSegments';
import { s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

import { useListingDetailsSharedStyles } from '../useListingDetailsSharedStyles';
import type { ListingDetailsSectionHeaderAction } from '../ListingDetailsSectionHeader';
import { ListingDetailsSectionHeader } from '../ListingDetailsSectionHeader';

function needsExpandToggle(description: string): boolean {
  const t = description.trim();
  if (!t) return false;
  const full = parseDescriptionSegments(description);
  const truncated = truncateDescriptionSegments(full, false);
  return JSON.stringify(truncated) !== JSON.stringify(full);
}

type Props = {
  sectionTitle: string;
  emptyDescription: string;
  expandLabel: string;
  collapseLabel: string;
  description: string;
  isDescriptionExpanded: boolean;
  onToggleDescription: () => void;
  onPressDescriptionImage: (uri: string) => void;
  descriptionImageOpenPreviewA11yLabel: string;
  headerAction?: ListingDetailsSectionHeaderAction;
};

const ListingDetailsDescriptionSectionBase = memo(function ListingDetailsDescriptionSection({
  sectionTitle,
  emptyDescription,
  expandLabel,
  collapseLabel,
  description,
  isDescriptionExpanded,
  onToggleDescription,
  onPressDescriptionImage,
  descriptionImageOpenPreviewA11yLabel,
  headerAction,
}: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const shared = useListingDetailsSharedStyles();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        descriptionTitle: { fontSize: s(16), lineHeight: vs(16), color: colorsConstants.mainColor.text },
        descriptionBody: { gap: vs(4) },
        description: {
          lineHeight: vs(16),
          fontSize: s(14),
          color: colorsConstants.mainColor.text,
          letterSpacing: -0.25,
        },
        emptyHint: {
          lineHeight: vs(18),
          fontSize: s(14),
          color: theme.colors.listingDetailsTextSecondary,
          fontStyle: 'italic',
        },
        descImageOuter: {
          marginTop: vs(8),
          borderRadius: s(10),
          overflow: 'hidden',
          height: vs(200),
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.listingDetailsBorderHairline,
        },
        descImageFill: {
          width: '100%',
          height: '100%',
        },
      }),
    [theme],
  );

  const trimmed = description.trim();
  const showToggle = needsExpandToggle(description);

  const displaySegments = useMemo(() => {
    if (!trimmed) return [];
    const full = parseDescriptionSegments(description);
    return truncateDescriptionSegments(full, isDescriptionExpanded);
  }, [description, isDescriptionExpanded, trimmed]);

  return (
    <View style={[shared.section, { gap: vs(6) }]}>
      <ListingDetailsSectionHeader title={sectionTitle} titleTextStyle={styles.descriptionTitle} action={headerAction} />
      {trimmed.length === 0 ? (
        <Typography weight='light' style={styles.emptyHint}>
          {emptyDescription}
        </Typography>
      ) : (
        <View style={styles.descriptionBody}>
          {displaySegments.map((seg, index) => {
            if (seg.type === 'image') {
              return (
                <Pressable
                  key={`desc-img-${seg.uri}-${index}`}
                  onPress={() => onPressDescriptionImage(seg.uri)}
                  accessibilityRole='button'
                  accessibilityLabel={descriptionImageOpenPreviewA11yLabel}
                >
                  <AppImage
                    source={{ uri: seg.uri, headers: { Accept: 'image/*' } }}
                    containerStyle={styles.descImageOuter}
                    imageStyle={styles.descImageFill}
                    contentFit='cover'
                    cachePolicy='memory-disk'
                  />
                </Pressable>
              );
            }
            if (!seg.text) return null;
            return (
              <Typography key={`desc-txt-${index}`} weight='light' style={styles.description}>
                {seg.text}
              </Typography>
            );
          })}
        </View>
      )}
      {trimmed.length > 0 && showToggle ? (
        <Pressable onPress={onToggleDescription} accessibilityRole='button'>
          <Typography variant='caption' style={shared.linkText}>
            {isDescriptionExpanded ? collapseLabel : expandLabel}
          </Typography>
        </Pressable>
      ) : null}
    </View>
  );
});

export const ListingDetailsDescriptionSection = withRuntimeSafeBlock(
  ListingDetailsDescriptionSectionBase,
  {
    blockName: 'ListingDetailsDescriptionSection',
  }
);
