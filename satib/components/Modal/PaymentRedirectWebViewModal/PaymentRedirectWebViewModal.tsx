import React from 'react';
import { Modal, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { isRncWebViewNativeAvailable } from '@/utils/isRncWebViewNativeAvailable';

type PaymentRedirectWebViewModalProps = {
  visible: boolean;
  redirectUrl: string | null;
  title?: string;
  closeLabel?: string;
  autoCloseUrlSubstrings?: string[];
  onAutoClose?: () => void;
  onClose: () => void;
};

export function PaymentRedirectWebViewModal({
  visible,
  redirectUrl,
  title = 'Оплата',
  closeLabel = 'Закрыть',
  autoCloseUrlSubstrings,
  onAutoClose,
  onClose,
}: PaymentRedirectWebViewModalProps) {
  return (
    <Modal visible={visible} animationType='slide' onRequestClose={onClose}>
      <SafeAreaView style={styles.root}>
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          <Pressable onPress={onClose} testID='payment-webview-close-button'>
            <Text style={styles.close}>{closeLabel}</Text>
          </Pressable>
        </View>
        {redirectUrl && isRncWebViewNativeAvailable() ? (
          (() => {
            const WebView = require('react-native-webview').WebView as React.ComponentType<{
              source: { uri: string };
              style?: object;
              onNavigationStateChange?: (navState: { url?: string }) => void;
            }>;
            return (
              <View style={styles.webviewOuter}>
                <WebView
                  source={{ uri: redirectUrl }}
                  style={styles.webview}
                  onNavigationStateChange={(navState) => {
                    const url = String(navState?.url ?? '').toLowerCase();
                    if (!url || !autoCloseUrlSubstrings?.length || !onAutoClose) return;
                    const shouldAutoClose = autoCloseUrlSubstrings.some((part) =>
                      url.includes(part.toLowerCase())
                    );
                    if (shouldAutoClose) {
                      onAutoClose();
                    }
                  }}
                />
              </View>
            );
          })()
        ) : (
          <View style={styles.fallback}>
            <Text style={styles.fallbackText}>Не удалось открыть страницу оплаты во встроенном WebView.</Text>
          </View>
        )}
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#D9D9D9',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111111',
  },
  close: {
    fontSize: 16,
    color: '#1D4ED8',
    fontWeight: '500',
  },
  webviewOuter: {
    flex: 1,
    paddingTop: 10,
  },
  webview: {
    flex: 1,
  },
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  fallbackText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#111111',
  },
});
