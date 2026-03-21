import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';
import { SvgXml } from 'react-native-svg';

export type MarketingMapBlockProps = {
  caption: string;
};

const svg = `<svg width="31" height="37" viewBox="0 0 31 37" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_ddddd_2102_37264)">
<circle cx="15.1396" cy="11.5898" r="11" fill="url(#paint0_linear_2102_37264)"/>
<circle cx="15.1396" cy="11.5898" r="7.5" fill="url(#paint1_linear_2102_37264)"/>
</g>
<defs>
<filter id="filter0_ddddd_2102_37264" x="-6.67572e-06" y="-0.00153553" width="30.2793" height="36.1931" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset/>
<feColorMatrix type="matrix" values="0 0 0 0 0.243137 0 0 0 0 0.188235 0 0 0 0 0.105882 0 0 0 0.1 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2102_37264"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="0.591379"/>
<feGaussianBlur stdDeviation="0.591379"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.243137 0 0 0 0 0.188235 0 0 0 0 0.105882 0 0 0 0.1 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_2102_37264" result="effect2_dropShadow_2102_37264"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="2.36552"/>
<feGaussianBlur stdDeviation="1.18276"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.243137 0 0 0 0 0.188235 0 0 0 0 0.105882 0 0 0 0.09 0"/>
<feBlend mode="normal" in2="effect2_dropShadow_2102_37264" result="effect3_dropShadow_2102_37264"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="5.32241"/>
<feGaussianBlur stdDeviation="1.47845"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.243137 0 0 0 0 0.188235 0 0 0 0 0.105882 0 0 0 0.05 0"/>
<feBlend mode="normal" in2="effect3_dropShadow_2102_37264" result="effect4_dropShadow_2102_37264"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="9.46207"/>
<feGaussianBlur stdDeviation="2.06983"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.243137 0 0 0 0 0.188235 0 0 0 0 0.105882 0 0 0 0.01 0"/>
<feBlend mode="normal" in2="effect4_dropShadow_2102_37264" result="effect5_dropShadow_2102_37264"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect5_dropShadow_2102_37264" result="shape"/>
</filter>
<linearGradient id="paint0_linear_2102_37264" x1="15.1396" y1="0.589844" x2="15.1396" y2="22.5898" gradientUnits="userSpaceOnUse">
<stop stop-color="#FBF9F9"/>
<stop offset="1" stop-color="#E9E9E9"/>
</linearGradient>
<linearGradient id="paint1_linear_2102_37264" x1="15.1396" y1="4.08984" x2="15.1396" y2="19.0898" gradientUnits="userSpaceOnUse">
<stop stop-color="#7BB5FF"/>
<stop offset="1" stop-color="#006FFF"/>
</linearGradient>
</defs>
</svg>
`

export const MyPin = ({ xml }: { xml: string }) => {
  return (
    <View style={styles.pin} >
      <SvgXml
        xml={xml}
        width={s(30)}
        height={s(30)}
        style={{
          width: s(30),
          height: s(30),
        }}
      />
    </View>
  )
}

export const Caption = ({ caption }: { caption: string }) => {
  const [lines, setLines] = React.useState<number | undefined>(1);
const handlePress = () => {
  setLines(lines === 1 ? undefined : 1);
}
  return (
    <Pressable
    onPress={handlePress}
    style={styles.caption}>
      <Typography numberOfLines={lines} variant='caption' weight='regular'
      style={styles.fullCaption}
      >
        {caption}
      </Typography>
    </Pressable>
  )
}

export const MarketingMapBlock = memo(function MarketingMapBlock({ caption }: MarketingMapBlockProps) {
  return (
    <View style={styles.root}>
      <View style={styles.map} />
      <Caption caption={caption} />
      <MyPin xml={svg} />
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    borderRadius: ms(8),
    marginHorizontal: s(16),
    overflow: 'hidden',
    backgroundColor: '#EEF5FF',
    height: vs(343),
  },
  fullCaption: {
    textAlign: 'center',
    textAlignVertical: 'center',
    paddingVertical: vs(2),
    paddingHorizontal: s(12),
  },
  map: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
    height: vs(343),
  },
  caption: {
    position: 'absolute',
    left: s(14),
    bottom: vs(14),
    backgroundColor: 'rgba(0,0,0,0.02)',
    borderRadius: ms(20),
    borderWidth: 1,
    maxWidth: s(200),
    borderColor: 'rgba(0,0,0,0.4)',
    minHeight: vs(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  pin: {
    position: 'absolute',
    width: s(20),
    height: s(20),
    left: '50%',
    top: '50%',
    transform: [{ translateX: s(-10) }, { translateY: vs(-10) }],
  },
});

