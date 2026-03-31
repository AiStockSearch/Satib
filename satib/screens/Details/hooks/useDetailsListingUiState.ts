import { useCallback, useState } from 'react';

export function useDetailsListingUiState() {
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isAllCharacteristicsExpanded, setIsAllCharacteristicsExpanded] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const toggleDescription = useCallback(() => {
    setIsDescriptionExpanded((prev) => !prev);
  }, []);

  const toggleAllCharacteristics = useCallback(() => {
    setIsAllCharacteristicsExpanded((prev) => !prev);
  }, []);

  return {
    isDescriptionExpanded,
    isAllCharacteristicsExpanded,
    activeImageIndex,
    setActiveImageIndex,
    toggleDescription,
    toggleAllCharacteristics,
  };
}
