import type { ImageSourcePropType } from 'react-native';

export type HomeSubcategoryCardProps = {
  id: string;
  label: string;
  image?: ImageSourcePropType;
  backgroundColor: string;
  cardWidth: number;
  onPress: () => void;
};
