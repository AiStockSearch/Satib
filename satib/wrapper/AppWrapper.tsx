import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LanguageProvider } from '../i18n/LanguageContext';
import { LinguiProvider } from '../i18n/LinguiProvider';
import { AuthProvider } from '../navigation/auth/AuthContext';


export const AppWrapper = ({ children }: { children: React.ReactNode; }) => {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <LanguageProvider>
          <LinguiProvider>{children}</LinguiProvider>
        </LanguageProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
};
