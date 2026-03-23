import { Text as ThemedText } from '@/components/Themed';
import React from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';
import { useModalStyles } from './styles';


export const ModalLinePressableText = ({
  onPress,
  children,
  last,
  disabled,
  testID,
  style,
}: {
  onPress: () => void;
  children: React.ReactNode;
  last?: boolean;
  disabled?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
}) => {
  const styles = useModalStyles();
  return (
    <Pressable
      disabled={disabled}
      style={[
        styles.item,
        last && styles.itemLast,
        disabled && styles.itemDisabled,
        style,
      ]}
      onPress={onPress}
      testID={testID}
    >
      {children}
    </Pressable>
  );
};

export const ModalLinePressableTextTitle = ({
  titleLabel,
  descriptionLabel,
}: {
  titleLabel: string;
  descriptionLabel?: string | null | undefined;
}) => {
  const styles = useModalStyles();
  return (
    <React.Fragment>
      <ThemedText style={styles.title} numberOfLines={2} ellipsizeMode="tail">
        {titleLabel}
      </ThemedText>
      {!!descriptionLabel && <ThemedText style={styles.description}>{descriptionLabel}</ThemedText>}
    </React.Fragment>
  );
};




