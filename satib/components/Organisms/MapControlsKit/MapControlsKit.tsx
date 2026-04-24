import { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { colors } from '@/constants/Colors';
import { mapDebugInfo } from '@/core/maps/fabric';
import { vs } from '@/utils/scale';

const searchIcon = `<svg width="29" height="27" viewBox="0 0 29 27" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3 10L13 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="19" cy="10" r="2" stroke="currentColor" stroke-width="1.5"/>
<path d="M21 20L11 20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="2" cy="2" r="2" transform="matrix(-1 0 0 1 7 18)" stroke="currentColor" stroke-width="1.5"/>
<circle cx="21.5" cy="7.5" r="7.5" fill="#DA354D"/>
<path d="M21.4836 11.0994C21.0669 11.0994 20.6917 11.0166 20.3579 10.8509C20.0241 10.6851 19.7565 10.4579 19.5553 10.169C19.3541 9.88021 19.244 9.55114 19.2251 9.18182H20.0773C20.1105 9.51089 20.2596 9.78314 20.5248 9.99858C20.7923 10.2116 21.1119 10.3182 21.4836 10.3182C21.7819 10.3182 22.047 10.2483 22.279 10.1087C22.5134 9.96899 22.6969 9.77723 22.8295 9.53338C22.9644 9.28717 23.0319 9.009 23.0319 8.69886C23.0319 8.38163 22.962 8.09872 22.8224 7.85014C22.685 7.5992 22.4957 7.40152 22.2542 7.2571C22.0127 7.11269 21.7369 7.0393 21.4268 7.03693C21.2042 7.03456 20.9758 7.06889 20.7414 7.13991C20.507 7.20857 20.3141 7.29735 20.1626 7.40625L19.3387 7.30682L19.779 3.72727H23.5574V4.50852H20.5177L20.262 6.65341H20.3046C20.4537 6.53504 20.6408 6.43679 20.8657 6.35866C21.0906 6.28054 21.325 6.24148 21.5688 6.24148C22.0139 6.24148 22.4104 6.34801 22.7584 6.56108C23.1088 6.77178 23.3834 7.06061 23.5823 7.42756C23.7835 7.79451 23.8841 8.21354 23.8841 8.68466C23.8841 9.14867 23.78 9.56297 23.5716 9.92756C23.3657 10.2898 23.0816 10.5762 22.7194 10.7869C22.3572 10.9953 21.9452 11.0994 21.4836 11.0994Z" fill="white"/>
</svg>
`;

const myLocationIcon = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_6399_13161)">
<path fill-rule="evenodd" clip-rule="evenodd" d="M10.6247 0.833984C10.6247 0.488806 10.3449 0.208984 9.99967 0.208984C9.6545 0.208984 9.37467 0.488806 9.37467 0.833984V3.54264C8.2361 3.54545 7.48821 3.57022 6.8523 3.77684C5.39354 4.25082 4.24984 5.39451 3.77586 6.85328C3.56924 7.48918 3.54448 8.23708 3.54166 9.37565H0.833008C0.48783 9.37565 0.208008 9.65547 0.208008 10.0007C0.208008 10.3458 0.48783 10.6257 0.833008 10.6257H3.54166C3.54448 11.7642 3.56924 12.5121 3.77586 13.148C4.24984 14.6068 5.39354 15.7505 6.8523 16.2245C7.48821 16.4311 8.2361 16.4559 9.37467 16.4587V19.1673C9.37467 19.5125 9.6545 19.7923 9.99967 19.7923C10.3449 19.7923 10.6247 19.5125 10.6247 19.1673V16.4587C11.7632 16.4559 12.5111 16.4311 13.147 16.2245C14.6058 15.7505 15.7495 14.6068 16.2235 13.148C16.4301 12.5121 16.4549 11.7642 16.4577 10.6257H19.1663C19.5115 10.6257 19.7913 10.3458 19.7913 10.0007C19.7913 9.65547 19.5115 9.37565 19.1663 9.37565H16.4577C16.4549 8.23708 16.4301 7.48918 16.2235 6.85328C15.7495 5.39451 14.6058 4.25082 13.147 3.77684C12.5111 3.57022 11.7632 3.54545 10.6247 3.54264V0.833984ZM7.23857 4.96566C7.67613 4.82349 8.21821 4.79767 9.37467 4.79321V5.00065C9.37467 5.34583 9.6545 5.62565 9.99967 5.62565C10.3449 5.62565 10.6247 5.34583 10.6247 5.00065V4.79321C11.7811 4.79767 12.3232 4.82349 12.7608 4.96566C13.839 5.31599 14.6843 6.16133 15.0347 7.23955C15.1768 7.6771 15.2027 8.21918 15.2071 9.37565H14.9997C14.6545 9.37565 14.3747 9.65547 14.3747 10.0007C14.3747 10.3458 14.6545 10.6257 14.9997 10.6257H15.2071C15.2027 11.7821 15.1768 12.3242 15.0347 12.7618C14.6843 13.84 13.839 14.6853 12.7608 15.0356C12.3232 15.1778 11.7811 15.2036 10.6247 15.2081V15.0007C10.6247 14.6555 10.3449 14.3757 9.99967 14.3757C9.6545 14.3757 9.37467 14.6555 9.37467 15.0007V15.2081C8.21821 15.2036 7.67613 15.1778 7.23857 15.0356C6.16036 14.6853 5.31502 13.84 4.96468 12.7618C4.82251 12.3242 4.79669 11.7821 4.79223 10.6257H4.99967C5.34485 10.6257 5.62467 10.3458 5.62467 10.0007C5.62467 9.65547 5.34485 9.37565 4.99967 9.37565H4.79223C4.79669 8.21918 4.82251 7.6771 4.96468 7.23955C5.31502 6.16133 6.16036 5.31599 7.23857 4.96566Z" fill="currentColor"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M7.91634 10.0007C7.91634 11.1512 8.84908 12.084 9.99967 12.084C11.1503 12.084 12.083 11.1512 12.083 10.0007C12.083 8.85006 11.1503 7.91732 9.99967 7.91732C8.84908 7.91732 7.91634 8.85006 7.91634 10.0007ZM9.16634 10.0007C9.16634 10.4609 9.53944 10.834 9.99967 10.834C10.4599 10.834 10.833 10.4609 10.833 10.0007C10.833 9.54041 10.4599 9.16732 9.99967 9.16732C9.53944 9.16732 9.16634 9.54041 9.16634 10.0007Z" fill="currentColor"/>
</g>
<defs>
<clipPath id="clip0_6399_13161">
<rect width="20" height="20" fill="white"/>
</clipPath>
</defs>
</svg>
`;

const zoomInIcon = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.6247 3.33398C10.6247 2.98881 10.3449 2.70898 9.99967 2.70898C9.6545 2.70898 9.37467 2.98881 9.37467 3.33398L9.37467 9.37565H3.33301C2.98783 9.37565 2.70801 9.65547 2.70801 10.0007C2.70801 10.3458 2.98783 10.6257 3.33301 10.6257H9.37467V16.6673C9.37467 17.0125 9.6545 17.2923 9.99967 17.2923C10.3449 17.2923 10.6247 17.0125 10.6247 16.6673V10.6257H16.6663C17.0115 10.6257 17.2913 10.3458 17.2913 10.0007C17.2913 9.65547 17.0115 9.37565 16.6663 9.37565H10.6247L10.6247 3.33398Z" fill="currentColor"/>
</svg>
`;

