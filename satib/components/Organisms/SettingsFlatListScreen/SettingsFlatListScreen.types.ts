import type { ReactElement, ReactNode } from 'react';
import type { ListRenderItemInfo } from 'react-native';

import type { TypographyProps, TypographyWeight, TypographyVariant } from '@/components/Typography';

export type SettingsFlatListScreenProps = {
  screenBg: string;
  headerTitle: string;
  onPressBack: () => void;

  data: any[];
  keyExtractor: (item: any) => string;
  renderItem: (info: ListRenderItemInfo<any>) => ReactElement | null;

  bottomInset: number;

  description?: string;
  descriptionVariant?: TypographyVariant;
  descriptionWeight?: TypographyWeight;
  descriptionColor?: TypographyProps['style'];

  headerTopSpacerHeight?: number;
  separatorHeight?: number;
  footerSpacerHeight?: number;

  extraBottomPadding?: number;
  listHeaderComponent?: ReactNode;
  listFooterComponent?: ReactNode;
};

