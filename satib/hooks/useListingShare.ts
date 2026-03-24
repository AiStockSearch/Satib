import { useCallback } from 'react';
import { Share } from 'react-native';

type ShareListingParams = {
  title: string;
  url: string;
  message?: string;
};

export function useListingShare() {
  const shareListing = useCallback(async ({ title, url, message }: ShareListingParams) => {
    await Share.share({
      title,
      message: message ?? `${title}\n${url}`,
      url,
    });
  }, []);

  return { shareListing };
}
