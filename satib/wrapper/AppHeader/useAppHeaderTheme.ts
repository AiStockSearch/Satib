import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';

export type AppHeaderThemeTokens = {
  /** Фон полосы хедера в variant `listing` (серый «канвас» под белой кнопкой назад). */
  listingHeaderBg: string;
  text: string;
  tint: string;
  borderBottom: string;
  searchFieldBg: string;
  searchPlaceholder: string;
  /** Фон квадратной кнопки «назад» в listing: белая плитка на сером хедере. */
  listingBackBg: string;
};

export function useAppHeaderTheme(): AppHeaderThemeTokens {
  const colorScheme = useColorScheme() ?? 'light';

  return {
    listingHeaderBg: colorScheme === 'dark' ? '#1C1C1E' : '#F5F5F5',
    text: Colors[colorScheme].text,
    tint: Colors[colorScheme].tint,
    borderBottom: colorScheme === 'dark' ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.06)',
    searchFieldBg: colorScheme === 'dark' ? 'rgba(255,255,255,0.08)' : '#F2F3F5',
    searchPlaceholder: colorScheme === 'dark' ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.45)',
    listingBackBg: colorScheme === 'dark' ? 'rgba(255,255,255,0.14)' : '#FFFFFF',
  };
}
