import React from 'react';
import { View } from 'react-native';

import { ModalAppHeader } from './ModalAppHeader';
import { ModalOptionRow } from './ModalOptionRow';
import { ModalState } from './ModalState';
import { CtaButton } from '../CtaButton';

export default {
  HeaderWithClose: () => <ModalAppHeader title='Header' closeLabel='Close' onClose={() => undefined} testIDPrefix='mh' />,
  PrimaryButton: () => <CtaButton label='Continue' onPress={() => undefined} variant='primary' size='s' />,
  OptionRowWithTrailing: () => (
    <ModalOptionRow
      item={{ id: 'r1', label: 'Row', trailingText: '12', leading: { type: 'none' } }}
      onPress={() => undefined}
    />
  ),
  ErrorState: () => <ModalState kind='error' description='Failed' onRetry={() => undefined} testIDPrefix='ms' />,
  AvatarRow: () => (
    <View>
      <ModalOptionRow
        item={{ id: 'a1', label: 'Avatar', leading: { type: 'avatar', avatarText: 'A' } }}
        onPress={() => undefined}
      />
    </View>
  ),
};
