
import { RootNavigator } from '@/navigation/RootNavigator';
import { AuthProvider } from '@/navigation/auth/AuthContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFontLoader } from './hooks/useFontLoader';

export default function App() {
  const { loaded, error } = useFontLoader();

  if (!loaded) return null;
  if (error) return null;

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
