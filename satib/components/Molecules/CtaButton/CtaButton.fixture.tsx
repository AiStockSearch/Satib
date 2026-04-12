import React, { useMemo } from 'react';

import { useTheme } from '@shopify/restyle';
import { ScrollView, StyleSheet, View } from 'react-native';

import { CtaButton } from './CtaButton';
import { getModalIcon } from '@/components/Modal/assets';
import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';

const styles = StyleSheet.create({
  section: {
    gap: s(10),
  },
});

function CtaButtonFixtureSection({
  testID,
  children,
}: {
  testID: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section} testID={testID}>
      {children}
    </View>
  );
}

export default {
  AllVariants: () => {
    const theme = useTheme<AppRestyleTheme>();
    const allVariantsScrollContentStyle = useMemo(
      () =>
        StyleSheet.create({
          content: {
            padding: s(16),
            gap: s(16),
            backgroundColor: theme.colors.backgroundSurface,
          },
        }),
      [theme.colors.backgroundSurface]
    );
    const IconRepeat = getModalIcon('arrow.triangle.2.circlepath');
    const IconFlag = getModalIcon('flag');
    const IconTrash = getModalIcon('trash');
    const IconEllipsis = getModalIcon('ellipsis.message');
    const IconTextBubble = getModalIcon('text.bubble');

    return (
      <ScrollView
        contentContainerStyle={allVariantsScrollContentStyle.content}
        testID='ctaButton.allVariants'
      >
        <CtaButtonFixtureSection testID='ctaButton.section.filters'>
          <CtaButton
            label='Фильтры'
            onPress={() => undefined}
            variant='neutralSolid'
            leftSlot={<IconEllipsis size={20} color={theme.colors.figmaTextInverse} />}
          />
          <CtaButton
            label='Фильтры (disabled 0.30)'
            onPress={() => undefined}
            variant='neutralSolid'
            leftSlot={<IconEllipsis size={20} color={theme.colors.figmaTextInverse} />}
            disabled
          />
        </CtaButtonFixtureSection>

        <CtaButtonFixtureSection testID='ctaButton.section.replyS'>
          <CtaButton
            label='Ответить (size s)'
            onPress={() => undefined}
            variant='tertiarySolid'
            size='s'
            leftSlot={<IconTextBubble size={18} color={theme.colors.figmaTextSecondary} />}
          />
          <CtaButton
            label='Ответить (size s disabled)'
            onPress={() => undefined}
            variant='tertiarySolid'
            size='s'
            leftSlot={<IconTextBubble size={18} color={theme.colors.figmaTextSecondary} />}
            disabled
          />
        </CtaButtonFixtureSection>

        <CtaButtonFixtureSection testID='ctaButton.section.primarySolid'>
          <CtaButton label='primarySolid' onPress={() => undefined} variant='primarySolid' />
          <CtaButton label='primarySolid loading' onPress={() => undefined} variant='primarySolid' loading />
          <CtaButton label='primarySolid disabled' onPress={() => undefined} variant='primarySolid' disabled />
        </CtaButtonFixtureSection>

        <CtaButtonFixtureSection testID='ctaButton.section.successSolid'>
          <CtaButton label='successSolid' onPress={() => undefined} variant='successSolid' />
          <CtaButton label='successSolid loading' onPress={() => undefined} variant='successSolid' loading />
          <CtaButton label='successSolid disabled' onPress={() => undefined} variant='successSolid' disabled />
        </CtaButtonFixtureSection>

        <CtaButtonFixtureSection testID='ctaButton.section.dangerSolid'>
          <CtaButton label='dangerSolid' onPress={() => undefined} variant='dangerSolid' />
          <CtaButton label='dangerSolid loading' onPress={() => undefined} variant='dangerSolid' loading />
          <CtaButton label='dangerSolid disabled' onPress={() => undefined} variant='dangerSolid' disabled />
        </CtaButtonFixtureSection>

        <CtaButtonFixtureSection testID='ctaButton.section.neutralSolid'>
          <CtaButton label='neutralSolid' onPress={() => undefined} variant='neutralSolid' />
          <CtaButton label='neutralSolid loading' onPress={() => undefined} variant='neutralSolid' loading />
          <CtaButton label='neutralSolid disabled' onPress={() => undefined} variant='neutralSolid' disabled />
        </CtaButtonFixtureSection>

        <CtaButtonFixtureSection testID='ctaButton.section.primarySubtle'>
          <CtaButton label='primarySubtle' onPress={() => undefined} variant='primarySubtle' />
          <CtaButton
            label='primarySubtle + icon'
            onPress={() => undefined}
            variant='primarySubtle'
            rightSlot={<IconRepeat size={20} color={theme.colors.figmaBasePrimary} />}
          />
          <CtaButton label='primarySubtle loading' onPress={() => undefined} variant='primarySubtle' loading />
          <CtaButton label='primarySubtle disabled' onPress={() => undefined} variant='primarySubtle' disabled />
        </CtaButtonFixtureSection>

        <CtaButtonFixtureSection testID='ctaButton.section.tertiarySolid'>
          <CtaButton label='tertiarySolid' onPress={() => undefined} variant='tertiarySolid' />
          <CtaButton
            label='tertiarySolid + icon'
            onPress={() => undefined}
            variant='tertiarySolid'
            leftSlot={<IconFlag size={20} color={theme.colors.figmaTextPrimary} />}
          />
          <CtaButton label='tertiarySolid loading' onPress={() => undefined} variant='tertiarySolid' loading />
          <CtaButton label='tertiarySolid disabled' onPress={() => undefined} variant='tertiarySolid' disabled />
        </CtaButtonFixtureSection>

        <CtaButtonFixtureSection testID='ctaButton.section.dangerSubtle'>
          <CtaButton label='dangerSubtle' onPress={() => undefined} variant='dangerSubtle' />
          <CtaButton
            label='dangerSubtle + icon'
            onPress={() => undefined}
            variant='dangerSubtle'
            leftSlot={<IconTrash size={18} color={theme.colors.figmaSystemError} />}
          />
          <CtaButton label='dangerSubtle loading' onPress={() => undefined} variant='dangerSubtle' loading />
          <CtaButton label='dangerSubtle disabled' onPress={() => undefined} variant='dangerSubtle' disabled />
        </CtaButtonFixtureSection>

        <CtaButtonFixtureSection testID='ctaButton.section.linkPrimary'>
          <CtaButton label='linkPrimary' onPress={() => undefined} variant='linkPrimary' />
          <CtaButton label='linkPrimary loading' onPress={() => undefined} variant='linkPrimary' loading />
          <CtaButton label='linkPrimary disabled' onPress={() => undefined} variant='linkPrimary' disabled />
        </CtaButtonFixtureSection>

        <CtaButtonFixtureSection testID='ctaButton.section.linkDanger'>
          <CtaButton label='linkDanger' onPress={() => undefined} variant='linkDanger' />
          <CtaButton label='linkDanger loading' onPress={() => undefined} variant='linkDanger' loading />
          <CtaButton label='linkDanger disabled' onPress={() => undefined} variant='linkDanger' disabled />
        </CtaButtonFixtureSection>

        <CtaButtonFixtureSection testID='ctaButton.section.sizeL'>
          <CtaButton label='Size L primarySolid' onPress={() => undefined} variant='primarySolid' size='l' />
        </CtaButtonFixtureSection>
      </ScrollView>
    );
  },
  PrimarySolid: () => <CtaButton label='Сохранить' onPress={() => undefined} variant='primarySolid' />,
  PrimarySolidPressed: () => <CtaButton label='Сохранить' onPress={() => undefined} variant='primarySolid' />,
  PrimarySolidLoading: () => <CtaButton label='Сохраняем…' onPress={() => undefined} variant='primarySolid' loading />,
  PrimarySolidDisabled: () => <CtaButton label='Сохранить' onPress={() => undefined} variant='primarySolid' disabled />,

  SuccessSolid: () => <CtaButton label='Пополнить кошелёк' onPress={() => undefined} variant='successSolid' />,
  SuccessSolidPressed: () => <CtaButton label='Пополнить кошелёк' onPress={() => undefined} variant='successSolid' />,
  SuccessSolidLoading: () => <CtaButton label='Обрабатываем…' onPress={() => undefined} variant='successSolid' loading />,
  SuccessSolidDisabled: () => <CtaButton label='Пополнить кошелёк' onPress={() => undefined} variant='successSolid' disabled />,

  DangerSolid: () => <CtaButton label='Выйти' onPress={() => undefined} variant='dangerSolid' />,
  DangerSolidPressed: () => <CtaButton label='Выйти' onPress={() => undefined} variant='dangerSolid' />,
  DangerSolidLoading: () => <CtaButton label='Выход…' onPress={() => undefined} variant='dangerSolid' loading />,
  DangerSolidDisabled: () => <CtaButton label='Выйти' onPress={() => undefined} variant='dangerSolid' disabled />,

  NeutralSolid: () => <CtaButton label='Найти' onPress={() => undefined} variant='neutralSolid' />,
  NeutralSolidPressed: () => <CtaButton label='Найти' onPress={() => undefined} variant='neutralSolid' />,
  NeutralSolidLoading: () => <CtaButton label='Ищем…' onPress={() => undefined} variant='neutralSolid' loading />,
  NeutralSolidDisabled: () => <CtaButton label='Найти' onPress={() => undefined} variant='neutralSolid' disabled />,

  PrimarySubtle: () => <CtaButton label='Повторить' onPress={() => undefined} variant='primarySubtle' />,
  PrimarySubtlePressed: () => <CtaButton label='Повторить' onPress={() => undefined} variant='primarySubtle' />,
  PrimarySubtleLoading: () => <CtaButton label='Загружаем…' onPress={() => undefined} variant='primarySubtle' loading />,
  PrimarySubtleDisabled: () => <CtaButton label='Повторить' onPress={() => undefined} variant='primarySubtle' disabled />,

  DangerSubtle: () => <CtaButton label='Удалить' onPress={() => undefined} variant='dangerSubtle' />,
  DangerSubtlePressed: () => <CtaButton label='Удалить' onPress={() => undefined} variant='dangerSubtle' />,
  DangerSubtleLoading: () => <CtaButton label='Удаляем…' onPress={() => undefined} variant='dangerSubtle' loading />,
  DangerSubtleDisabled: () => <CtaButton label='Удалить' onPress={() => undefined} variant='dangerSubtle' disabled />,

  TertiarySolid: () => <CtaButton label='Пожаловаться' onPress={() => undefined} variant='tertiarySolid' />,
  TertiarySolidPressed: () => <CtaButton label='Пожаловаться' onPress={() => undefined} variant='tertiarySolid' />,
  TertiarySolidLoading: () => <CtaButton label='Отправляем…' onPress={() => undefined} variant='tertiarySolid' loading />,
  TertiarySolidDisabled: () => <CtaButton label='Пожаловаться' onPress={() => undefined} variant='tertiarySolid' disabled />,

  LinkPrimary: () => <CtaButton label='Показать на карте' onPress={() => undefined} variant='linkPrimary' />,
  LinkPrimaryPressed: () => <CtaButton label='Показать на карте' onPress={() => undefined} variant='linkPrimary' />,
  LinkPrimaryLoading: () => <CtaButton label='Подгружаем…' onPress={() => undefined} variant='linkPrimary' loading />,
  LinkPrimaryDisabled: () => <CtaButton label='Показать на карте' onPress={() => undefined} variant='linkPrimary' disabled />,

  LinkDanger: () => <CtaButton label='Очистить' onPress={() => undefined} variant='linkDanger' />,
  LinkDangerPressed: () => <CtaButton label='Очистить' onPress={() => undefined} variant='linkDanger' />,
  LinkDangerLoading: () => <CtaButton label='Очищаем…' onPress={() => undefined} variant='linkDanger' loading />,
  LinkDangerDisabled: () => <CtaButton label='Очистить' onPress={() => undefined} variant='linkDanger' disabled />,

  SizeLPrimarySolid: () => <CtaButton label='Сохранить' onPress={() => undefined} variant='primarySolid' size='l' />,

  PrimarySubtleWithRightIcon: () => {
    const Icon = getModalIcon('arrow.triangle.2.circlepath');
    const theme = useTheme<AppRestyleTheme>();
    return (
      <CtaButton
        label='Повторить'
        onPress={() => undefined}
        variant='primarySubtle'
        rightSlot={<Icon size={20} color={theme.colors.figmaBasePrimary} />}
      />
    );
  },
  ReplySizeS: () => {
    const theme = useTheme<AppRestyleTheme>();
    const Icon = getModalIcon('text.bubble');
    return (
      <CtaButton
        label='Ответить'
        onPress={() => undefined}
        variant='tertiarySolid'
        size='s'
        leftSlot={<Icon size={18} color={theme.colors.figmaTextSecondary} />}
      />
    );
  },
  FiltersNeutralSolid: () => {
    const theme = useTheme<AppRestyleTheme>();
    const Icon = getModalIcon('ellipsis.message');
    return (
      <CtaButton
        label='Фильтры'
        onPress={() => undefined}
        variant='neutralSolid'
        leftSlot={<Icon size={20} color={theme.colors.figmaTextInverse} />}
      />
    );
  },
  TertiarySolidWithLeftIcon: () => {
    const Icon = getModalIcon('flag');
    const theme = useTheme<AppRestyleTheme>();
    return (
      <CtaButton
        label='Пожаловаться'
        onPress={() => undefined}
        variant='tertiarySolid'
        leftSlot={<Icon size={20} color={theme.colors.figmaTextPrimary} />}
      />
    );
  },
  DangerSubtleWithLeftIcon: () => {
    const Icon = getModalIcon('trash');
    const theme = useTheme<AppRestyleTheme>();
    return (
      <CtaButton
        label='Удалить'
        onPress={() => undefined}
        variant='dangerSubtle'
        leftSlot={<Icon size={18} color={theme.colors.figmaSystemError} />}
      />
    );
  },
};
