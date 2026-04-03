import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import { useListingDetailsSharedStyles } from './useListingDetailsSharedStyles';

/** Порог «длинного» описания: ниже — без «Читать полностью». */
const DESCRIPTION_COLLAPSE_MIN_CHARS = 280;

function formatDescription(description: string, expanded: boolean): string {
  if (expanded) return description;
  if (description.length <= DESCRIPTION_COLLAPSE_MIN_CHARS) return description;
  return `${description.slice(0, DESCRIPTION_COLLAPSE_MIN_CHARS)}…`;
}

function needsExpandToggle(description: string): boolean {
  return description.trim().length > DESCRIPTION_COLLAPSE_MIN_CHARS;
}

type Props = {
  sectionTitle: string;
  emptyDescription: string;
  expandLabel: string;
  collapseLabel: string;
  description: string;
  isDescriptionExpanded: boolean;
  onToggleDescription: () => void;
};

export const ListingDetailsDescriptionSection = memo(function ListingDetailsDescriptionSection({
  sectionTitle,
  emptyDescription,
  expandLabel,
  collapseLabel,
  description,
  isDescriptionExpanded,
  onToggleDescription,
}: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const shared = useListingDetailsSharedStyles();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        descriptionTitle: { fontSize: s(16), lineHeight: vs(16), color: theme.colors.listingDetailsTextPrimary },
        description: {
          lineHeight: vs(16),
          fontSize: s(14),
          color: theme.colors.listingDetailsTextPrimary,
          letterSpacing: -0.25,
        },
        emptyHint: {
          lineHeight: vs(18),
          fontSize: s(14),
          color: theme.colors.listingDetailsTextSecondary,
          fontStyle: 'italic',
        },
      }),
    [theme]
  );

  const trimmed = description.trim();
  const showToggle = needsExpandToggle(trimmed);

  return (
    <View style={[shared.section, { gap: vs(6) }]}>
      <Typography weight='bold' style={styles.descriptionTitle}>{sectionTitle}</Typography>
      {trimmed.length === 0 ? (
        <Typography weight='light' style={styles.emptyHint}>{emptyDescription}</Typography>
      ) : (
        <Typography weight='light' style={styles.description}>
          {formatDescription(trimmed, isDescriptionExpanded)}
        </Typography>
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
