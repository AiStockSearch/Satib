import { useCallback, useMemo, useRef, useSyncExternalStore } from 'react';
import { useTheme } from '@shopify/restyle';

import { StateMachineEngine } from '@/xstate';
import type { AdvertisementStatusStatItem, ListingActionItem, PaymentMethodItem, PaymentMethodSubmitPayload } from '@/components/Modal';
import { useWallet } from '@/core/react/contexts/WalletContext';
import type { AppRestyleTheme } from '@/theme';
import { adsApi } from '@/api/ads';
import { parseApiError } from '@/api/http/httpError';
import type { PromoteAdMethodDto } from '@/api/ads/ads.types';
import { generateIdempotencyKey } from '@/utils/idempotencyKey';
import { renderPaymentMethodIcon } from '@/assets/icons/payment';
import { PROMOTION_CATALOG, PROMOTION_IDS, type PromotionId } from '../Advertisement.promotions.catalog';
import {
  advertisementActionsMachineSchema,
  advertisementMachineSnapshotToModalFlags,
  createInitialAdvertisementActionsMachineContext,
  type AdvertisementActionsEvent,
  type AdvertisementActionsMachineContext,
  type AdvertisementActionsState,
} from '../flow/advertisementActionsMachine.schema';
import {
  handleBackendNotReady,
  hasOnlyKnownPaidStatusCodes,
  openInDevelopment,
  runWithCommandLock,
  withSelectedAdGuard,
} from './useAdvertisementActions.guards';

type PaymentMethodSurface = 'my-ads';

const MY_ADS_ALLOWED_PAYMENT_METHOD_IDS = ['wallet', 'payme'] as const;
type MyAdsPaymentMethodId = (typeof MY_ADS_ALLOWED_PAYMENT_METHOD_IDS)[number];

function formatSum(value: number): string {
  return `${new Intl.NumberFormat('ru-RU').format(value)} сум`;
}

function isMyAdsAllowedPaymentMethod(methodId: string | null): methodId is MyAdsPaymentMethodId {
  return MY_ADS_ALLOWED_PAYMENT_METHOD_IDS.some((id) => id === methodId);
}

function mapMyAdsUiPaymentMethodToApi(methodId: string | null): PromoteAdMethodDto | null {
  if (methodId === 'wallet') return 'INTERNAL';
  if (methodId === 'payme') return 'PAYME';
  return null;
}

export function getAllowedPaymentMethodsForSurface(
  surface: PaymentMethodSurface,
  methods: PaymentMethodItem[],
): PaymentMethodItem[] {
  if (surface !== 'my-ads') return methods;
  return methods.filter((method) => isMyAdsAllowedPaymentMethod(method.id));
}

function getPromotionColorMeta(
  promotionId: PromotionId,
  colors: AppRestyleTheme['colors'],
): [string, string] {
  switch (promotionId) {
    case 'top':
      return [colors.promotionIconTop, colors.promotionWashTop];
    case 'price':
      return [colors.promotionIconPrice, colors.promotionWashPrice];
    case 'color':
      return [colors.promotionIconHighlight, colors.promotionWashColor];
    case 'urgent':
      return [colors.promotionIconUrgent, colors.promotionWashUrgent];
    case 'reels':
      return [colors.promotionIconReels, colors.promotionWashReels];
    case 'autorenew':
    default:
      return [colors.promotionIconAutorenew, colors.promotionWashAutorenew];
  }
}

type UseAdvertisementActionsDeps = {
  onSelectStatusListItem?: (id: string) => void;
  onOpenInDevelopment?: (payload: { title: string; description: string }) => void;
  /** Редактирование из меню «⋯» — тот же вход, что и кнопка «Редактировать» на карточке. */
  onPressEditListing?: (adId: string) => void;
  onDidMutateList?: () => void;
  resolvePaidStatusCodesByAdId?: (adId: string) => string[] | null;
  /** i18n-ready label list for status modal (prepared in connected). */
  statusListItems?: AdvertisementStatusStatItem[];
};

