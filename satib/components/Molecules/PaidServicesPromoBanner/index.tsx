import { useState } from 'react';
import { LayoutChangeEvent, View } from 'react-native';
import { SvgXml } from 'react-native-svg';


export const usePaidServicesPromoBannerLayout = () => {
  const [value,setValue] = useState({
    width: 0,
    height: 0,
  });
  const onLayout = (e:LayoutChangeEvent) => {
    setValue({width:e.nativeEvent.layout.width,height:e.nativeEvent.layout.height});
  }
  return {value,onLayout};
}


import PaidServicesPromoBannerSvg from '@/assets/images/image-promo';

function PaidServicesPromoBanner({width}:{width?:number}) {
  const {value,onLayout} = usePaidServicesPromoBannerLayout();

  const w=Math.min(width ?? value.width);

  console.log('w',w);
  console.log('value.width',value.width);
  console.log('width',width);
  return (
    <View onLayout={onLayout}>
      {w > 0 && <SvgXml xml={PaidServicesPromoBannerSvg} width={w} height={w / 5} />}
    </View>
  );
}

export default PaidServicesPromoBanner;
