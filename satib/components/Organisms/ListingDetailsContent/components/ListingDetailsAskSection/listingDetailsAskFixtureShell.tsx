import React from 'react';
import { StyleSheet, View } from 'react-native';

const shell = StyleSheet.create({
  root: { flex: 1, padding: 16 },
});

export function ListingDetailsAskFixtureShell({ children }: { children: React.ReactNode }) {
  return <View style={shell.root}>{children}</View>;
}
