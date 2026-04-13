import { createTheme } from '@shopify/restyle';
import { themes } from '@shopify/polaris-tokens';

import { remTokenToPx } from './remTokenToPx';

/** Тёмный глиф на светлых «плитках» шапки (назад / экшены) — всегда light-mobile text, в т.ч. в dark scheme. */
const polarisLightMobileText = themes['light-mobile'].color['color-text'];

type PolarisThemeSlice = {
  color: (typeof themes)['light']['color'];
  space: (typeof themes)['light']['space'];
};

/**
 * Семантическая тема приложения (Crystal): маппинг Polaris → ключи Restyle.
 * Light: `light-mobile`; dark: `dark-experimental` (Polaris v9).
 * `scheme` — для пары ключей, где light/dark слайсы Polaris дают разный смысл (канвас шапки/таббара).
 */
function buildAppRestyleTheme(slice: PolarisThemeSlice, scheme: 'light' | 'dark') {
  const c = slice.color;
  const s = slice.space;

  /** Figma CTA palette — один источник для `figma*` и для барных CTA на деталях объявления (RF-C3c). */
  const figmaCta = {
    basePrimary: '#4CB1F3',
    basePrimaryPressed: '#027BD5',
    systemSuccess: '#6EC684',
    systemSuccessPressed: '#2CAE4C',
    textPrimary: '#232325',
    textInverse: '#FFFFFF',
  } as const;

  return createTheme({
    colors: {
      body: c['color-text'],
      backgroundRegular: c['color-bg'],
      backgroundSubdued: c['color-bg-surface-secondary'],
      backgroundSurface: c['color-bg-surface'],
      foregroundRegular: c['color-text'],
      foregroundOff: c['color-text-secondary'],
      foregroundSubdued: c['color-text-secondary'],
      foregroundContrasting: c['color-text-brand-on-bg-fill'],
      foregroundSuccess: c['color-text-success'],
      highlightPrimary: c['color-text-link'],
      highlightPrimaryDisabled: c['color-text-disabled'],
      buttonBackgroundPlain: c['color-bg-fill-secondary'],
      errorPrimary: c['color-text-critical'],
      iconBackgroundDark: c['color-bg-surface-inverse'],
      borderSubtle: c['color-border'],
      /** App shell — header / listing (RF-C3a) */
      headerListingCanvasBg:
        scheme === 'light' ? c['color-bg-surface-secondary'] : c['color-bg'],
      headerDefaultShellBg: c['color-bg-surface'],
      headerChromeSeparator: c['color-border-secondary'],
      headerSearchFieldBg: c['color-bg-fill-secondary'],
      headerListingBackPlate:
        scheme === 'light' ? c['color-bg-surface'] : c['color-bg-surface-secondary-active'],
      headerChromeGlyphOnPill: polarisLightMobileText,
      /** App header action badge (dot/count) */
      headerActionBadgeBg: c['color-bg-fill-critical'],
      headerActionBadgeText: c['color-text-critical-on-bg-fill'],
      /** Border ring for small dot badge on light surfaces */
      headerActionBadgeDotBorder: c['color-border-secondary'],
      /** Bottom tabs bar */
      tabBarCanvasBg: scheme === 'light' ? c['color-bg-surface'] : c['color-bg'],
      /** В dark на «мыльной» подложке активного таба контрастнее link, чем общий `color-text`. */
      tabIconActive: c['color-text-link'],
      tabMutedForeground: c['color-text-secondary'],
      tabBarBorder: c['color-border-secondary'],
      tabActiveWash: c['color-bg-fill-info-secondary'],
      tabCtaOuter: c['color-bg-surface'],
      tabCtaInner: c['color-bg-fill-success'],
      /** Глиф «+» на зелёном CTA таббара */
      tabCtaGlyph: c['color-text-success-on-bg-fill'],
      tabBadgeDot: c['color-bg-fill-critical'],
      /** Legal footer / маркетинговый подвал */
      /** Склейка с основным канвасом (Policy/Contacts), без «светлой полосы» в dark. */
      legalFooterCanvasBg: c['color-bg'],
      legalFooterBodyText: c['color-text'],
      legalFooterLinkText: c['color-text-link'],
      /** @deprecated используйте legalFooterBodyText / legalFooterLinkText */
      legalFooterMutedText: c['color-text-secondary'],
      /** Круг под соц-иконками в подвале */
      legalFooterSocialIconBg: c['color-bg-surface'],
      /** Home — featured promo offer card (RF-C3b) */
      homeOfferFeaturedSurface: c['color-bg-fill-info-secondary'],
      homeOfferFeaturedBadgeBg: c['color-bg-fill-info'],
      homeOfferFeaturedBadgeText: c['color-text-info'],
      homeOfferFeaturedBadgeBorder: c['color-border-secondary'],
      homeOfferFeaturedHeadline: c['color-text'],
      homeOfferFeaturedSubtitle: c['color-text-secondary'],
      homeOfferFeaturedCtaBg: c['color-bg-fill-info'],
      homeOfferFeaturedCtaText: c['color-text-info'],
      homeOfferFeaturedCtaBorder: c['color-border-secondary'],
      /** Home — grid offer card */
      homeOfferGridSurface: scheme === 'light' ? c['color-bg-surface'] : c['color-bg-fill-secondary'],
      /** Текст на жёлтой/светлой плашке цены в сетке — тёмный «чернильный», не инвертируется с темой. */
      homeOfferGridPricePillInk: '#232325',
      homeOfferGridImagePlaceholderBg: c['color-bg-fill-tertiary'],
      homeOfferGridImageBorder: c['color-border'],
      /** Home — accordion carousel thumb */
      homeAccordionThumbSurface: c['color-bg-surface'],
      homeAccordionThumbBorder: c['color-border'],
      /** Listing details — объявление (RF-C3c) */
      listingDetailsScreenCanvas:
        scheme === 'light' ? c['color-bg-surface-secondary'] : c['color-bg'],
      listingDetailsSurface: c['color-bg-surface'],
      listingDetailsTextPrimary: c['color-text'],
      listingDetailsTextSecondary: c['color-text-secondary'],
      listingDetailsTextMeta: c['color-text-secondary'],
      listingDetailsBorderHairline: c['color-border'],
      listingDetailsBorderFaint: c['color-border-secondary'],
      listingDetailsHeroImageBorder: c['color-border'],
      listingDetailsPagerDot: c['color-bg-fill-tertiary'],
      listingDetailsPagerDotActive: c['color-text-secondary'],
      listingDetailsTagPillBg: c['color-bg-fill-tertiary'],
      listingDetailsTagPillText: c['color-text-secondary'],
      listingDetailsCtaCallBg: figmaCta.systemSuccess,
      listingDetailsCtaCallBgPressed: figmaCta.systemSuccessPressed,
      /** Тёмный текст на зелёном — WCAG AA (белый на этом зелёном ниже 3:1). */
      listingDetailsCtaCallLabel: figmaCta.textPrimary,
      listingDetailsCtaChatBg: figmaCta.basePrimary,
      listingDetailsCtaChatBgPressed: figmaCta.basePrimaryPressed,
      listingDetailsCtaChatLabel: figmaCta.textPrimary,
      listingDetailsInputSurface: c['color-bg-fill-secondary'],
      /** В dark «inverse» часто совпадает с канвасом — чипы не видны; tertiary + основной текст читабельнее. */
      listingDetailsQuickChipBg:
        scheme === 'dark' ? c['color-bg-fill-tertiary'] : c['color-bg-fill-inverse'],
      listingDetailsQuickChipLabel: scheme === 'dark' ? c['color-text'] : c['color-text-inverse'],
      listingDetailsReportRowBg: c['color-bg-fill-secondary'],
      listingDetailsPlaceholder: c['color-text-secondary'],
      listingDetailsSendIconActive: c['color-text-link'],
      listingDetailsSendIconMuted: c['color-text-disabled'],
      listingDetailsReportIcon: c['color-text-secondary'],
      listingDetailsLink: c['color-text-link'],
      /** Строка «N отзывов» (интерактив, без обязательного link-blue). */
      listingDetailsReviewsInteractiveLabel: c['color-text'],
      /** CTA «Оставить отзыв» — основной текст на вторичной подложке. */
      listingDetailsLeaveReviewCtaLabel: c['color-text'],
      listingDetailsSimilarImagePlaceholder: c['color-bg-fill-tertiary'],
      listingDetailsAvatarFallbackBg: c['color-bg-fill-inverse'],
      listingDetailsAvatarFallbackText: c['color-text-inverse'],
      listingDetailsAvatarImagePlaceholderBg: c['color-bg-fill-inverse'],
      listingDetailsDecorativeIconStroke: c['color-text-secondary'],
      listingDetailsStarOn: c['color-bg-fill-caution'],
      /** Пустые звёзды при отсутствии рейтинга — не critical (лучше контраст на тёмном фоне). */
      listingDetailsStarEmpty: c['color-text-secondary'],
      /** Незаполненные звёзды при наличии рейтинга — вторичный текст, не critical (см. ADR 2026-04-11). */
      listingDetailsStarOff: c['color-text-secondary'],
      /** Modal / bottom sheet chrome (Crystal Phase E) */
      modalRowMutedBg: c['color-bg-fill-secondary'],
      modalRowPressedBg: c['color-bg-fill-tertiary'],
      modalRowSelectedWash: c['color-bg-fill-info-secondary'],
      modalTitleText: c['color-text'],
      modalSubtitleText: c['color-text-secondary'],
      modalBodyText: c['color-text'],
      modalDestructiveText: c['color-text-critical'],
      modalLinkText: c['color-text-link'],
      modalMutedText: c['color-text-disabled'],
      modalIconDefault: c['color-text'],
      modalIconSecondary: c['color-text-secondary'],
      modalIconDestructive: c['color-text-critical'],
      modalIconLink: c['color-text-link'],
      modalIconDisabled: c['color-text-disabled'],
      modalSearchInputBg: c['color-bg-fill-secondary'],
      modalSearchInputText: c['color-text'],
      modalSearchPlaceholder: c['color-text-secondary'],
      /**
       * В dark Polaris `color-bg-surface-secondary` = светло-серый (#F7F7F7) — для bottom sheet это «белая» модалка.
       * Канвас шита совпадает с `modalWrapperSheetBg` (приподнятая surface), как в эталонной сортировке.
       */
      modalSheetCanvasBg:
        scheme === 'dark' ? c['color-bg-surface'] : c['color-bg-surface-secondary'],
      modalListSectionLabel: c['color-text-secondary'],
      modalInlineSurface: c['color-bg-fill-tertiary'],
      modalSectionSeparatorBg: c['color-bg-fill-secondary'],
      modalButtonPrimaryBg: c['color-bg-fill-inverse'],
      modalButtonSecondaryBg: c['color-bg-fill-secondary'],
      modalButtonDestructiveBg: c['color-bg-fill-critical'],
      modalButtonPrimaryLabel: c['color-text-inverse'],
      modalButtonSecondaryLabel: c['color-text'],
      modalButtonDestructiveLabel: c['color-text-inverse'],
      modalButtonGhostLabel: c['color-text'],
      modalPromoHeadline: c['color-text'],
      modalPromoSubline: c['color-text-secondary'],
      modalMetaMuted: c['color-text-secondary'],
      modalStatusIconPositive: c['color-text-success'],
      modalEmailLink: c['color-text-link'],
      /** Modal text field (ReviewReply, etc.) */
      modalTextFieldLabel: c['color-text'],
      modalTextFieldInputBg: c['color-bg-fill-secondary'],
      modalTextFieldInputText: c['color-text'],
      modalTextFieldPlaceholder: c['color-text-secondary'],
      modalTextFieldCounter: c['color-text-secondary'],
      modalDividerLine: c['color-border-secondary'],
      modalWrapperTitle: c['color-text'],
      modalWrapperDescription: c['color-text-secondary'],
      modalWrapperRowDivider: c['color-border-secondary'],
      modalWrapperSheetBg: c['color-bg-surface'],
      modalWrapperOverlayScrim: scheme === 'dark' ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.32)',
      modalWrapperBackdropTint: scheme === 'dark' ? 'rgba(0,0,0,0.025)' : 'rgba(0,0,0,0.02)',
      /** Payment / wallet sheet (shared with E2) */
      paymentSheetBorder: c['color-border-secondary'],
      paymentSheetSurface: c['color-bg-surface'],
      paymentRowBorderActive: c['color-text-link'],
      paymentRowBorderSuccess: c['color-border-success'],
      paymentRowBgSelected: c['color-bg-fill-success-secondary'],
      paymentPrimaryText: c['color-text'],
      paymentSecondaryText: c['color-text-secondary'],
      paymentCtaBg: c['color-bg-fill-success'],
      paymentCtaLabel: c['color-text-success-on-bg-fill'],
      /** Wallet top-up (E2) */
      walletAmountChipBorder: c['color-border-secondary'],
      /** В dark `fill-secondary` почти сливается с карточкой `color-bg-surface` — «колодец» для ввода/чипа. */
      walletAmountChipBg:
        scheme === 'dark' ? c['color-bg-fill-active'] : c['color-bg-fill-secondary'],
      walletAmountChipText: scheme === 'dark' ? c['color-text'] : c['color-text-secondary'],
      walletMethodRowBorder: c['color-border'],
      walletMethodRowBg:
        scheme === 'dark' ? c['color-bg-fill-active'] : c['color-bg-fill-secondary'],
      walletMethodRowBorderSelected: c['color-border-success'],
      walletMethodRowBgSelected: c['color-bg-fill-secondary'],
      walletMethodTitle: c['color-text'],
      walletRadioOuterBorder: c['color-border-secondary'],
      walletRadioSurface: c['color-bg-surface'],
      walletRadioBorderSelected: c['color-border-success'],
      walletRadioInnerSelected: c['color-bg-fill-success'],
      walletBalanceCardBg: c['color-bg-fill-info'],
      walletBalanceLabelOnCard: 'rgba(255,255,255,0.92)',
      walletBalanceValueOnCard: c['color-text-info-on-bg-fill'],
      walletBonusPillBg: c['color-bg-surface'],
      walletBonusPillText: c['color-text-secondary'],
      /** В dark Polaris `surface-secondary` = #F7F7F7 — гибрид за тёмными карточками. */
      walletTopUpScreenCanvas:
        scheme === 'dark' ? c['color-bg'] : c['color-bg-surface-secondary'],
      walletTopUpSectionCardBg: c['color-bg-surface'],
      walletTopUpSectionTitle: c['color-text'],
      walletTopUpAmountFieldBg:
        scheme === 'dark' ? c['color-bg-fill-active'] : c['color-bg-fill-secondary'],
      walletTopUpAmountFieldBorder: c['color-border-secondary'],
      walletTopUpAmountInput: c['color-text'],
      walletTopUpAmountSuffix: c['color-text-secondary'],
      walletTopUpFooterSurface: c['color-bg-surface'],
      walletTopUpTotalLabel: c['color-text-secondary'],
      walletTopUpTotalValue: c['color-text'],
      walletTopUpPrimaryCtaBg: c['color-bg-fill-success-secondary'],
      walletTopUpPrimaryCtaLabel: c['color-text-success-on-bg-fill'],
      walletTopUpBonusHintBg:
        scheme === 'dark' ? c['color-bg-fill-active'] : c['color-bg-fill-secondary'],
      walletTopUpBonusHintText: c['color-text'],
      walletStepBadgeBg: c['color-bg-fill-info-secondary'],
      walletStepBadgeText: c['color-text-secondary'],
      walletTopUpLoadingSpinner: c['color-text-success'],
      /** Chats list row (E3) */
      chatListScreenCanvas:
        scheme === 'light' ? c['color-bg-surface-secondary'] : c['color-bg'],
      chatListRowBg: c['color-bg-surface'],
      chatAvatarPersonBg: c['color-bg-fill-secondary'],
      chatAvatarFemaleBg: c['color-bg-fill-info-secondary'],
      chatAvatarSupportBg: c['color-bg-fill-info'],
      chatAvatarGlyphMuted: c['color-text-secondary'],
      chatAvatarGlyphAccent: c['color-text-info'],
      chatAvatarLetterOnBrand: c['color-text-info-on-bg-fill'],
      chatListTitle: c['color-text'],
      chatListTime: c['color-text-secondary'],
      chatListProduct: c['color-text'],
      chatListPreview: c['color-text-secondary'],
      chatThumbPlaceholderBg: c['color-bg-fill-tertiary'],
      chatReadReceiptTint: c['color-text-success'],
      chatUnreadBadgeBg: c['color-bg-fill-success'],
      chatUnreadBadgeText: c['color-text-success-on-bg-fill'],
      chatPinTint: c['color-text-secondary'],
      /** Chat dialog thread */
      chatDialogScreenCanvas:
        scheme === 'light' ? c['color-bg-fill-info-secondary'] : c['color-bg'],
      chatDialogDayChipBg: c['color-bg-fill-info'],
      chatDialogDayChipText: c['color-text-info-on-bg-fill'],
      chatDialogBubbleIncoming: c['color-bg-surface'],
      chatDialogBubbleOutgoing: c['color-bg-fill-info-secondary'],
      chatDialogMessageText: c['color-text'],
      /** Текст на светлой «исходящей» плашке (info wash) в dark — не color-text. */
      chatDialogOutgoingOnInfoWashText: scheme === 'dark' ? figmaCta.textPrimary : c['color-text'],
      chatDialogMetaTime: c['color-text-secondary'],
      chatDialogInputBarBg: c['color-bg-surface'],
      chatDialogInputPlaceholder: c['color-text-secondary'],
      chatDialogToolbarIcon: c['color-text-secondary'],
      chatDialogSendIconTint: c['color-text-info'],
      chatDialogReceiptIconTint: c['color-text-secondary'],
      /** Chats hub — filter row */
      chatsHubFilterSurface: c['color-bg-surface'],
      chatsHubFilterText: c['color-text'],
      chatsHubChromeIcon: c['color-text-secondary'],
      /** Support card on chats list — horizontal gradient (Figma) */
      chatSupportCardBg: c['color-bg-fill-info-secondary'],
      chatSupportCardGradientStart: '#F5E0C1',
      chatSupportCardGradientEnd: '#91CAF2',
      chatSupportCardBorder: '#91CAF2',
      chatSupportIconCircleBg: c['color-bg-surface'],
      chatSupportHeadsetTint: c['color-text-success'],
      chatSupportTitle: c['color-text'],
      chatSupportSubtitle: c['color-text-secondary'],
      /** Auth / stub screens (SignIn, CreateListing) */
      authStubCtaBg: c['color-bg-fill-info'],
      authStubCtaLabel: c['color-text-inverse'],

      /** UI Kit — CTA buttons (semantic) */
      ctaPrimaryBg: c['color-bg-fill-info'],
      ctaPrimaryBgPressed: c['color-bg-fill-info-secondary'],
      ctaPrimaryBgDisabled: c['color-bg-fill-secondary'],
      ctaPrimaryLabel: c['color-text-info-on-bg-fill'],
      ctaPrimaryLabelDisabled: c['color-text-disabled'],

      ctaSecondaryBg: c['color-bg-fill-secondary'],
      ctaSecondaryBgPressed: c['color-bg-fill-tertiary'],
      ctaSecondaryBgDisabled: c['color-bg-fill-secondary'],
      ctaSecondaryLabel: c['color-text'],
      ctaSecondaryLabelDisabled: c['color-text-disabled'],

      ctaGhostBg: 'transparent',
      ctaGhostBgPressed: c['color-bg-fill-transparent-secondary'],
      ctaGhostBgDisabled: 'transparent',
      ctaGhostLabel: c['color-text-link'],
      ctaGhostLabelDisabled: c['color-text-disabled'],

      ctaDestructiveBg: c['color-bg-fill-critical'],
      ctaDestructiveBgPressed: c['color-bg-fill-critical-secondary'],
      ctaDestructiveBgDisabled: c['color-bg-fill-secondary'],
      ctaDestructiveLabel: c['color-text-critical-on-bg-fill'],
      ctaDestructiveLabelDisabled: c['color-text-disabled'],

      ctaSuccessBg: c['color-bg-fill-success'],
      ctaSuccessBgPressed: c['color-bg-fill-success-secondary'],
      ctaSuccessBgDisabled: c['color-bg-fill-secondary'],
      ctaSuccessLabel: c['color-text-success-on-bg-fill'],
      ctaSuccessLabelDisabled: c['color-text-disabled'],

      /**
       * UI Kit — Button palette (Figma reference).
       * Эти значения нужны, чтобы покрыть все существующие кнопки из дизайн-листа одним каталогом.
       * Держим их в теме, чтобы в компонентах не было hex/rgba.
       */
      figmaBasePrimary: figmaCta.basePrimary,
      figmaBasePrimaryPressed: figmaCta.basePrimaryPressed,
      figmaSystemSuccess: figmaCta.systemSuccess,
      figmaSystemSuccessPressed: figmaCta.systemSuccessPressed,
      figmaSystemError: '#DA354D',
      figmaSystemDangerPressedBg: '#B42539',
      figmaTextPrimary: figmaCta.textPrimary,
      figmaTextSecondary: '#45484B',
      figmaTextTertiary: '#969DA3',
      figmaTextInverse: figmaCta.textInverse,
      figmaBgTertiary: '#F4F4F4',
      figmaSystemNeutralPressedBg: '#E4E4E4',
      figmaPrimarySubtleBg: 'rgba(76, 177, 243, 0.10)',
      figmaPrimarySubtlePressedBg: 'rgba(2, 123, 213, 0.10)',
      figmaDangerSubtleBg: 'rgba(218, 53, 77, 0.05)',
      figmaDangerSubtlePressedBg: 'rgba(218, 53, 77, 0.10)',
      figmaNeutralSolidDisabledBg: 'rgba(69, 72, 75, 0.30)',
      figmaLoaderTrackOnSolidInverse: 'rgba(255, 255, 255, 0.40)',
      figmaLoaderTrackOnSolidNeutral: 'rgba(69, 72, 75, 0.30)',
      figmaLoaderTrackOnSubtlePrimary: 'rgba(76, 177, 243, 0.40)',
      figmaLoaderTrackOnSubtleDanger: 'rgba(218, 53, 77, 0.30)',
      /** Demo modal separator */
      demoModalSeparatorLine: c['color-border-secondary'],
      /** Advertisement hub / listing cards (E4) */
      advertisementListItemTitleAccent: c['color-text-link'],
      advertisementListItemPrice: c['color-text'],
      advertisementListItemSecondary: c['color-text-secondary'],
      advertisementListItemStatusCopy: c['color-text'],
      advertisementListItemHintBorder: c['color-border-secondary'],
      advertisementListStatusIconStroke: c['color-text-secondary'],
      advertisementCardSurface: c['color-bg-surface'],
      advertisementCardImagePlaceholder: c['color-bg-fill-tertiary'],
      advertisementModerationBadgeBg: c['color-bg-fill-secondary'],
      advertisementModerationBadgeText: c['color-text-secondary'],
      advertisementPromoteCtaBg: c['color-bg-fill-success'],
      advertisementPromoteCtaGlyph: c['color-text-success-on-bg-fill'],
      advertisementPromoteCtaLabel: c['color-text-success-on-bg-fill'],
      advertisementSecondaryBarBg: c['color-bg-fill-secondary'],
      advertisementSecondaryBarText: c['color-text-secondary'],
      advertisementCardActionGlyph: c['color-text-secondary'],
      advertisementFilterSurface: c['color-bg-surface'],
      /** Active promotions modal rows — семантика, не «как в Figma pixel-perfect» */
      promotionStatusInsufficient: c['color-text-critical'],
      promotionStatusCaution: c['color-text-caution'],
      promotionStatusMuted: c['color-text-secondary'],
      promotionIconTop: c['color-text-success'],
      promotionIconPrice: c['color-text-caution'],
      promotionIconHighlight: figmaCta.systemSuccess,
      promotionIconUrgent: c['color-text-caution'],
      promotionIconReels: c['color-text-critical'],
      promotionIconAutorenew: c['color-text-link'],
      promotionWashTop: c['color-bg-fill-success-secondary'],
      promotionWashPrice: c['color-bg-fill-caution-secondary'],
      promotionWashColor: c['color-bg-fill-info-secondary'],
      promotionWashUrgent: c['color-bg-fill-caution-secondary'],
      promotionWashReels: c['color-bg-fill-critical-secondary'],
      promotionWashAutorenew: c['color-bg-fill-secondary'],
      advertisementStatusBadgeActive: c['color-text-success'],
      advertisementStatusBadgeModeration: c['color-text-secondary'],
      /** Listing row / header / filter (E4) */
      advertisementScreenCanvas:
        scheme === 'light' ? c['color-bg-surface-secondary'] : c['color-bg'],
      advertisementListingStatGlyph: c['color-icon-secondary'],
      advertisementStatusHintLeftBorder: c['color-border-secondary'],
      advertisementThumbCornerModeration: c['color-bg-fill-inverse'],
      advertisementThumbBadgeActive: c['color-bg-fill-success'],
      advertisementThumbBadgeText: c['color-text-brand-on-bg-fill'],
      advertisementHeaderTitle: c['color-text'],
      advertisementHeaderIconPrimary: c['color-text'],
      advertisementHeaderIconSecondary: c['color-text-secondary'],
      advertisementHeaderCartBadgeBg: c['color-bg-fill-critical'],
      advertisementHeaderCartBadgeLabel: c['color-text-critical-on-bg-fill'],
      advertisementFilterHairlineBorder: c['color-border'],
      /** CategoryFilters — accordion / processor / price rows (Crystal E6 residual) */
      categoryFilterSectionBorder: c['color-border-secondary'],
      categoryFilterPrimaryText: c['color-text'],
      categoryFilterSecondaryText: c['color-text-secondary'],
      categoryFilterChevronTint: c['color-icon-secondary'],
      categoryFilterFieldSurface: c['color-bg-surface'],
      advertisementCardMediaOverlay: c['color-bg-fill-transparent-secondary'],
      /** Listing action rows (advertisement list item) */
      listingModerationActionTrayBg: c['color-bg-fill-secondary'],
      /** Settings / notifications / profile hub (E5) */
      settingsScreenCanvas:
        scheme === 'light' ? c['color-bg-surface-secondary'] : c['color-bg'],
      settingsCardSurface: scheme === 'light' ? c['color-bg-surface'] : c['color-bg-fill-secondary'],
      settingsCardBorder: c['color-border'],
      settingsRowSeparator: c['color-border-secondary'],
      notificationCardSurface: c['color-bg-surface'],
      notificationCardShadow: c['color-bg-inverse'],
      notificationTitle: c['color-text'],
      notificationMeta: c['color-text-secondary'],
      notificationSectionLabel: c['color-text-secondary'],
      notificationBadgeRing: c['color-bg-surface'],
      notificationUnreadDot: c['color-text-success'],
      notificationFeedTrayNeutral: c['color-bg-fill-secondary'],
      notificationFeedHeartIcon: c['color-text-critical'],
      notificationFeedBadgeBg: c['color-bg-fill-critical'],
      notificationFeedBadgeGlyph: c['color-text-critical-on-bg-fill'],
      notificationFeedInfoIcon: c['color-text-info'],
      notificationFeedInfoWash: c['color-bg-fill-info-secondary'],
      notificationFeedWarningIcon: c['color-text-warning'],
      notificationFeedWarningWash: c['color-bg-fill-warning-secondary'],
      notificationFeedSuccessIcon: c['color-text-success'],
      notificationFeedSuccessWash: c['color-bg-fill-success-secondary'],
      notificationFeedCriticalWash: c['color-bg-fill-critical-secondary'],
      notificationFeedCautionIcon: c['color-text-caution'],
      notificationFeedCautionWash: c['color-bg-fill-caution-secondary'],
      notificationToggleTrackOn: c['color-bg-fill-success'],
      notificationToggleTrackOff: c['color-bg-fill-transparent-secondary'],
      notificationToggleThumb: c['color-bg-surface'],
      profileAvatarCameraBg: c['color-bg-fill-info'],
      profileAvatarCameraRing: c['color-bg-surface-secondary'],
      profileNameOnCanvas: c['color-text'],
      profileRatingStarFilled: c['color-text-caution'],
      profileRatingStarEmpty: c['color-bg-fill-tertiary'],
      profileRatingValue: c['color-text'],
      profileReviewsMuted: c['color-text-secondary'],
      avatarUploadSlotBg: c['color-bg-fill-secondary'],
      avatarUploadRing: c['color-border-secondary'],
      avatarUploadOverlayWash:
        scheme === 'light' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(0, 0, 0, 0.6)',
      settingsFormCheckboxLabel: c['color-text-secondary'],
      /** Read-only phone row accent (requisites / settings forms) */
      settingsPhoneAccentBar: c['color-bg-fill-success'],
      /** Avatar source-picker modal + loading scrim */
      avatarUploadOverlayCircle: c['color-bg-fill-info'],
      avatarUploadOverlayCircleStroke: c['color-bg-surface-secondary'],
      avatarUploadOverlayIcon: c['color-text-info-on-bg-fill'],
      avatarUploadPickerBackdrop:
        scheme === 'dark' ? 'rgba(0, 0, 0, 0.55)' : 'rgba(0, 0, 0, 0.18)',
      avatarUploadPickerCard: c['color-bg-fill-secondary'],
      avatarUploadPickerLink: c['color-text-link'],
      avatarUploadPickerRow: c['color-bg-surface'],
      avatarUploadImageLoadingScrim: 'rgba(0, 0, 0, 0.18)',
      /** CategoryFiltersMapPicker chrome (E6) */
      mapPickerChromeSurface: c['color-bg-surface'],
      mapPickerChromeSurfaceStrong:
        scheme === 'light' ? 'rgba(255,255,255,0.96)' : c['color-bg-fill-secondary'],
      mapPickerChromeSurfaceMuted:
        scheme === 'light' ? 'rgba(255,255,255,0.9)' : c['color-bg-fill-secondary'],
      mapPickerChromeBorder: c['color-border'],
      mapPickerChromeBorderSubtle: c['color-border-secondary'],
      mapPickerChromeBackdrop:
        scheme === 'light' ? 'rgba(0,0,0,0.35)' : 'rgba(0,0,0,0.55)',
      mapPickerTextPrimary: c['color-text'],
      mapPickerTextSecondary: c['color-text-secondary'],
      mapPickerTextMuted: c['color-text-disabled'],
      mapPickerAccentPrimary: c['color-text-link'],
      mapPickerAccentDanger: c['color-bg-fill-critical'],
      mapPickerAccentDangerOn: c['color-text-critical-on-bg-fill'],
      mapPickerMarkerFill: c['color-bg-fill-critical'],
      mapPickerMarkerStroke: c['color-bg-surface'],
      mapPickerMarkerGlyph: c['color-text-critical-on-bg-fill'],
      /** Marketing/Home blocks (E7) */
      marketingAboutSurface: c['color-bg-fill-success-secondary'],
      marketingAboutPillBg: c['color-bg-fill-secondary'],
      marketingAboutCtaBg: c['color-bg-fill-success'],
      marketingAboutCtaLabel: c['color-text-success-on-bg-fill'],
      marketingMapSurface: c['color-bg-fill-info-secondary'],
      marketingMapOverlayTint: c['color-bg-fill-transparent-secondary'],
      marketingMapCaptionBg: c['color-bg-fill-secondary'],
      marketingMapCaptionBorder: c['color-border'],
      marketingMapCaptionText: c['color-text'],
      marketingDownloadSurface: c['color-bg-fill-info-secondary'],
      marketingDownloadSubtitle: c['color-text-secondary'],
      marketingDownloadStoreBg: c['color-bg-fill-secondary'],
      /** Контакты — карточка строки (не #fff в dark; подпись/значение из палитры текста). */
      marketingContactsCardBg: c['color-bg-surface'],
      marketingContactsLabel: c['color-text-secondary'],
      marketingContactsValue: c['color-text'],
      marketingRequisitesRowEven: c['color-bg-fill-secondary'],
      marketingRequisitesRowOdd: c['color-bg-fill-tertiary'],
      marketingRequisitesLabel: c['color-text-secondary'],
      marketingRequisitesValue: c['color-text'],
      marketingValuesSubtitle: c['color-text-secondary'],
      marketingValuesSymbolTint: c['color-icon-secondary'],
      marketingValuesDescription: c['color-text'],
      /** Static info / legal adjacent screens (Crystal E-M3) */
      staticInfoScreenCanvas: c['color-bg-surface'],
      staticInfoTextPrimary: c['color-text'],
      staticInfoTextSecondary: c['color-text-secondary'],
      staticInfoTextMuted: c['color-text-secondary'],
      staticInfoBackButtonBg: c['color-bg-fill-secondary'],
      staticInfoLink: c['color-text-link'],
      howToOrderInfoNoteWash: c['color-bg-fill-success-secondary'],
      howToOrderInfoNoteAccent: c['color-bg-fill-success'],
      howToOrderInfoNoteText: c['color-text-success'],
      howToOrderSupportCardWash: c['color-bg-fill-info-secondary'],
      /** CreateListing — шаг 0 (фон под капсулами «Категория / Подкатегория / Уточнение») */
      listingWizardStep0Canvas:
        scheme === 'light' ? c['color-bg-surface-secondary'] : c['color-bg'],
      /** Payments — history list + transaction rows (SC-M9) */
      paymentsScreenCanvas:
        scheme === 'light' ? c['color-bg-surface-secondary'] : c['color-bg'],
      paymentsTransactionAmountPositive: c['color-text-success'],
      paymentsTransactionAmountNegative: c['color-text-critical'],
      paymentHistoryCardSurface: c['color-bg-surface'],
      paymentHistoryCardBorderSubtle: c['color-border-secondary'],
      paymentHistoryTitle: c['color-text'],
      paymentHistoryAmountDefault: c['color-text'],
      paymentHistoryBalance: c['color-text-secondary'],
      paymentHistoryDetailsLink: c['color-text-link'],
      paymentHistoryValidUntil: c['color-text-secondary'],
      paymentHistoryMeta: c['color-text-secondary'],
      /** Favorites — saved search + cards (SC-M9) */
      favoritesRowDivider: c['color-border-secondary'],
      favoritesMutedGlyph: c['color-icon-secondary'],
      favoritesSavedSearchChipSuccessBg: c['color-bg-fill-success-secondary'],
      favoritesSavedSearchChipMutedBg: c['color-bg-fill-secondary'],
      favoritesSavedSearchChipSuccessText: c['color-text-success'],
      favoritesSavedSearchChipMutedText: c['color-text-secondary'],
      favoritesSavedSearchRemoveIcon: c['color-text-critical'],
      favoritesSavedSearchEmailIcon: c['color-text-success'],
      favoriteHeartLiked: c['color-text-critical'],
      /** Контур «сердца» в хедере деталей (не в избранном); семантика текста для контраста на карточке. */
      favoriteHeartHeaderOutline: c['color-text'],
      favoriteMetaSecondary: c['color-text-secondary'],
      /** CategoryFilters — shared field molecules (SC-M9) */
      categoryFilterSelectLabel: c['color-text'],
      categoryFilterSelectValue: c['color-text'],
      categoryFilterSelectFieldBg: c['color-bg-surface'],
      categoryFilterSelectChevron: c['color-icon-secondary'],
      categoryFilterConditionInactiveBg: c['color-bg-fill-tertiary'],
      categoryFilterConditionActiveBg: c['color-bg-fill-inverse'],
      categoryFilterConditionText: c['color-text'],
      categoryFilterConditionTextActive: c['color-text-inverse'],
      categoryFilterPriceTrackBase: c['color-bg-fill-tertiary'],
      categoryFilterPriceTrackActive: c['color-text-secondary'],
      categoryFilterPriceThumbFill: c['color-bg-fill-inverse'],
      categoryFilterPriceThumbBorder: c['color-bg-surface'],
      categoryFilterNumericFieldBg: c['color-bg-surface'],
      categoryFilterNumericInputText: c['color-text'],
      categoryFilterNumericPlaceholder: c['color-text-secondary'],
      /** Real estate category — header search chrome + sort row */
      realEstateHeaderSearchCanvas:
        scheme === 'light' ? c['color-bg-surface-secondary'] : c['color-bg'],
      realEstateHeaderSearchGlyph: c['color-text-secondary'],
      realEstateToolbarSortSurface: c['color-bg-surface'],
      realEstateToolbarSortBorder: c['color-border-secondary'],
    },
    spacing: {
      none: remTokenToPx(s['space-0']),
      xxs: remTokenToPx(s['space-050']),
      xs: remTokenToPx(s['space-100']),
      s: remTokenToPx(s['space-200']),
      m: remTokenToPx(s['space-300']),
      l: remTokenToPx(s['space-400']),
      xl: remTokenToPx(s['space-500']),
      xxl: remTokenToPx(s['space-800']),
    },
  });
}

export const appRestyleThemeLight = buildAppRestyleTheme(themes['light-mobile'] as unknown as PolarisThemeSlice, 'light');

export const appRestyleThemeDark = buildAppRestyleTheme(themes['dark-experimental'] as unknown as PolarisThemeSlice, 'dark');

export type AppRestyleTheme = typeof appRestyleThemeLight;
