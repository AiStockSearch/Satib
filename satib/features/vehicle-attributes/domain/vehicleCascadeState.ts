export type VehicleResolvedKeys = { yearKey: string; makeKey: string; modelKey: string };

export type VehicleSelectionAction =
  | { type: 'setKind' }
  | { type: 'setYear'; value: string }
  | { type: 'setMake'; value: string }
  | { type: 'setModel'; value: string };

/**
 * Обновляет значения год/марка/модель в record согласно правилам каскада.
 * `kind` хранится отдельно от attrs (см. спеку).
 */
export function applyVehicleSelectionPatch(input: {
  keys: VehicleResolvedKeys;
  attrs: Record<string, unknown>;
  action: VehicleSelectionAction;
}): Record<string, unknown> {
  const { keys, attrs, action } = input;
  const next: Record<string, unknown> = { ...attrs };

  const clearMake = () => {
    next[keys.makeKey] = '';
  };
  const clearModel = () => {
    next[keys.modelKey] = '';
  };
  const clearYear = () => {
    next[keys.yearKey] = '';
  };

  switch (action.type) {
    case 'setKind':
      clearYear();
      clearMake();
      clearModel();
      return next;
    case 'setYear':
      next[keys.yearKey] = action.value;
      clearMake();
      clearModel();
      return next;
    case 'setMake':
      next[keys.makeKey] = action.value;
      clearModel();
      return next;
    case 'setModel':
      next[keys.modelKey] = action.value;
      return next;
  }
}
