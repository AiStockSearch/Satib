import { useEffect, useRef, useState } from 'react';

import { useOpenStreetMap } from '@/hooks/useOpenStreetMap';

type Params = {
  latitude: number;
  longitude: number;
};

export function useResolvedListingAddress({ latitude, longitude }: Params): string | null {
  const [resolvedAddress, setResolvedAddress] = useState<string | null>(null);
  const addressResolveReqIdRef = useRef(0);
  const { resolveAddressByCoordinates } = useOpenStreetMap();

  useEffect(() => {
    const hasCoords =
      Number.isFinite(latitude) &&
      Number.isFinite(longitude) &&
      !(latitude === 0 && longitude === 0);

    if (!hasCoords) {
      setResolvedAddress(null);
      return;
    }

    let cancelled = false;
    const reqId = ++addressResolveReqIdRef.current;

    const maybePromise = resolveAddressByCoordinates({ latitude, longitude });
    if (!maybePromise || typeof (maybePromise as unknown as { then?: unknown }).then !== 'function') return;

    void (maybePromise as Promise<string | null>)
      .then((resolved) => {
        if (!resolved || cancelled) return;
        if (reqId !== addressResolveReqIdRef.current) return;
        setResolvedAddress(resolved);
      })
      .catch(() => {
        // keep as null
      });

    return () => {
      cancelled = true;
    };
  }, [latitude, longitude, resolveAddressByCoordinates]);

  return resolvedAddress;
}

