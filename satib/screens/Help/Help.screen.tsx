import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { HelpViewBlock } from './HelpViewBlock';

export type HelpScreenProps = {
  title: string;
  heading: string;
  description: string;
  supportCta?: string;
  faqCta?: string;
  onPressBack: () => void;
  onPressSupport?: () => void;
  onPressFaq?: () => void;
};

export const HelpView = memo(function HelpView({
  title,
  heading,
  description,
  supportCta,
  faqCta,
  onPressBack,
  onPressSupport,
  onPressFaq,
}: HelpScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: {
          flex: 1,
          backgroundColor: theme.colors.backgroundRegular,
        },
      }),
    [theme.colors.backgroundRegular],
  );

  return (
    <View style={styles.screen}>
      <AppHeader variant='light' title={title} canGoBack onPressBack={onPressBack} />
      <HelpViewBlock
        heading={heading}
        description={description}
        supportCta={supportCta}
        faqCta={faqCta}
        onPressSupport={onPressSupport}
        onPressFaq={onPressFaq}
      />
    </View>
  );
});
