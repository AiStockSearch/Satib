import React, { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { AppImage } from './AppImage';

function Demo() {
  const [broken, setBroken] = useState(false);

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Pressable accessibilityRole='button' onPress={() => setBroken((v) => !v)} testID='cosmos-app-image-toggle'>
        <Typography weight='medium'>Переключить: {broken ? 'битый URL' : 'валидный URL'}</Typography>
      </Pressable>

      <View style={{ width: 220, height: 140 }}>
        <AppImage
          source={{
            uri: broken ? 'https://example.invalid/does-not-exist.png' : 'https://picsum.photos/440/280',
          }}
          fallbackSource={{ uri: 'https://picsum.photos/seed/fallback/440/280' }}
          borderRadius={12}
          showStatusLabel
          transition={250}
        />
      </View>
    </View>
  );
}

export default {
  Interactive: () => <Demo />,
  Carousel: () => (
    <View style={{ padding: 16 }}>
      <View style={{ width: 220, height: 140 }}>
        <AppImage
          source={[
            { uri: 'https://picsum.photos/seed/app-image-carousel-1/440/280' },
            { uri: 'https://picsum.photos/seed/app-image-carousel-2/440/280' },
            { uri: 'https://picsum.photos/seed/app-image-carousel-3/440/280' },
          ]}
          borderRadius={12}
          showStatusLabel
          transition={250}
        />
      </View>
    </View>
  ),
  WithStatusLabel: () => (
    <View style={{ padding: 16 }}>
      <View style={{ width: 220, height: 140 }}>
        <AppImage
          source={{ uri: 'https://picsum.photos/440/280' }}
          borderRadius={12}
          showStatusLabel
          transition={250}
        />
      </View>
    </View>
  ),
};

