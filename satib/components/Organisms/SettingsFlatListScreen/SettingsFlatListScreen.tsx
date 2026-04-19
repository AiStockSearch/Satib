import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { ComponentType, JSXElementConstructor, memo, ReactElement, useMemo } from 'react';
import { FlatList, FlatListProps, StyleSheet, View } from 'react-native';

import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/metrics';
import { AppHeader } from '@/wrapper/AppHeader';
import { SettingsDescriptionText } from '@/components/Molecules/SettingsDescriptionText';
import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { s, vs } from '@/utils/scale';

import { colors as colorsConstants } from '@/constants/Colors';

import type { SettingsFlatListScreenProps } from './SettingsFlatListScreen.types';

export const SettingsFlatListScreen = memo(function SettingsFlatListScreen({
  screenBg,
  headerTitle,
  onPressBack,

  data,
  keyExtractor,
  renderItem,

  bottomInset,

  description,
  descriptionVariant = 't',
  descriptionWeight = 'light',
  descriptionColor,

  headerTopSpacerHeight,
  separatorHeight,
  footerSpacerHeight,

  extraBottomPadding,
  listHeaderComponent,
  listFooterComponent,
}: SettingsFlatListScreenProps) {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const contentBottomPadding = useMemo(() => {
    const paddingExtra = extraBottomPadding ?? vs(24);
    return TAB_BAR_HEIGHT + paddingExtra + bottomInset;
  }, [bottomInset, extraBottomPadding]);

  const resolvedDescriptionColor =
    typeof descriptionColor === 'string' ? descriptionColor : colors.foregroundSubdued;

  const defaultListHeader = useMemo(() => {
    if (!description && !headerTopSpacerHeight) return undefined;

    return (
      <View>
        {description ? (
          <SettingsDescriptionText
            text={description}
            variant={descriptionVariant}
            weight={descriptionWeight}
            color={resolvedDescriptionColor}
          />
        ) : null}
        {headerTopSpacerHeight ? <View style={{ height: headerTopSpacerHeight }} /> : null}
      </View>
    );
  }, [description, descriptionVariant, descriptionWeight, headerTopSpacerHeight, resolvedDescriptionColor]);

  const resolvedListHeaderComponent = listHeaderComponent ?? defaultListHeader;

  const resolvedListFooterComponent = useMemo(() => {
    if (!listFooterComponent && !footerSpacerHeight) return undefined;

    return (
      <View>
        {listFooterComponent ?? null}
        {footerSpacerHeight ? <View style={{ height: footerSpacerHeight }} /> : null}
      </View>
    );
  }, [footerSpacerHeight, listFooterComponent]);

  return (
    <>
      <AppHeader variant='light' title={headerTitle}
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text}
        canGoBack onPressBack={onPressBack} />
      <FlatList
        data={data}
        extraData={i18n.locale}
        bounces={false}
        keyExtractor={(x) => keyExtractor(x)}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        contentContainerStyle={[
          styles.content, {
          paddingBottom: contentBottomPadding,
          flexGrow: 1,
          backgroundColor: screenBg
        }]}
        ListHeaderComponent={resolvedListHeaderComponent as ComponentType<FlatListProps<any>> | ReactElement<unknown, string | JSXElementConstructor<any>> | null | undefined}
        ListFooterComponent={resolvedListFooterComponent}
      />
    </>
  );
});

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: s(16),
    paddingTop: vs(16),
    gap: vs(12),
  },
});

