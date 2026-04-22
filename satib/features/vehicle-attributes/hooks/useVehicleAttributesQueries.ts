import { useQuery } from '@tanstack/react-query';

import { vehicleAttributesApi } from '@/api/ads/vehicleAttributesApi';
import {
  vehicleMakesQueryKey,
  vehicleModelsQueryKey,
  vehicleYearsQueryKey,
} from '@/api/ads/vehicleAttributesQueryKeys';
import type { VehicleKind } from '@/api/ads/vehicleAttributes.types';

export function useVehicleAttributesQueries(params: {
  kind: VehicleKind | null;
  year?: number;
  makeName: string;
}) {
  const { kind, year, makeName } = params;
  const trimmedMake = makeName.trim();

  const yearsQuery = useQuery({
    queryKey: kind ? vehicleYearsQueryKey(kind) : ['ads', 'vehicle-years', 'none'],
    enabled: Boolean(kind),
    queryFn: () => vehicleAttributesApi.getYears({ kind: kind! }),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const makesQuery = useQuery({
    queryKey: kind ? vehicleMakesQueryKey(kind, year) : ['ads', 'vehicle-makes', 'none'],
    enabled: Boolean(kind),
    queryFn: () => vehicleAttributesApi.getMakes({ kind: kind!, year }),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const modelsQuery = useQuery({
    queryKey:
      kind && trimmedMake.length > 0
        ? vehicleModelsQueryKey(kind, trimmedMake, year)
        : ['ads', 'vehicle-models', 'none'],
    enabled: Boolean(kind) && trimmedMake.length > 0,
    queryFn: () => vehicleAttributesApi.getModels({ kind: kind!, makeName: trimmedMake, year }),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  return { yearsQuery, makesQuery, modelsQuery };
}
