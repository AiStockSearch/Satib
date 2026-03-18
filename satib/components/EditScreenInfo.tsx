import React from 'react';
import { StyleSheet } from 'react-native';
import { Trans } from '@lingui/react/macro';

import { ExternalLink } from './ExternalLink';
import { MonoText } from './StyledText';
import { Text, View } from './Themed';

import Colors from '@/constants/Colors';
import { ms, s, vs } from '@/utils/scale';

export default function EditScreenInfo({ path }: { path: string }) {
  return (
    <View>
      <View style={styles.getStartedContainer}>
        <Text
          style={styles.getStartedText}
          lightColor='rgba(0,0,0,0.8)'
          darkColor='rgba(255,255,255,0.8)'
        >
          <Trans>Откройте код этого экрана:</Trans>
        </Text>

        <View
          style={[styles.codeHighlightContainer, styles.homeScreenFilename]}
          darkColor='rgba(255,255,255,0.05)'
          lightColor='rgba(0,0,0,0.05)'
        >
          <MonoText>{path}</MonoText>
        </View>

        <Text
          style={styles.getStartedText}
          lightColor='rgba(0,0,0,0.8)'
          darkColor='rgba(255,255,255,0.8)'
        >
          <Trans>
            Измените любой текст, сохраните файл — и приложение обновится автоматически.
          </Trans>
        </Text>
      </View>

      <View style={styles.helpContainer}>
        <ExternalLink
          style={styles.helpLink}
          href='https://docs.expo.io/get-started/create-a-new-app/#opening-the-app-on-your-phonetablet'
        >
          <Text style={styles.helpLinkText} lightColor={Colors.light.tint}>
            <Trans>
              Нажмите сюда, если приложение не обновляется автоматически после изменений
            </Trans>
          </Text>
        </ExternalLink>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  getStartedContainer: {
    alignItems: 'center',
    marginHorizontal: s(50),
  },
  homeScreenFilename: {
    marginVertical: vs(7),
  },
  codeHighlightContainer: {
    borderRadius: ms(3),
    paddingHorizontal: s(4),
  },
  getStartedText: {
    fontSize: ms(17),
    lineHeight: ms(24),
    textAlign: 'center',
  },
  helpContainer: {
    marginTop: vs(15),
    marginHorizontal: s(20),
    alignItems: 'center',
  },
  helpLink: {
    paddingVertical: vs(15),
  },
  helpLinkText: {
    textAlign: 'center',
  },
});
