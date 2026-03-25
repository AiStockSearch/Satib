import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Linking } from 'react-native';

import { ActionModal, ReviewReportModal, StatusModal } from '@/components/Modal';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useOpenStreetMap } from '@/hooks/useOpenStreetMap';
import { useListingShare } from '@/hooks/useListingShare';
import type { AppStackParamList, MapPickerBrowseResult } from '@/navigation/types';

import { DetailsView } from './Details.screen';
import type { DetailsViewModel } from './Details.types';

type Props = NativeStackScreenProps<AppStackParamList, 'Details'>;
const MODAL_TRANSITION_DELAY_MS = 180;

function buildDetailsVm(itemId: string, title?: string): DetailsViewModel {
  return {
    id: itemId,
    title: title ?? '6.56" Смартфон Tecno SPARK GO 2024 64 ГБ зеленый',
    priceText: '278 878 сум',
    statusTags: ['Состояние: Б/У'],
    locationTitle: 'Андижан, район Бобур',
    locationSubtitle: 'Узбекистан',
    latitude: 40.7821,
    longitude: 72.3442,
    description:
      'Продам отличный смартфон Tecno SPARK GO 2024 в стильном зелёном цвете. Подходит для общения, соцсетей, просмотра видео и игр. Яркий и большой экран 6.56" обеспечивает комфортный просмотр контента. Камера позволяет делать чёткие фото и видео, а батарея держит заряд весь день при активном использовании. Быстрая работа системы и достаточный объём памяти.',
    characteristics: [
      { id: 'network', label: 'Стандарт связи', value: '2G, 3G, 4G (LTE)' },
      { id: 'size', label: 'Диагональ экрана', value: '6.56' },
      { id: 'resolution', label: 'Разрешение дисплея', value: '1612 x 720' },
      { id: 'matrix', label: 'Тип матрицы', value: 'IPS' },
      { id: 'ram', label: 'Оперативная память', value: '4 ГБ' },
      { id: 'rom', label: 'Встроенная память', value: '128 ГБ' },
      { id: 'os', label: 'Операционная система', value: 'Android' },
      { id: 'cpu', label: 'Количество ядер', value: '8' },
    ],
    seller: {
      id: 'seller-1',
      avatarUri: undefined,
      name: 'Виктор Андреев',
      ratingText: '4,0',
      reviewsText: '75 отзывов',
      reviewsUrl: 'https://satib.uz/sellers/seller-1/reviews',
      lastSeenText: 'Был час назад',
      replySpeedText: 'Отвечает очень быстро',
    },
    quickQuestions: ['Можно проверить перед покупкой?', 'Состояние хорошее?', 'Есть ли царапины или сколы?'],
    listingMeta: {
      listingNumber: '7700955624',
      publishedAt: new Date().toISOString(),
      views: 405,
    },
    similarItems: [
      {
        id: 'similar-1',
        title: 'HP Pavilion 15, 2021 года выпуска.',
        priceText: '278 878 сум',
        locationText: 'Ташкент, Алмазарский р-н',
        imageUri: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80',
      },
      {
        id: 'similar-2',
        title: 'HP Pavilion 15, процессор Intel Core i5.',
        priceText: '278 878 сум',
        locationText: 'Ташкент, Алмазарский р-н',
        imageUri: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80',
      },
      {
        id: 'similar-3',
        title: 'HP Pavilion 15, отличное состояние.',
        priceText: '278 878 сум',
        locationText: 'Ташкент, Алмазарский р-н',
        imageUri: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80',
      },
      {
        id: 'similar-4',
        title: 'HP Pavilion 15, 16 ГБ RAM.',
        priceText: '278 878 сум',
        locationText: 'Ташкент, Алмазарский р-н',
        imageUri: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    images: [
      {
        id: 'image-1',
         uri: 'https://picsum.photos/seed/listing-1/900/1200',
      },
      {
        id: 'image-2',
         uri: 'https://picsum.photos/seed/listing-2/900/1200',
      },
      {
        id: 'image-3',
         uri: 'https://picsum.photos/seed/listing-3/900/1200',
      },
    ],
  };
}

export const DetailsScreen = memo(function DetailsScreen({ route, navigation }: Props) {
  const { itemId, title } = route.params;
  const [mapBrowseResult, setMapBrowseResult] = useState<MapPickerBrowseResult | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isAllCharacteristicsExpanded, setIsAllCharacteristicsExpanded] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [askSuccessModalVisible, setAskSuccessModalVisible] = useState(false);
  const [reportModalVisible, setReportModalVisible] = useState(false);
  const [reportFormVisible, setReportFormVisible] = useState(false);
  const [reportSuccessVisible, setReportSuccessVisible] = useState(false);
  const [reportReasonIds, setReportReasonIds] = useState<string[]>([]);
  const [reportComment, setReportComment] = useState('');
  const modalTransitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const vm = useMemo(() => buildDetailsVm(itemId, title), [itemId, title]);
  const vmForView = useMemo(() => {
    if (!mapBrowseResult) {
      return vm;
    }
    return {
      ...vm,
      locationTitle: `${mapBrowseResult.address} (${mapBrowseResult.lat.toFixed(4)}, ${mapBrowseResult.lng.toFixed(4)})`,
    };
  }, [mapBrowseResult, vm]);
  const { shareListing } = useListingShare();
  const { resolveAddressByCoordinates } = useOpenStreetMap();

  useEffect(() => {
    const incoming = route.params.mapPickerBrowseResult;
    if (!incoming) {
      return;
    }
    setMapBrowseResult(incoming);
    navigation.setParams({ mapPickerBrowseResult: undefined });
  }, [navigation, route.params.mapPickerBrowseResult]);

  useEffect(() => {
    let cancelled = false;
    void resolveAddressByCoordinates({ latitude: vm.latitude, longitude: vm.longitude }).then((resolved) => {
      if (!resolved || cancelled) return;
    });
    return () => {
      cancelled = true;
    };
  }, [resolveAddressByCoordinates, vm.latitude, vm.longitude]);

  useEffect(() => {
    return () => {
      if (!modalTransitionTimerRef.current) return;
      clearTimeout(modalTransitionTimerRef.current);
      modalTransitionTimerRef.current = null;
    };
  }, []);

  const queueNextModal = useCallback((openNext: () => void) => {
    if (modalTransitionTimerRef.current) {
      clearTimeout(modalTransitionTimerRef.current);
      modalTransitionTimerRef.current = null;
    }
    modalTransitionTimerRef.current = setTimeout(() => {
      openNext();
      modalTransitionTimerRef.current = null;
    }, MODAL_TRANSITION_DELAY_MS);
  }, []);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate(APP_ROUTER.Home, { screen: APP_ROUTER.Home });
  }, [navigation]);

  const onPressShare = useCallback(() => {
    void shareListing({
      title: vm.title,
      url: `https://satib.uz/listing/${vm.id}`,
    });
  }, [shareListing, vm.id, vm.title]);

  const onPressFavorite = useCallback(() => {
    setIsFavorite((prev) => !prev);
  }, []);

  const onPressCall = useCallback(() => {
    void Linking.openURL('tel:+998901234567');
  }, []);

  const onPressChat = useCallback(() => {
    const nestedNavigation = navigation as any;
    nestedNavigation.navigate(APP_ROUTER.Chats, {
      screen: APP_ROUTER.ChatDialog,
      params: {
        chatId: `listing-${vm.id}`,
        title: vm.seller.name,
      },
    });
  }, [navigation, vm.id, vm.seller.name]);

  const onPressOpenMap = useCallback(() => {
    const initialAddress = [vm.locationTitle, vm.locationSubtitle].filter(Boolean).join(', ');
    // CategoryFiltersMapPicker зарегистрирован только внутри HomeRouteStack, не в корневом стеке с Details.
    navigation.navigate(APP_ROUTER.Home, {
      screen: APP_ROUTER.CategoryFiltersMapPicker,
      params: {
        source: 'yandex',
        initialLat: vm.latitude,
        initialLng: vm.longitude,
        initialAddress: initialAddress.length > 0 ? initialAddress : undefined,
        browseOnly: true,
        browseReturnItemId: vm.id,
        browseReturnTitle: vm.title,
        hideCoordinateFields: true,
      },
    });
  }, [navigation, vm.id, vm.latitude, vm.longitude, vm.locationSubtitle, vm.locationTitle, vm.title]);

  const onPressSeller = useCallback(() => {
    Alert.alert('Профиль продавца', 'Переход на страницу продавца будет подключен отдельным экраном.');
  }, []);

  const onPressSellerReviews = useCallback(() => {
    const nestedNavigation = navigation as any;
    nestedNavigation.navigate(APP_ROUTER.Profile, {
      screen: APP_ROUTER.Reviews,
      params: {
        mode: 'seller',
        sellerId: vm.seller.id,
        sellerName: vm.seller.name,
      },
    });
  }, [navigation, vm.seller.id, vm.seller.name]);

  const onPressAllCharacteristics = useCallback(() => {
    setIsAllCharacteristicsExpanded((prev) => !prev);
  }, []);

  const onPressReport = useCallback(() => {
    setReportModalVisible(true);
  }, []);

  const onPressSimilarItem = useCallback((id: string) => {
    navigation.push(APP_ROUTER.Details, { itemId: id });
  }, [navigation]);

  const onOpenQuestionThread = useCallback(() => {
    const nestedNavigation = navigation as any;
    nestedNavigation.navigate(APP_ROUTER.Chats, {
      screen: APP_ROUTER.ChatDialog,
      params: {
        chatId: `listing-${vm.id}`,
        title: vm.seller.name,
      },
    });
  }, [navigation, vm.id, vm.seller.name]);

  const onSubmitQuestion = useCallback((_message: string) => {
    setAskSuccessModalVisible(true);
  }, []);

  return (
    <>
      <DetailsView
        isFavorite={isFavorite}
        vm={vmForView}
        activeImageIndex={activeImageIndex}
        isDescriptionExpanded={isDescriptionExpanded}
        isAllCharacteristicsExpanded={isAllCharacteristicsExpanded}
        onPressBack={onPressBack}
        onPressShare={onPressShare}
        onPressFavorite={onPressFavorite}
        onPressCall={onPressCall}
        onPressChat={onPressChat}
        onPressOpenMap={onPressOpenMap}
        onPressSeller={onPressSeller}
        onPressSellerReviews={onPressSellerReviews}
        onToggleDescription={() => setIsDescriptionExpanded((prev) => !prev)}
        onPressAllCharacteristics={onPressAllCharacteristics}
        onPressReport={onPressReport}
        onPressSimilarItem={onPressSimilarItem}
        onSubmitQuestion={onSubmitQuestion}
        onActiveImageChange={setActiveImageIndex}
      />
      <ActionModal
        visible={askSuccessModalVisible}
        title='Сообщение отправлено'
        description='Ваше сообщение отправлено продавцу. Хотите перейти в чат и посмотреть ответ?'
        primaryLabel='Перейти в чат'
        secondaryLabel='Позже'
        onPrimaryPress={() => {
          setAskSuccessModalVisible(false);
          onOpenQuestionThread();
        }}
        onSecondaryPress={() => setAskSuccessModalVisible(false)}
        testIDPrefix='listing-ask-seller-success'
      />
      <ActionModal
        visible={reportModalVisible}
        title='Пожаловаться на объявление?'
        description='Мы проверим жалобу и примем меры при нарушении правил сервиса.'
        primaryLabel='Отправить жалобу'
        secondaryLabel='Отмена'
        onPrimaryPress={() => {
          setReportModalVisible(false);
          queueNextModal(() => setReportFormVisible(true));
        }}
        onSecondaryPress={() => setReportModalVisible(false)}
        testIDPrefix='listing-report'
      />
      <ReviewReportModal
        visible={reportFormVisible}
        title='Пожаловаться на объявление'
        reasonsTitle='Причина жалобы'
        commentLabel='Комментарий'
        commentPlaceholder='Опишите причину жалобы'
        submitLabel='Отправить жалобу'
        cancelLabel='Отмена'
        reasons={[
          { id: 'wrong-category', label: 'Неверная категория' },
          { id: 'fraud', label: 'Подозрение на мошенничество' },
          { id: 'false-info', label: 'Ложная информация' },
          { id: 'forbidden-content', label: 'Недопустимый контент' },
          { id: 'duplicate', label: 'Дубликат объявления' },
          { id: 'unavailable', label: 'Товар недоступен' },
          { id: 'other', label: 'Другое' },
        ]}
        selectedReasonIds={reportReasonIds}
        comment={reportComment}
        onClose={() => setReportFormVisible(false)}
        onToggleReason={(reasonId) => {
          setReportReasonIds((prev) => (
            prev.includes(reasonId) ? prev.filter((id) => id !== reasonId) : [...prev, reasonId]
          ));
        }}
        onChangeComment={setReportComment}
        onSubmit={() => {
          setReportFormVisible(false);
          setReportReasonIds([]);
          setReportComment('');
          queueNextModal(() => setReportSuccessVisible(true));
        }}
        onCancel={() => setReportFormVisible(false)}
      />
      <StatusModal
        visible={reportSuccessVisible}
        title='Жалоба отправлена'
        description='Спасибо! Мы получили вашу жалобу и проверим объявление в ближайшее время'
        buttonLabel='Готово'
        iconType='success'
        onClose={() => setReportSuccessVisible(false)}
        testIDPrefix='listing-report-success'
      />
    </>
  );
});
