import { useMemo, useState } from 'react';
import { LayoutChangeEvent, View } from 'react-native';
import { SvgXml } from 'react-native-svg';


export const usePaidServicesPromoBannerLayout = () => {
  const [value, setValue] = useState({
    width: 0,
    height: 0,
  });
  const onLayout = (e: LayoutChangeEvent) => {
    setValue({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height });
  };
  return { value, onLayout };
};


import PaidServicesPromoBannerSvg from '@/assets/images/image-promo';

function PaidServicesPromoBanner() {
  const { value, onLayout } = usePaidServicesPromoBannerLayout();
  const bannerWidth = useMemo(() => Math.max(value.width, 0), [value.width]);

  return (
    <View onLayout={onLayout}>
      {bannerWidth > 0 && (
        <SvgXml xml={PaidServicesPromoBannerSvg} width={bannerWidth} height={bannerWidth / 5} />
      )}
    </View>
  );
}

export default PaidServicesPromoBanner;
