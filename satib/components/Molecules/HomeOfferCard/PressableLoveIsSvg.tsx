import { ms } from '@/utils/scale';
import { Pressable } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { styles } from './HomeOfferCardGrid';


export const PressableLoveIsSvg = ({
  favoriteA11yLabel, onPressFavorite, testID, isFavorite,size=25
}: {
  favoriteA11yLabel: string;
  onPressFavorite?: () => void;
  testID: string;
  isFavorite: boolean;
  size:number
}) => {
  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={favoriteA11yLabel}
      hitSlop={ms(6)}
      onPress={onPressFavorite}
      style={styles.favoriteButton}
      testID={`${testID}-favorite`}
    >
      <SvgXml
        color={isFavorite ? '#FF6363' : 'white'}
        width={size}
        height={size}
        xml={`
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.375 3.1875C13.4193 3.1875 14.4208 3.60241 15.1592 4.34082C15.8976 5.07924 16.3125 6.08072 16.3125 7.125C16.3125 8.1693 15.8976 9.17075 15.1592 9.90918L9.39746 15.6709C9.29199 15.7763 9.14908 15.8359 9 15.8359C8.85092 15.8359 8.708 15.7763 8.60254 15.6709L2.84082 9.90918C2.4752 9.54356 2.18518 9.10954 1.9873 8.63184C1.78942 8.15411 1.6875 7.64208 1.6875 7.125C1.6875 6.60793 1.78943 6.09588 1.9873 5.61816C2.18518 5.14047 2.4752 4.70644 2.84082 4.34082C3.20644 3.9752 3.64047 3.68518 4.11816 3.4873C4.59588 3.28943 5.10793 3.1875 5.625 3.1875C6.14208 3.1875 6.65411 3.28942 7.13184 3.4873C7.60954 3.68518 8.04356 3.9752 8.40918 4.34082L9 4.93164L9.59082 4.34082C10.3292 3.6024 11.3307 3.18751 12.375 3.1875Z" fill="currentColor" stroke="${!isFavorite ? 'black' : '#FF6363'}" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
`} />
    </Pressable>
  );
};
