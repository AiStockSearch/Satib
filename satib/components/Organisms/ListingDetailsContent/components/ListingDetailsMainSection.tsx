import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { useListingDetailsSharedStyles } from './useListingDetailsSharedStyles';

type Props = {
  callLabel: string;
  chatLabel: string;
  showChatAction?: boolean;
  statusTags: string[];
  title: string;
  priceText: string;
  sellerPhone:string|undefined;
  onPressCall: () => void;
  onPressChat: () => void;
};

export const ListingDetailsMainSection = memo(function ListingDetailsMainSection({
  callLabel,
  chatLabel,
  showChatAction = true,
  statusTags,
  title,
  priceText,
  onPressCall,
  onPressChat,
  sellerPhone,
}: Props) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const shared = useListingDetailsSharedStyles();
  const tags = Array.isArray(statusTags) ? statusTags : [];
  const showPrice = priceText.trim().length > 0;
  const styles = useMemo(
    () =>
      StyleSheet.create({
        tagsRow: { gap: s(8), paddingBottom: vs(8) },
        tagPill: {
          borderRadius: s(16),
          paddingHorizontal: s(12),
          paddingVertical: vs(6),
          backgroundColor: colorsConstants.footerLink.background,
        },
        tagText: {
          color: colorsConstants.mainColor.text,
          fontSize: s(10),
          lineHeight: vs(10),
        },
        title: {
          marginTop: vs(6),
          fontSize: s(18),
          lineHeight: vs(18),
          color: colorsConstants.mainColor.text,
        },
        price: {
          marginTop: vs(6),
          fontSize: s(20),
          lineHeight: vs(20),
          color: colorsConstants.mainColor.text,
        },
        actionRow: { flexDirection: 'row', gap: s(10), marginTop: vs(14) },
        actionButton: {
          flex: 1,
          height: vs(35),
          borderRadius: s(12),
          alignItems: 'center',
          justifyContent: 'center',
        },
        actionButtonLabelCall: { color: colorsConstants.mainColor.text, fontSize: 14 },
        actionButtonLabelChat: { color: colorsConstants.mainColor.text, fontSize: 14 },
      }),
    [theme]
  );

  return (
    <View style={shared.section}>
      {tags.length > 0 ? (
        <FlatList
          horizontal
          data={tags}
          extraData={i18n.locale}
          keyExtractor={(x) => x}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.tagPill}>
              <Typography weight='regular' style={styles.tagText}>
                {item}
              </Typography>
            </View>
          )}
          contentContainerStyle={styles.tagsRow}
        />
      ) : null}
      <Typography variant='h1' weight='regular' style={styles.title}>
        {title}
      </Typography>
      {showPrice ? (
        <Typography variant='title' weight='bold' style={styles.price}>
          {priceText}
        </Typography>
      ) : null}
      <View style={styles.actionRow}>
        <CtaButton
          label={callLabel}
          onPress={onPressCall}
          variant='successSolid'
          flex={true}
          disabled={!sellerPhone ? true : false}
          size='s'
        />
        {showChatAction ? (
          <CtaButton
            label={chatLabel}
            onPress={onPressChat}
            flex={true}
            variant='primarySolid'
            size='s'
          />
        ) : null}
      </View>
    </View>
  );
});
