import React, { memo } from 'react';
import { SvgXml } from 'react-native-svg';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { s } from '@/utils/scale';

export type MarketingContactsButtonProps = {
  label: string;
  iconXml: string;
  onPress: () => void;
};

export const MarketingContactsButton = memo(function MarketingContactsButton({
  label,
  iconXml,
  onPress,
}: MarketingContactsButtonProps) {
  return (
    <CtaButton
      label={label}
      onPress={onPress}
      variant='primarySolid'
      size='l'
      leftSlot={<SvgXml xml={iconXml} width={s(34)} height={s(34)} />}
    />
  );
});
