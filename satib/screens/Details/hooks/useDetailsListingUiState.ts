import { useCallback, useState } from 'react';

export function useDetailsListingUiState() {
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isAllCharacteristicsExpanded, setIsAllCharacteristicsExpanded] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [descriptionImagePreviewUri, setDescriptionImagePreviewUri] = useState<string | null>(null);
  const [isHeroGalleryVisible, setIsHeroGalleryVisible] = useState(false);
  const [heroGalleryStartIndex, setHeroGalleryStartIndex] = useState(0);

  const toggleDescription = useCallback(() => {
    setIsDescriptionExpanded((prev) => !prev);
  }, []);

  const toggleAllCharacteristics = useCallback(() => {
    setIsAllCharacteristicsExpanded((prev) => !prev);
  }, []);

  const onPressDescriptionImage = useCallback((uri: string) => {
    setDescriptionImagePreviewUri(uri);
  }, []);

  const onCloseDescriptionImagePreview = useCallback(() => {
    setDescriptionImagePreviewUri(null);
  }, []);

  const onPressHeroImage = useCallback((index: number) => {
    setHeroGalleryStartIndex(index);
    setIsHeroGalleryVisible(true);
  }, []);

  const onCloseHeroGallery = useCallback(() => {
    setIsHeroGalleryVisible(false);
  }, []);

  return {
    isDescriptionExpanded,
    isAllCharacteristicsExpanded,
    activeImageIndex,
    setActiveImageIndex,
    descriptionImagePreviewUri,
    onPressDescriptionImage,
    onCloseDescriptionImagePreview,
    isHeroGalleryVisible,
    heroGalleryStartIndex,
    onPressHeroImage,
    onCloseHeroGallery,
    toggleDescription,
    toggleAllCharacteristics,
  };
}