export function useAdvertisementActions(deps: UseAdvertisementActionsDeps = {}) {
  const {
    onSelectStatusListItem: onSelectStatusListItemFromDeps,
    onOpenInDevelopment,
    onPressEditListing,
    onDidMutateList,
    resolvePaidStatusCodesByAdId,
    statusListItems: statusListItemsFromDeps,
  } = deps;
  const { colors } = useTheme<AppRestyleTheme>();
  const {
    walletBalance,
    actions: { applyPromotionPayment },
  } = useWallet();

  const engineRef = useRef<StateMachineEngine<
    AdvertisementActionsState,
    AdvertisementActionsEvent,
    AdvertisementActionsMachineContext
  > | null>(null);
  if (engineRef.current == null) {
    engineRef.current = new StateMachineEngine(
      advertisementActionsMachineSchema,
      createInitialAdvertisementActionsMachineContext(),
      {},
    );
  }
  const engine = engineRef.current;

  const subscribe = useCallback((onStoreChange: () => void) => engine.subscribe(onStoreChange), [engine]);
  const getMachineSnapshot = useCallback(() => engine.getSnapshot(), [engine]);
  const machineSnapshot = useSyncExternalStore(subscribe, getMachineSnapshot, getMachineSnapshot);

  const send = useCallback(
    (event: AdvertisementActionsEvent) => {
      engine.send(event);
    },
    [engine],
  );

  const { selectedAdId, selectedPromotionId, isAutoRenewEnabled, lastAutoRenewAction, paymentRedirectUrl } =
    machineSnapshot.context;

  const modalFlags = useMemo(
    () => advertisementMachineSnapshotToModalFlags(machineSnapshot),
    [machineSnapshot],
  );

  const hideActivePromotionsModal = useCallback(() => send('CLOSE_ACTIVE_PROMOTIONS'), [send]);
  const hideListingActionsModal = useCallback(() => send('CLOSE_LISTING_ACTIONS'), [send]);
  const hideDeactivateModal = useCallback(() => send('CLOSE_DEACTIVATE'), [send]);
  const hideStatusListModal = useCallback(() => send('CLOSE_STATUS_LIST'), [send]);
  const hidePaymentMethodModal = useCallback(() => send('CLOSE_PAYMENT_METHOD'), [send]);
  const hidePaymentRedirectModal = useCallback(() => send('CLOSE_PAYMENT_REDIRECT'), [send]);
  const hideAutoRenewSuccessModal = useCallback(() => send('CLOSE_AUTO_RENEW_SUCCESS'), [send]);
  const hideAutoRenewFailModal = useCallback(() => send('CLOSE_AUTO_RENEW_FAIL'), [send]);

  const onPressDelete = useCallback(
    (id: string) => {
      engine.mergeContext({ selectedAdId: id });
      send('OPEN_DEACTIVATE');
    },
    [engine, send],
  );
  const onPressMore = useCallback(
    (id: string) => {
      engine.mergeContext({ selectedAdId: id });
      send('OPEN_LISTING_ACTIONS');
    },
    [engine, send],
  );
  const onPressHeaderStatus = useCallback(() => send('OPEN_STATUS_LIST'), [send]);

  const getPaidStatusInfo = useCallback(
    (adId: string | null) => {
      if (!adId) return { raw: null, known: false };
      const codes = resolvePaidStatusCodesByAdId?.(adId) ?? null;
      const normalized = (codes ?? []).map((x) => String(x).trim()).filter(Boolean);
      if (!normalized.length) return { raw: null, known: false };
      const known = hasOnlyKnownPaidStatusCodes(normalized);
      return { raw: normalized.join(','), known };
    },
    [resolvePaidStatusCodesByAdId],
  );

  const activePromotionsItems = useMemo(() => {
    const codes = selectedAdId ? (resolvePaidStatusCodesByAdId?.(selectedAdId) ?? []) : [];
    const codeSet = new Set(codes.map((x) => String(x).trim()).filter(Boolean));

    const isActive = (promotionId: string) => {
      if (promotionId === 'top') return codeSet.has('TOP');
      if (promotionId === 'price') return codeSet.has('PRICE_HIGHLIGHT');
      if (promotionId === 'color') return codeSet.has('AD_HIGHLIGHT');
      if (promotionId === 'urgent') return codeSet.has('URGENT');
      if (promotionId === 'autorenew') return codeSet.has('AUTO_RENEW');
      return false;
    };

    const statusTextFor = (promotionId: string) => {
      if (codeSet.size === 0) return 'Не подключено';
      if (isActive(promotionId)) return 'Активно';
      return 'Не активно';
    };

    return PROMOTION_IDS.map((promotionId) => {
      const catalog = PROMOTION_CATALOG[promotionId];
      const price = catalog.price;
      const promotionColorMeta = getPromotionColorMeta(promotionId, colors);
      const disabled = !catalog.isAvailable;

      return {
        id: promotionId,
        title: catalog.title,
        amountText: `Пакет: ${formatSum(price)}${catalog.durationDays ? ` · ${catalog.durationDays} дн.` : ''}`,
        disabled,
        disabledOpacity: disabled ? 0.45 : undefined,
        dangerOutline: Boolean(catalog.dangerOutline),
        disabledReason: catalog.unavailableReason,
        statusText: statusTextFor(promotionId),
        statusColor: walletBalance < price ? colors.promotionStatusInsufficient : undefined,
        iconName: catalog.iconName,
        iconColor: promotionColorMeta[0],
        iconBg: promotionColorMeta[1],
      };
    });
  }, [colors, resolvePaidStatusCodesByAdId, selectedAdId, walletBalance]);
  const listingActionItems = useMemo<ListingActionItem[]>(
    () => [
      { id: 'edit', label: 'Редактировать', iconName: 'pencil.and.outline' },
      {
        id: 'autorenew',
        label: isAutoRenewEnabled ? 'Отключить автопродление' : 'Включить автопродление',
        iconName: 'arrow.triangle.2.circlepath',
      },
      { id: 'promotions', label: 'Активные продвижения', iconName: 'bolt' },
      { id: 'deactivate', label: 'Деактивировать', iconName: 'trash', destructive: true },
    ],
    [isAutoRenewEnabled],
  );
  const statusListItems = useMemo<AdvertisementStatusStatItem[]>(
    () =>
      statusListItemsFromDeps ?? [
        { id: 'all', label: 'Все объявления', count: 2, showCount: false },
        { id: 'active', label: 'Активные', count: 1, showCount: false },
        { id: 'draft', label: 'Неопубликованные', count: 0, showCount: false },
        { id: 'moderation', label: 'На модерации', count: 1, showCount: false },
        { id: 'archive', label: 'Архив', count: 0, showCount: false },
        { id: 'rejected', label: 'Отклонённые', count: 0, showCount: false },
        { id: 'blocked', label: 'Заблокированные', count: 0, showCount: false },
      ],
    [statusListItemsFromDeps],
  );
  const onSelectStatusListItem = useCallback(
    (_id: string) => {
      hideStatusListModal();
      onSelectStatusListItemFromDeps?.(_id);
    },
    [hideStatusListModal, onSelectStatusListItemFromDeps],
  );

  const defaultAdvertiseAmount = useMemo(() => {
    const candidate = PROMOTION_CATALOG.top.price;
    return Number.isFinite(candidate) ? candidate : 0;
  }, []);

  const advertisePayAmount = useMemo(() => {
    return PROMOTION_CATALOG[selectedPromotionId]?.price ?? defaultAdvertiseAmount;
  }, [defaultAdvertiseAmount, selectedPromotionId]);
  const paymentMethodModalMethods = useMemo<PaymentMethodItem[]>(() => {
    const baseMethods: PaymentMethodItem[] = [
      {
        id: 'wallet',
        title: 'Мой кошелек',
        description: walletBalance < advertisePayAmount ? 'Недостаточно средств' : undefined,
        disabled: walletBalance < advertisePayAmount,
        icon: renderPaymentMethodIcon('wallet'),
      },
      {
        id: 'payme',
        title: 'Payme',
        icon: renderPaymentMethodIcon('payme'),
      },
    ];
    return getAllowedPaymentMethodsForSurface('my-ads', baseMethods);
  }, [advertisePayAmount, walletBalance]);

  const onPressAdvertise = useCallback(
    (id: string) => {
      engine.mergeContext({ selectedAdId: id });
      const paidInfo = getPaidStatusInfo(id);
      if (paidInfo.raw && !paidInfo.known) {
        openInDevelopment(
          onOpenInDevelopment,
          `Неизвестный paidStatus из backend: ${paidInfo.raw}. Нужен маппинг paidStatus → UI-пакеты.`,
        );
        return;
      }
      send('SHOW_ACTIVE_PROMOTIONS');
    },
    [engine, getPaidStatusInfo, onOpenInDevelopment, send],
  );

  const runAutoRenew = useCallback(async () => {
    send('CLOSE_AUTO_RENEW_FAIL');

    const guardedAdId = withSelectedAdGuard(selectedAdId, onOpenInDevelopment, (adId) => adId);
    if (!guardedAdId) return;

    if (isAutoRenewEnabled) {
      openInDevelopment(onOpenInDevelopment, 'Отключение автопродления требует уточнения backend-контракта (toggle-off).');
      return;
    }
    const payAmount = PROMOTION_CATALOG.autorenew.price;
    const isSuccess = walletBalance >= payAmount;
    if (isSuccess) {
      await runWithCommandLock(
        (v) => engine.mergeContext({ commandInProgress: v }),
        async () => {
          try {
            await adsApi.bumpFree(guardedAdId);
            applyPromotionPayment({ methodId: 'wallet', payAmount, bonusEnabled: false });
            engine.mergeContext({
              isAutoRenewEnabled: true,
              lastAutoRenewAction: 'enable',
            });
            send('OPEN_AUTO_RENEW_SUCCESS');
            onDidMutateList?.();
          } catch (err) {
            const parsed = parseApiError(err, 'Не удалось включить автопродление');
            if (
              handleBackendNotReady(parsed, onOpenInDevelopment, 'Функция автопродления будет доступна после обновления сервера.')
            ) {
              return;
            }
            send('OPEN_AUTO_RENEW_FAIL');
          }
        },
      );
      return;
    }
    send('OPEN_AUTO_RENEW_FAIL');
  }, [
    applyPromotionPayment,
    engine,
    isAutoRenewEnabled,
    onDidMutateList,
    onOpenInDevelopment,
    selectedAdId,
    send,
    walletBalance,
  ]);

  const onSelectActivePromotion = useCallback(
    (promotionId: string) => {
      if (promotionId === 'reels' || !PROMOTION_CATALOG[promotionId as PromotionId]?.isAvailable) {
        hideActivePromotionsModal();
        openInDevelopment(onOpenInDevelopment, PROMOTION_CATALOG.reels.unavailableReason ?? 'Тариф Reels пока недоступен.');
        return;
      }
      if (!(promotionId in PROMOTION_CATALOG)) return;
      engine.mergeContext({ selectedPromotionId: promotionId as PromotionId });
      hideActivePromotionsModal();
      send('OPEN_PAYMENT_METHOD');
    },
    [engine, hideActivePromotionsModal, onOpenInDevelopment, send],
  );
  const onSelectListingAction = useCallback(
    (id: string) => {
      if (id === 'edit') {
        hideListingActionsModal();
        const adId = selectedAdId;
        if (adId && onPressEditListing) {
          onPressEditListing(adId);
          return;
        }
        onOpenInDevelopment?.({
          title: 'В разработке',
          description:
            'Редактирование объявлений будет подключено позже. Сейчас сохраняются только базовые действия (рекламирование/автопродление/архив).',
        });
        return;
      }
      if (id === 'promotions') {
        hideListingActionsModal();
        const paidInfo = getPaidStatusInfo(selectedAdId);
        if (paidInfo.raw && !paidInfo.known) {
          openInDevelopment(
            onOpenInDevelopment,
            `Неизвестный paidStatus из backend: ${paidInfo.raw}. Нужен маппинг paidStatus → UI-пакеты.`,
          );
          return;
        }
        send('SHOW_ACTIVE_PROMOTIONS');
        return;
      }
      if (id === 'deactivate') {
        hideListingActionsModal();
        send('OPEN_DEACTIVATE');
        return;
      }
      if (id === 'autorenew') {
        hideListingActionsModal();
        void runAutoRenew();
        return;
      }
      hideListingActionsModal();
    },
    [
      getPaidStatusInfo,
      hideListingActionsModal,
      onOpenInDevelopment,
      onPressEditListing,
      runAutoRenew,
      selectedAdId,
      send,
    ],
  );
  const onConfirmDeactivate = useCallback(async () => {
    hideDeactivateModal();

    const guardedAdId = withSelectedAdGuard(selectedAdId, onOpenInDevelopment, (adId) => adId);
    if (!guardedAdId) return;

    await runWithCommandLock(
      (v) => engine.mergeContext({ commandInProgress: v }),
      async () => {
        try {
          await adsApi.archiveAd(guardedAdId);
          onDidMutateList?.();
        } catch (err) {
          const parsed = parseApiError(err, 'Не удалось деактивировать объявление');
          if (handleBackendNotReady(parsed, onOpenInDevelopment, 'Функция деактивации будет доступна после обновления сервера.')) {
            return;
          }
          onOpenInDevelopment?.({
            title: 'Ошибка',
            description: parsed.message,
          });
        }
      },
    );
  }, [engine, hideDeactivateModal, onDidMutateList, onOpenInDevelopment, selectedAdId]);

  const onClosePaymentRedirectModal = useCallback(() => {
    hidePaymentRedirectModal();
    onDidMutateList?.();
  }, [hidePaymentRedirectModal, onDidMutateList]);

  const onPayAdvertise = useCallback(
    async (payload: PaymentMethodSubmitPayload) => {
      const guardedAdId = withSelectedAdGuard(selectedAdId, onOpenInDevelopment, (adId) => adId);
      if (!guardedAdId) return;

      const promotionId = String(selectedPromotionId) as PromotionId;
      const promotion = PROMOTION_CATALOG[promotionId];
      if (!promotion?.isAvailable || !promotion?.serviceCode || !promotion?.durationDays) {
        hidePaymentMethodModal();
        openInDevelopment(onOpenInDevelopment, promotion?.unavailableReason ?? 'Тариф недоступен.');
        return;
      }
      const promotionServiceCode = promotion.serviceCode;
      const promotionDurationDays = promotion.durationDays;

      const apiMethod = mapMyAdsUiPaymentMethodToApi(payload.methodId);
      if (!apiMethod || !isMyAdsAllowedPaymentMethod(payload.methodId)) {
        hidePaymentMethodModal();
        openInDevelopment(onOpenInDevelopment, 'Выбранный способ оплаты пока не поддерживается для продвижения.');
        return;
      }

      await runWithCommandLock(
        (v) => engine.mergeContext({ commandInProgress: v }),
        async () => {
          try {
            const promoteResult = await adsApi.promoteAd(guardedAdId, {
              method: apiMethod,
              services: [{ code: promotionServiceCode, durationDays: promotionDurationDays }],
              idempotencyKey: generateIdempotencyKey(),
              preferredCurrency: 'UZS',
            });

            if (apiMethod === 'INTERNAL') {
              applyPromotionPayment(payload);
            }

            hidePaymentMethodModal();
            if (apiMethod !== 'INTERNAL') {
              const redirect = promoteResult.redirectUrl?.trim();
              if (redirect) {
                engine.mergeContext({ paymentRedirectUrl: redirect });
                send('OPEN_PAYMENT_REDIRECT');
                return;
              }
            }
            onDidMutateList?.();
          } catch (err) {
            const parsed = parseApiError(err, 'Не удалось оплатить продвижение');
            if (parsed.message.includes('Некорректные тарифы продвижения')) {
              onOpenInDevelopment?.({
                title: 'Некорректные тарифы продвижения',
                description: `Проверьте backend-контракт для promotion: code=${promotionServiceCode}, durationDays=${promotionDurationDays}, method=${apiMethod}.`,
              });
              return;
            }
            if (handleBackendNotReady(parsed, onOpenInDevelopment, 'Оплата продвижения будет доступна после обновления сервера.')) {
              hidePaymentMethodModal();
              return;
            }
            onOpenInDevelopment?.({ title: 'Ошибка', description: parsed.message });
          }
        },
      );
    },
    [
      applyPromotionPayment,
      engine,
      hidePaymentMethodModal,
      onDidMutateList,
      onOpenInDevelopment,
      selectedAdId,
      selectedPromotionId,
      send,
    ],
  );

  const isCommandInProgress = machineSnapshot.context.commandInProgress;

  return {
    ...modalFlags,
    hideActivePromotionsModal,
    hideListingActionsModal,
    hideDeactivateModal,
    hideStatusListModal,
    hidePaymentMethodModal,
    paymentMethodModalMethods,
    paymentRedirectUrl,
    onClosePaymentRedirectModal,
    hideAutoRenewSuccessModal,
    autoRenewSuccessTitle:
      lastAutoRenewAction === 'disable' ? 'Автопродление отключено' : 'Автопродление включено',
    autoRenewSuccessDescription:
      lastAutoRenewAction === 'disable'
        ? 'Автопродление больше не будет применяться к объявлению'
        : 'Объявление будет продлеваться автоматически',
    hideAutoRenewFailModal,
    runAutoRenew,
    onPressDelete,
    onPressAdvertise,
    onPressMore,
    onPressHeaderStatus,
    activePromotionsItems,
    onSelectActivePromotion,
    listingActionItems,
    statusListItems,
    onSelectStatusListItem,
    onSelectListingAction,
    onConfirmDeactivate,
    advertisePayAmount,
    onPayAdvertise,
    isCommandInProgress,
    paymentGuard: isCommandInProgress ? () => ({ ok: false, reason: 'command-in-progress' }) : undefined,
  };
}
