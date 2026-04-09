/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import modalMoleculeFixtures from '@/components/Molecules/Modal/Modal.fixture';
import actionModalFixtures from './ActionModal/ActionModal.fixture';
import activePromotionsModalFixtures from './ActivePromotionsModal/ActivePromotionsModal.fixture';
import advertisementStatusesModalFixtures from './AdvertisementStatusesModal/AdvertisementStatusesModal.fixture';
import chatCategoriesModalFixtures from './ChatCategoriesModal/ChatCategoriesModal.fixture';
import chatContextActionsModalFixtures from './ChatContextActionsModal/ChatContextActionsModal.fixture';
import listingActionsModalFixtures from './ListingActionsModal/ListingActionsModal.fixture';
import paymentMethodModalFixtures from './PaymentMethodModal/PaymentMethodModal.fixture';
import reviewActionsModalFixtures from './ReviewActionsModal/ReviewActionsModal.fixture';
import reviewReplyModalFixtures from './ReviewReplyModal/ReviewReplyModal.fixture';
import reviewReportModalFixtures from './ReviewReportModal/ReviewReportModal.fixture';
import searchableListModalFixtures from './SearchableListModal/SearchableListModal.fixture';
import sortingModalFixtures from './SortingModal/SortingModal.fixture';
import statusModalFixtures from './StatusModal/StatusModal.fixture';
import centeredLoadingModalFixtures from './CenteredLoadingModal/CenteredLoadingModal.fixture';
import centeredErrorModalFixtures from './CenteredErrorModal/CenteredErrorModal.fixture';
import pushPromptModalFixtures from './PushNotificationPromptModal/PushNotificationPromptModal.fixture';
import advertisementSortModalFixtures from './AdvertisementSortModal/AdvertisementSortModal.fixture';
import advertisementTitleSearchModalFixtures from './AdvertisementTitleSearchModal/AdvertisementTitleSearchModal.fixture';
import paymentsSearchModalFixtures from './PaymentsSearchModal/PaymentsSearchModal.fixture';
import savedSearchActionsSheetFixtures from './SavedSearchActionsSheet/SavedSearchActionsSheet.fixture';
import requisitesLocationModalFixtures from './RequisitesLocationModal/RequisitesLocationModal.fixture';
import mapPickerExploreModalFixtures from './CategoryFiltersMapPickerExploreModal/CategoryFiltersMapPickerExploreModal.fixture';
import mapPickerLocationModalFixtures from './CategoryFiltersMapPickerLocationModal/CategoryFiltersMapPickerLocationModal.fixture';

jest.mock('@/wrapper/Modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
    ModalDraftWrapper: ({ children, initialDraft, onClose, onSubmit, guard, ref }: any) => {
      const [draft, setDraft] = React.useState(initialDraft);
      const submit = () => {
        const guardResult = guard?.(draft) ?? { ok: true };
        if (!guardResult.ok) return false;
        onSubmit(draft);
        onClose();
        return true;
      };

      React.useImperativeHandle(
        ref,
        () => ({
          open: (nextInitialDraft?: any) => setDraft(nextInitialDraft ?? initialDraft),
          close: onClose,
          reset: () => setDraft(initialDraft),
          submit,
          getDraft: () => draft,
        }),
        [draft, initialDraft, onClose],
      );

      return children({ draft, setDraft, close: onClose, submit, reset: () => setDraft(initialDraft) });
    },
  };
});

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

jest.mock('@/components/Molecules/SmoothToggleSwitch', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SmoothToggleSwitch: () => React.createElement(View, { testID: 'smooth-toggle-switch-mock' }),
  };
});

type FixtureMap = Record<string, React.ComponentType>;

const modalFixtureSets: Array<{ name: string; fixtures: FixtureMap }> = [
  { name: 'ModalMolecules', fixtures: modalMoleculeFixtures as FixtureMap },
  { name: 'ActionModal', fixtures: actionModalFixtures as FixtureMap },
  { name: 'ActivePromotionsModal', fixtures: activePromotionsModalFixtures as FixtureMap },
  { name: 'AdvertisementStatusesModal', fixtures: advertisementStatusesModalFixtures as FixtureMap },
  { name: 'AdvertisementSortModal', fixtures: advertisementSortModalFixtures as FixtureMap },
  { name: 'AdvertisementTitleSearchModal', fixtures: advertisementTitleSearchModalFixtures as FixtureMap },
  { name: 'CategoryFiltersMapPickerExploreModal', fixtures: mapPickerExploreModalFixtures as FixtureMap },
  { name: 'CategoryFiltersMapPickerLocationModal', fixtures: mapPickerLocationModalFixtures as FixtureMap },
  { name: 'CenteredLoadingModal', fixtures: centeredLoadingModalFixtures as FixtureMap },
  { name: 'CenteredErrorModal', fixtures: centeredErrorModalFixtures as FixtureMap },
  { name: 'ChatCategoriesModal', fixtures: chatCategoriesModalFixtures as FixtureMap },
  { name: 'ChatContextActionsModal', fixtures: chatContextActionsModalFixtures as FixtureMap },
  { name: 'ListingActionsModal', fixtures: listingActionsModalFixtures as FixtureMap },
  { name: 'PaymentMethodModal', fixtures: paymentMethodModalFixtures as FixtureMap },
  { name: 'PaymentsSearchModal', fixtures: paymentsSearchModalFixtures as FixtureMap },
  { name: 'PushNotificationPromptModal', fixtures: pushPromptModalFixtures as FixtureMap },
  { name: 'RequisitesLocationModal', fixtures: requisitesLocationModalFixtures as FixtureMap },
  { name: 'ReviewActionsModal', fixtures: reviewActionsModalFixtures as FixtureMap },
  { name: 'ReviewReplyModal', fixtures: reviewReplyModalFixtures as FixtureMap },
  { name: 'ReviewReportModal', fixtures: reviewReportModalFixtures as FixtureMap },
  { name: 'SavedSearchActionsSheet', fixtures: savedSearchActionsSheetFixtures as FixtureMap },
  { name: 'SearchableListModal', fixtures: searchableListModalFixtures as FixtureMap },
  { name: 'SortingModal', fixtures: sortingModalFixtures as FixtureMap },
  { name: 'StatusModal', fixtures: statusModalFixtures as FixtureMap },
];

describe('Modal fixtures aggregated smoke', () => {
  it('renders every scenario from every modal fixture file', () => {
    modalFixtureSets.forEach(({ name, fixtures }) => {
      const scenarioNames = Object.keys(fixtures);
      expect(scenarioNames.length).toBeGreaterThan(0);

      scenarioNames.forEach((scenarioName) => {
        const Scenario = fixtures[scenarioName];
        expect(typeof Scenario).toBe('function');

        expect(() =>
          renderWithRestyle(
            <LinguiProvider>
              <Scenario />
            </LinguiProvider>,
          ),
        ).not.toThrow();
      });

      expect(scenarioNames).toEqual(expect.arrayContaining([scenarioNames[0]]));
      expect(name.length).toBeGreaterThan(0);
    });
  });
});
