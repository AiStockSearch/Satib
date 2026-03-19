import React from 'react';
import { Image, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

const imgSearch = require('../../../assets/images/not-found/search.png');
const imgMenu = require('../../../assets/images/not-found/menu.png');

const imgUnion = require('../../../assets/images/not-found/union.png');
const imgEllipse33 = require('../../../assets/images/not-found/ellipse33.png');
const imgEllipse2579 = require('../../../assets/images/not-found/ellipse2579.png');

export type NotFoundHeaderProps = {
  searchPlaceholder: string;
  onPressMenu: () => void;
  onPressNotifications: () => void;
};

function BellIcon() {
  return (
    <View style={styles.bellOuter} testID='not-found-bell-icon'>
      <Image source={imgUnion} style={styles.bellUnion} />
      <Image source={imgEllipse33} style={styles.bellEllipse33} />
      <Image source={imgEllipse2579} style={styles.bellEllipse2579} />
    </View>
  );
}

export function NotFoundHeader(props: NotFoundHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.searchBox}>
        <Image source={imgSearch} style={styles.searchIcon} />
        <TextInput
          value=''
          placeholder={props.searchPlaceholder}
          placeholderTextColor='rgba(0,0,0,0.45)'
          style={styles.searchInput}
          editable={false}
        />
      </View>

      <TouchableOpacity
        accessibilityRole='button'
        onPress={props.onPressMenu}
        style={styles.menuButton}
        testID='not-found-menu-button'
      >
        <Image source={imgMenu} style={styles.menuIcon} />
      </TouchableOpacity>

      <TouchableOpacity
        accessibilityRole='button'
        onPress={props.onPressNotifications}
        style={styles.bellButton}
        testID='not-found-notifications-button'
      >
        <BellIcon />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: s(16),
    paddingTop: vs(10),
    paddingBottom: vs(10),
    gap: s(12),
  },
  searchBox: {
    flex: 1,
    height: vs(40),
    borderRadius: ms(5),
    backgroundColor: '#f2f6f9',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: s(12),
    gap: s(10),
  },
  searchIcon: {
    width: s(16),
    height: vs(16),
    opacity: 0.55,
  },
  searchInput: {
    flex: 1,
    fontSize: ms(14),
    fontWeight: '500',
    height: vs(40),
    paddingVertical: 0,
    margin: 0,
  },
  menuButton: {
    width: s(40),
    height: s(40),
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: {
    width: s(20),
    height: vs(20),
    opacity: 0.8,
    resizeMode: 'contain',
  },
  bellButton: {
    width: s(40),
    height: s(40),
    borderRadius: ms(5),
    backgroundColor: '#f2f6f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellOuter: {
    width: s(24),
    height: vs(24),
    position: 'relative',
  },
  bellUnion: {
    position: 'absolute',
    left: s(4),
    top: vs(2),
    width: s(16),
    height: vs(16),
    resizeMode: 'contain',
  },
  bellEllipse33: {
    position: 'absolute',
    left: s(9),
    top: vs(20),
    width: s(4),
    height: vs(2),
    resizeMode: 'contain',
  },
  bellEllipse2579: {
    position: 'absolute',
    left: s(15),
    top: vs(2),
    width: s(4),
    height: vs(4),
    resizeMode: 'contain',
  },
});

