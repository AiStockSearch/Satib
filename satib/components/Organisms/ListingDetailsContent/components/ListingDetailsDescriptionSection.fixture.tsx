/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ListingDetailsDescriptionSection } from './ListingDetailsDescriptionSection';

export default {
  ShortText: () => (
    <ListingDetailsDescriptionSection
      sectionTitle='Описание'
      emptyDescription='Нет описания'
      expandLabel='Показать полностью'
      collapseLabel='Свернуть'
      description='Короткое описание без вложений и без раскрытия.'
      isDescriptionExpanded={false}
      onToggleDescription={() => undefined}
      onPressDescriptionImage={() => undefined}
      descriptionImageOpenPreviewA11yLabel='Открыть изображение'
    />
  ),
};
