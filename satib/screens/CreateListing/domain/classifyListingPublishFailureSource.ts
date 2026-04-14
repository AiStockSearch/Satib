import axios from 'axios';

export type ListingPublishFailureSource = 'server' | 'network' | 'validation';

type ClassifyListingPublishFailureSourceParams = {
  persistHttpStatus: number | null;
  err?: unknown;
};

export function classifyListingPublishFailureSource({
  persistHttpStatus,
  err,
}: ClassifyListingPublishFailureSourceParams): ListingPublishFailureSource {
  if (persistHttpStatus != null) {
    return 'server';
  }

  if (axios.isAxiosError(err)) {
    if (typeof err.response?.status === 'number') {
      return 'server';
    }

    if (err.response == null) {
      return 'network';
    }
  }

  return 'validation';
}
