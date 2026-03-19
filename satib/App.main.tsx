import { RootNavigator } from '@/navigation/RootNavigator';
import { useFontLoader } from './hooks/useFontLoader';
import { AppWrapper } from './wrapper/AppWrapper';
import { WrapperNotFoundScreen } from './screens/NotFound';

export default function App() {
  const { loaded, error } = useFontLoader();

  if (!loaded) return <WrapperNotFoundScreen loading={true} />;
  if (error) return <WrapperNotFoundScreen error={error} />;

  return (
    <AppWrapper>
      <RootNavigator />
    </AppWrapper>
  );
}
