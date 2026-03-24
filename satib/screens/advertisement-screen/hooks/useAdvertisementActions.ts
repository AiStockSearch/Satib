import { useCallback, useMemo } from 'react';

import { useModalVisible } from '@/wrapper/Modal/action.modal';
import type { AdvertisementStatusStatItem, ListingActionItem } from '@/components/Modal';

export function useAdvertisementActions() {
  const {
    visible: activePromotionsModalVisible,
    show: showActivePromotionsModal,
    hide: hideActivePromotionsModal,
  } = useModalVisible();
  const {
    visible: listingActionsModalVisible,
    show: showListingActionsModal,
    hide: hideListingActionsModal,
  } = useModalVisible();
  const {
    visible: deactivateModalVisible,
    show: showDeactivateModal,
    hide: hideDeactivateModal,
  } = useModalVisible();
  const {
    visible: statusListModalVisible,
    show: showStatusListModal,
    hide: hideStatusListModal,
  } = useModalVisible();

  const onPressDelete = useCallback((_id: string) => {
    showDeactivateModal();
  }, [showDeactivateModal]);
  const onPressMore = useCallback((_id: string) => {
    showListingActionsModal();
  }, [showListingActionsModal]);
  const onPressHeaderStatus = useCallback(() => {
    showStatusListModal();
  }, [showStatusListModal]);

  const activePromotionsItems = useMemo(
    () => [
      { id: 'top', title: 'Поднятие в топ', statusText: 'Осталось: 30 дней', iconName: 'chart.bar.fill', iconColor: '#6EC684', iconBg: 'rgba(110,198,132,0.18)' as const },
      { id: 'price', title: 'Выделение цены', statusText: 'Осталось: 1 день', statusColor: '#DA354D', iconName: 'tag.fill', iconColor: '#F0A85E', iconBg: 'rgba(240,168,94,0.18)' as const },
      { id: 'color', title: 'Выделение цветом', statusText: 'Осталось: 3 дня', statusColor: '#FF9B21', iconName: 'pencil.and.outline', iconColor: '#68B5EA', iconBg: 'rgba(104,181,234,0.18)' as const },
      { id: 'urgent', title: 'Срочное', statusText: 'Осталось: 30 дней', iconName: 'bolt.fill', iconColor: '#F4C94F', iconBg: 'rgba(244,201,79,0.18)' as const },
      { id: 'reels', title: 'Reels', statusText: 'Срок истек', statusColor: '#DA354D', iconName: 'play.rectangle.fill', iconColor: '#DC8195', iconBg: 'rgba(220,129,149,0.18)' as const },
      { id: 'autorenew', title: 'Автопродление', statusText: 'Включено', statusColor: '#949DA5', iconName: 'arrow.triangle.2.circlepath', iconColor: '#B18DDF', iconBg: 'rgba(177,141,223,0.18)' as const },
    ],
    [],
  );
  const listingActionItems = useMemo<ListingActionItem[]>(
    () => [
      { id: 'edit', label: 'Редактировать', iconName: 'pencil.and.outline' },
      { id: 'autorenew', label: 'Включить автопродление', iconName: 'arrow.triangle.2.circlepath' },
      { id: 'promotions', label: 'Активные продвижения', iconName: 'bolt' },
      { id: 'deactivate', label: 'Деактивировать', iconName: 'trash', iconColor: '#DA354D', textColor: '#DA354D' },
    ],
    [],
  );
  const statusListItems = useMemo<AdvertisementStatusStatItem[]>(
    () => [
      { id: 'all', label: 'Все объявления', count: 2 },
      { id: 'active', label: 'Активные', count: 1 },
      { id: 'inactive', label: 'Неактивные', count: 0 },
      { id: 'moderation', label: 'На модерации', count: 1 },
      { id: 'archive', label: 'Архив', count: 0 },
    ],
    [],
  );
  const onSelectStatusListItem = useCallback((_id: string) => {
    hideStatusListModal();
  }, [hideStatusListModal]);
  const onSelectListingAction = useCallback(
    (id: string) => {
      if (id === 'promotions') {
        hideListingActionsModal();
        showActivePromotionsModal();
        return;
      }
      if (id === 'deactivate') {
        hideListingActionsModal();
        showDeactivateModal();
        return;
      }
      hideListingActionsModal();
    },
    [hideListingActionsModal, showActivePromotionsModal, showDeactivateModal],
  );
  const onConfirmDeactivate = useCallback(() => {
    hideDeactivateModal();
  }, [hideDeactivateModal]);

  return {
    activePromotionsModalVisible,
    hideActivePromotionsModal,
    listingActionsModalVisible,
    hideListingActionsModal,
    deactivateModalVisible,
    hideDeactivateModal,
    statusListModalVisible,
    hideStatusListModal,
    onPressDelete,
    onPressMore,
    onPressHeaderStatus,
    activePromotionsItems,
    listingActionItems,
    statusListItems,
    onSelectStatusListItem,
    onSelectListingAction,
    onConfirmDeactivate,
  };
}
