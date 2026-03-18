import { RootNavigator } from '@/navigation/RootNavigator';
import { useFontLoader } from './hooks/useFontLoader';
import { AppWrapper } from './wrapper/AppWrapper';

export default function App() {
  const { loaded, error } = useFontLoader();

  if (!loaded) return null;
  if (error) return null;

  return (
    <AppWrapper>
      <RootNavigator />
    </AppWrapper>
  );
}
