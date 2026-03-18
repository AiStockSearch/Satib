// Stabilize gesture handler imports for tests.
import 'react-native-gesture-handler/jestSetup';

// Used by expo-linking/expo modules; silence babel-preset-expo warning.
process.env.EXPO_OS = process.env.EXPO_OS ?? 'ios';
