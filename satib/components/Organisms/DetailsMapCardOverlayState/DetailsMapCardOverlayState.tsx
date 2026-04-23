import { Typography } from '@/components/Typography';
import { WrapperOverlayScreenState } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';
import { resolveOverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/resolveOverlayMode';
import { colors as colorConstants } from '@/constants/Colors';
import { s, vs } from '@/utils/scale';
import { memo, useMemo, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { joinHttpErrorMessage } from '@/api/http/httpError';

type DetailsMapCardOverlayStateProps = {
  children: ReactNode;
  streamMode: boolean;
  hasData: boolean;
  isInitLoading: boolean;
  isCardLoading: boolean;
  streamMarkersCount: number;
  streamError: string | null;
  cardErrorMessage?: string;
  onRetryCard: () => void;
};

export const DetailsMapCardOverlayState = memo(function DetailsMapCardOverlayState({
  children,
  streamMode,
  hasData,
  isInitLoading,
  isCardLoading,
  streamMarkersCount,
  streamError,
  cardErrorMessage,
  onRetryCard,
}: DetailsMapCardOverlayStateProps) {
  const isCardInitialLoading = streamMode && isInitLoading;
  const isCardRefreshing = streamMode && !isInitLoading && isCardLoading;
  const isCardError = streamMode && Boolean(streamError || cardErrorMessage);
  const isCardEmpty = streamMode && !isInitLoading && streamMarkersCount === 0;

  const mode = useMemo(
    () =>
      resolveOverlayMode({
        hasData,
        isInitialLoading: isCardInitialLoading,
        isRefreshing: isCardRefreshing,
        isError: isCardError,
        isEmpty: isCardEmpty,
      }),
    [hasData, isCardEmpty, isCardError, isCardInitialLoading, isCardRefreshing],
  );

  const renderers = useMemo(
    () => ({
      loading: (
        <View style={styles.loadingPlaceholder} testID='details-map-card-loading-placeholder'>
          <Typography style={styles.hintText}>Загрузка объявлений…</Typography>
          <View style={styles.loadingPlaceholderBar} />
        </View>
      ),
      error: (
        <View style={styles.stateBlock}>
          <Typography style={styles.hintText}>
            {streamError || joinHttpErrorMessage(cardErrorMessage) || 'Не удалось загрузить карточку'}
          </Typography>
          {cardErrorMessage ? (
            <Pressable testID='details-map-card-retry' onPress={onRetryCard}>
              <Typography weight='medium' style={styles.hintText}>
                Повторить
              </Typography>
            </Pressable>
          ) : null}
        </View>
      ),
      empty: (
        <View style={styles.stateBlock}>
          <Typography style={styles.hintText}>Ничего не найдено на карте</Typography>
        </View>
      ),
    }),
    [cardErrorMessage, onRetryCard, streamError],
  );

  return (
    <WrapperOverlayScreenState
      mode={mode}
      title={{
        initialLoading: {
          title: 'Загрузка объявлений',
          subtitle: 'Пожалуйста, подождите',
        },
        error: {
          title: 'Ошибка загрузки',
          subtitle: 'Попробуйте снова позже',
        },
        empty: {
          title: 'Объявления не найдены',
          subtitle: 'Попробуйте изменить фильтры поиска',
        },
      }}
      renderers={renderers}
      withErrorBoundary
      pointerEventsMode='auto'
    >
      {children}
    </WrapperOverlayScreenState>
  );
});

const styles = StyleSheet.create({
  hintText: {
    marginTop: vs(6),
    fontSize: s(12),
    lineHeight: vs(14),
    color: colorConstants.external.text,
  },
  stateBlock: {
    marginTop: vs(6),
    gap: vs(4),
    paddingHorizontal: s(10),
  },
  loadingPlaceholder: {
    marginTop: vs(6),
    borderRadius: s(8),
    paddingHorizontal: s(10),
    paddingVertical: vs(8),
    backgroundColor: colorConstants.footerLink.background,
  },
  loadingPlaceholderBar: {
    width: '60%',
    height: vs(8),
    borderRadius: s(4),
    backgroundColor: colorConstants.mainColor.background,
    opacity: 0.7,
  },
});