const zoomOutIcon = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.33301 9.375C2.98783 9.375 2.70801 9.65482 2.70801 10C2.70801 10.3452 2.98783 10.625 3.33301 10.625H16.6663C17.0115 10.625 17.2913 10.3452 17.2913 10C17.2913 9.65482 17.0115 9.375 16.6663 9.375H3.33301Z" fill="currentColor"/>
</svg>
`;

type MapControlsKitProps = {
  onMyLocationPress: () => void;
  onZoomInPress: () => void;
  onZoomOutPress: () => void;
  onOpenAddressSearchPress: () => void;
};

export const MapControlsKit = memo(function MapControlsKit({
  onMyLocationPress,
  onZoomInPress,
  onZoomOutPress,
  onOpenAddressSearchPress,
}: MapControlsKitProps) {
  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: {
          position: 'absolute',
          right: 16,
          top: 350,
          gap: 8,
        },
        button: {
          minWidth: 44,
          minHeight: 44,
          borderRadius: 12,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 12,
          paddingVertical: 10,
          backgroundColor: colors.mainColor.background,
        },
      }),
    [],
  );

  const handleControlPress = (action: 'address_search' | 'my_location' | 'zoom_in' | 'zoom_out') => {
    mapDebugInfo('controls.action', {
      screen: 'RealtyMap',
      engineKind: 'react-native-yamap-plus',
      reason: action,
    });
  };

  return (
    <View style={styles.root}>
      <Pressable
        testID='realty-map-control-address-search'
        style={styles.button}
        onPress={() => {
          handleControlPress('address_search');
          onOpenAddressSearchPress();
        }}
      >
        <SvgXml xml={searchIcon} width={vs(18)} height={vs(18)} color={colors.mainColor.text} />
      </Pressable>
      <Pressable
        testID='realty-map-control-my-location'
        style={styles.button}
        onPress={() => {
          handleControlPress('my_location');
          onMyLocationPress();
        }}
      >
        <SvgXml xml={myLocationIcon} width={vs(18)} height={vs(18)} color={colors.mainColor.text} />
      </Pressable>
      <Pressable
        testID='realty-map-control-zoom-in'
        style={styles.button}
        onPress={() => {
          handleControlPress('zoom_in');
          onZoomInPress();
        }}
      >
        <SvgXml xml={zoomInIcon} width={vs(18)} height={vs(18)} color={colors.mainColor.text} />
      </Pressable>
      <Pressable
        testID='realty-map-control-zoom-out'
        style={styles.button}
        onPress={() => {
          handleControlPress('zoom_out');
          onZoomOutPress();
        }}
      >
        <SvgXml xml={zoomOutIcon} width={vs(18)} height={vs(18)} color={colors.mainColor.text} />
      </Pressable>
    </View>
  );
});
