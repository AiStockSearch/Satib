import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { SvgXml } from 'react-native-svg';
import { createListingDetailsAskSectionStyles } from './ListingDetailsAskSection.styles';

type Props = {
  listingMetaLine: string;
  leaveReviewLabel: string;
  onPressLeaveReview: () => void;
  hideLeaveReview?: boolean;
};

const svg=`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.125 8.95833V4.375C3.125 4.20924 3.19085 4.05027 3.30806 3.93306C3.42527 3.81585 3.58424 3.75 3.75 3.75H16.25C16.4158 3.75 16.5747 3.81585 16.6919 3.93306C16.8092 4.05027 16.875 4.20924 16.875 4.375V8.95833C16.875 15.522 11.3042 17.6966 10.1919 18.0654C10.0675 18.1082 9.93246 18.1082 9.80811 18.0654C8.69578 17.6966 3.125 15.522 3.125 8.95833Z" stroke="#45484B" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10 7.5V10.625" stroke="#45484B" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10 14.375C10.5178 14.375 10.9375 13.9553 10.9375 13.4375C10.9375 12.9197 10.5178 12.5 10 12.5C9.48223 12.5 9.0625 12.9197 9.0625 13.4375C9.0625 13.9553 9.48223 14.375 10 14.375Z" fill="#45484B"/>
</svg>
`

export const ListingDetailsAskSectionFooter = memo(function ListingDetailsAskSectionFooter({
  listingMetaLine,
  leaveReviewLabel,
  onPressLeaveReview,
  hideLeaveReview,
}: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createListingDetailsAskSectionStyles(theme.colors), [theme.colors]);

  return (
    <>
      <Typography variant='caption' style={styles.listingMeta}>{listingMetaLine}</Typography>
      {hideLeaveReview ? null : (
        <View style={{marginTop: vs(12)}}>
        <CtaButton
          label={leaveReviewLabel}
          onPress={onPressLeaveReview}
          variant='modalSecondary'
          testID='listing-leave-review'
          size='m'
          leftSlot={
            <View style={{paddingBottom: vs(4)}}>
            <SvgXml xml={svg} width={24} height={24} />
          </View>
        }
        labelStyle={styles.leaveReviewLabel}
        />
        </View>
      )}
    </>
  );
});
